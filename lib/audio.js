/**
 * Web Audio playback with self-hosted multisampled instruments (see lib/instruments.js).
 *
 * Why it no longer stutters:
 *  - samples for the page's instrument are fetched while the browser is idle and decoded
 *    once (per set) on the first tap, then cached; play waits until they are ready
 *  - every note of a progression is scheduled up front on the AudioContext clock, so the
 *    sound no longer depends on main-thread timers (which browsers pause during scrolling
 *    and throttle in background tabs)
 *  - the "now playing" chord highlight follows ctx.currentTime with requestAnimationFrame
 */

import { SOUNDS, layersOf, nearestNote, setInfo } from "./instruments.js";
import { buildBacking, buildSoundEvents, buildTapEvents } from "./patterns.js";
import { buildShuffleEvents, PLAY_STYLES, DEFAULT_PLAY_STYLE } from "./guitar.js";

export { PLAY_STYLES, DEFAULT_PLAY_STYLE };

const BASE = "/samples/";

let ctx = null;
let master = null; // { input, verbIn }
const outs = new Map(); // instrument id -> GainNode (instrument channel)
const raw = new Map(); // set -> Promise<Map<midi, ArrayBuffer>>
const decoded = new Map(); // set -> Map<midi, { buffer, offset }>
const decoding = new Map(); // set -> Promise
let voices = []; // { src, g }
let playToken = 0;
let raf = 0;
let schedTimer = 0;
let lastSchedule = null; // for tests: [{ at, ctxTime, t, cycle }]
let wantLoop = false;
let activePlay = null;
const LOOP_AHEAD = 0.35; // schedule the next cycle this far before the seam

// ------------------------------------------------------------ context + mix bus

function makeImpulse(audioCtx, seconds) {
  const rate = audioCtx.sampleRate;
  const len = Math.floor(rate * seconds);
  const buf = audioCtx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / rate;
      const k = 0.55 - 0.4 * (i / len); // darker tail
      lp += k * (Math.random() * 2 - 1 - lp);
      // a few early reflections, then a smooth exponential tail
      const early = i < rate * 0.08 && Math.random() < 0.002 ? (Math.random() - 0.5) * 3 : 0;
      data[i] = (lp + early) * Math.exp((-6.9 * t) / seconds) * Math.min(1, t / 0.006);
    }
  }
  return buf;
}

function buildMaster(audioCtx) {
  const input = audioCtx.createGain();
  input.gain.value = 0.9;
  const hp = audioCtx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 40;
  const glue = audioCtx.createDynamicsCompressor();
  glue.threshold.value = -14;
  glue.knee.value = 12;
  glue.ratio.value = 2;
  glue.attack.value = 0.01;
  glue.release.value = 0.25;
  const limiter = audioCtx.createDynamicsCompressor();
  limiter.threshold.value = -1.5;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.12;
  input.connect(hp).connect(glue);

  const verbIn = audioCtx.createGain();
  const pre = audioCtx.createDelay(0.1);
  pre.delayTime.value = 0.022;
  const verb = audioCtx.createConvolver();
  verb.buffer = makeImpulse(audioCtx, 2.2);
  const verbOut = audioCtx.createGain();
  verbOut.gain.value = 1;
  verbIn.connect(pre).connect(verb).connect(verbOut).connect(glue);
  glue.connect(limiter).connect(audioCtx.destination);
  return { input, verbIn };
}

/** One channel per instrument: tone shaping + reverb send. */
function channel(id) {
  if (outs.has(id)) return outs.get(id);
  const inst = SOUNDS[id];
  const audioCtx = ctx;
  const inG = audioCtx.createGain();
  inG.gain.value = inst.gain ?? 1;
  let node = inG;
  if (inst.lowpass) {
    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = inst.lowpass;
    lp.Q.value = 0.5;
    node.connect(lp);
    node = lp;
  }
  if (inst.tremolo) {
    // gentle amplitude wobble (Rhodes / vibes motor)
    const trem = audioCtx.createGain();
    trem.gain.value = 0.9;
    const lfo = audioCtx.createOscillator();
    lfo.frequency.value = inst.tremolo;
    const depth = audioCtx.createGain();
    depth.gain.value = 0.08;
    lfo.connect(depth).connect(trem.gain);
    lfo.start();
    node.connect(trem);
    node = trem;
  }
  node.connect(master.input);
  const send = audioCtx.createGain();
  send.gain.value = inst.wet ?? 0.2;
  node.connect(send).connect(master.verbIn);
  outs.set(id, inG);
  return inG;
}

// ------------------------------------------------------------ backing (synth bass + soft drums)

let backingBus = null;
let noiseBuf = null;

function getBacking() {
  if (backingBus && backingBus.context === ctx) return backingBus;
  const input = ctx.createGain();
  input.gain.value = 0.18; // keep it well under the guitar
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 9000;
  input.connect(lp).connect(master.input);
  const send = ctx.createGain();
  send.gain.value = 0.08;
  lp.connect(send).connect(master.verbIn);
  backingBus = input;
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return backingBus;
}

function env(g, t, peak, attack, decay) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.setTargetAtTime(0.0001, t + attack, decay / 3);
}

function track(src, g, until, meta) {
  src.stop(until);
  const v = { src, g, ...(meta || {}) };
  voices.push(v);
  src.onended = () => {
    const i = voices.indexOf(v);
    if (i >= 0) voices.splice(i, 1);
    try {
      g.disconnect();
    } catch {
      /* ignore */
    }
  };
}

function noise(t, filters, peak, decay, out, meta) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  let node = src;
  for (const [type, freq, q] of filters) {
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q ?? 0.7;
    node.connect(f);
    node = f;
  }
  const g = ctx.createGain();
  env(g, t, peak, 0.002, decay);
  node.connect(g).connect(out);
  src.start(t, Math.random() * 0.5);
  track(src, g, t + decay * 2 + 0.05, meta);
}

function tone(t, type, f0, f1, glide, peak, decay, out, meta) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + glide);
  const g = ctx.createGain();
  env(g, t, peak, 0.003, decay);
  o.connect(g).connect(out);
  o.start(t);
  track(o, g, t + decay * 2 + 0.05, meta);
}

function playBackingEvent(e, base, cycle) {
  const out = getBacking();
  const t = base + e.t;
  const v = e.gain;
  const meta = cycle == null ? undefined : { cycle, start: t };
  if (e.drum === "kick") {
    tone(t, "sine", 120, 45, 0.11, 0.9 * v, 0.32, out, meta);
    tone(t, "triangle", 220, 90, 0.03, 0.12 * v, 0.03, out, meta); // soft beater click
  } else if (e.drum === "snare" || e.drum === "ghost") {
    const k = e.drum === "ghost" ? 0.25 : 1;
    noise(t, [["bandpass", 1900, 0.6], ["lowpass", 6000]], 0.32 * v * k, 0.16, out, meta);
    tone(t, "triangle", 200, 160, 0.05, 0.22 * v * k, 0.07, out, meta);
  } else if (e.drum === "hat") {
    noise(t, [["highpass", 7500, 0.5], ["lowpass", 11000]], 0.07 * v, 0.045, out, meta);
  } else if (e.bass != null) {
    const f = 440 * Math.pow(2, (e.bass - 69) / 12);
    const end = Math.max(t + 0.05, base + e.end);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.32 * v, t + 0.012);
    g.gain.setTargetAtTime(0.22 * v, t + 0.012, 0.25);
    g.gain.setTargetAtTime(0.0001, end, 0.03);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(900, t);
    lp.frequency.setTargetAtTime(380, t, 0.12);
    lp.connect(g).connect(out);
    [["triangle", 1, 1], ["sine", 1, 0.6]].forEach(([type, mul, lvl], i) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f * mul;
      const og = ctx.createGain();
      og.gain.value = lvl;
      o.connect(og).connect(lp);
      o.start(t);
      // first osc carries the envelope gain so a loop seam can fade the bass
      track(o, i === 0 ? g : og, end + 0.25, i === 0 ? { cycle, start: t, end, peak: 0.32 * v, release: 0.09 } : meta);
    });
  }
}

function getCtx() {
  if (!ctx || ctx.state === "closed") {
    const AC = window.AudioContext || window.webkitAudioContext;
    try {
      ctx = new AC({ latencyHint: "balanced" });
    } catch {
      ctx = new AC();
    }
    master = buildMaster(ctx);
    backingBus = null;
    outs.clear();
    decoded.clear();
    decoding.clear();
  }
  return ctx;
}

async function resume() {
  const audioCtx = getCtx();
  if (audioCtx.state !== "running") {
    try {
      await audioCtx.resume();
    } catch {
      /* ignore; next gesture retries */
    }
  }
  return audioCtx;
}

// ------------------------------------------------------------ loading

function decode(audioCtx, data) {
  return new Promise((resolve, reject) => {
    const p = audioCtx.decodeAudioData(data, resolve, reject);
    if (p && typeof p.then === "function") p.then(resolve, reject);
  });
}

/** First audible sample (skips MP3 encoder padding), minus 1 ms. */
function findOffset(buffer) {
  const d = buffer.getChannelData(0);
  let peak = 0;
  const scan = Math.min(d.length, Math.floor(buffer.sampleRate * 0.3));
  for (let i = 0; i < scan; i++) peak = Math.max(peak, Math.abs(d[i]));
  const thr = peak * 0.02;
  for (let i = 0; i < scan; i++) {
    if (Math.abs(d[i]) > thr) return Math.max(0, i / buffer.sampleRate - 0.001);
  }
  return 0;
}

/** Download (no AudioContext needed, safe before any tap). */
function fetchSet(set) {
  if (!raw.has(set)) {
    const info = setInfo(set);
    const p = Promise.all(
      info.notes.map(async (midi) => {
        const res = await fetch(`${BASE}${set}/${midi}.mp3`);
        if (!res.ok) throw new Error(`sample ${set}/${midi}: ${res.status}`);
        return [midi, await res.arrayBuffer()];
      })
    ).then((list) => new Map(list));
    p.catch(() => raw.delete(set));
    raw.set(set, p);
  }
  return raw.get(set);
}

function decodeSet(set) {
  if (decoded.has(set)) return Promise.resolve();
  if (!decoding.has(set)) {
    const audioCtx = getCtx();
    const p = fetchSet(set)
      .then((bufs) =>
        Promise.all(
          [...bufs].map(async ([midi, ab]) => {
            // decodeAudioData detaches the ArrayBuffer, so decode a copy and keep the bytes
            const buffer = await decode(audioCtx, ab.slice(0));
            return [midi, { buffer, offset: findOffset(buffer) }];
          })
        )
      )
      .then((list) => {
        decoded.set(set, new Map(list));
      })
      .catch((err) => {
        decoding.delete(set);
        throw err;
      });
    decoding.set(set, p);
  }
  return decoding.get(set);
}

function setsFor(soundId) {
  return [...new Set(layersOf(soundId).map((id) => SOUNDS[id].set))];
}

/** Warm the cache for a sound while idle (fetch only). */
export function preloadSound(soundId) {
  if (typeof window === "undefined") return;
  setsFor(soundId).forEach((s) => fetchSet(s).catch(() => {}));
}

export function soundReady(soundId) {
  return setsFor(soundId).every((s) => decoded.has(s));
}

/** Fetch + decode everything a sound needs (call from a user gesture). */
export async function loadSound(soundId) {
  getCtx();
  await Promise.all(setsFor(soundId).map(decodeSet));
}

/** Create/resume the AudioContext on the first gesture anywhere, and decode early. */
export function unlockOnGesture(soundIds = []) {
  if (typeof window === "undefined") return () => {};
  const go = () => {
    resume();
    soundIds.forEach((id) => loadSound(id).catch(() => {}));
  };
  const opts = { once: true, passive: true, capture: true };
  window.addEventListener("pointerdown", go, opts);
  window.addEventListener("keydown", go, opts);
  return () => {
    window.removeEventListener("pointerdown", go, opts);
    window.removeEventListener("keydown", go, opts);
  };
}

// ------------------------------------------------------------ playing

function stopAll() {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("cs-audio-stop"));
  playToken += 1;
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
  if (schedTimer) {
    clearInterval(schedTimer);
    schedTimer = 0;
  }
  activePlay = null;
  if (!ctx) return;
  const t = ctx.currentTime;
  for (const { src, g } of voices) {
    try {
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.setTargetAtTime(0, t, 0.04);
      if (src) src.stop(t + 0.3);
    } catch {
      /* already stopped */
    }
  }
  voices = [];
}

/** Schedule one note at absolute AudioContext time `base + e.t`. */
function playEvent(audioCtx, soundId, e, base, cycle) {
  const instId = layersOf(soundId)[e.layer || 0];
  const inst = SOUNDS[instId];
  const smpSet = decoded.get(inst.set);
  if (!smpSet) return null;
  const info = setInfo(inst.set);
  const ref = nearestNote(info.notes, e.midi);
  const smp = smpSet.get(ref);
  if (!smp) return null;
  const start = base + e.t;
  const end = Math.max(start + 0.03, base + e.end);
  const release = e.palm ? 0.03 : inst.release ?? 0.3;
  const attack = inst.attack ?? 0.004;
  const tune = (info.tune && info.tune[ref]) || 0;
  const src = audioCtx.createBufferSource();
  src.buffer = smp.buffer;
  src.playbackRate.value = Math.pow(2, (e.midi - ref + tune) / 12);
  if (info.loop) {
    src.loop = true;
    src.loopStart = info.loop[0] + smp.offset;
    src.loopEnd = info.loop[1] + smp.offset;
  }
  const g = audioCtx.createGain();
  const peak = Math.max(0.0001, e.gain);
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(peak, start + attack);
  if (e.palm) g.gain.setTargetAtTime(peak * 0.35, start + 0.03, 0.09);
  else g.gain.setValueAtTime(peak, Math.max(start + attack, end));
  g.gain.setTargetAtTime(0, Math.max(start + attack, end), release / 3);
  if (e.palm) {
    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 900;
    src.connect(lp).connect(g);
  } else src.connect(g);
  g.connect(channel(instId));
  src.start(start, smp.offset);
  // always stop after the natural ring so a loop that is turned off can still fade out
  src.stop(end + release * 2 + 0.05);
  const v = { src, g, cycle, start, end, peak, release };
  voices.push(v);
  src.onended = () => {
    const i = voices.indexOf(v);
    if (i >= 0) voices.splice(i, 1);
    try {
      g.disconnect();
    } catch {
      /* ignore */
    }
  };
  return start;
}

function scheduleAll(audioCtx, soundId, events, base, { append = false, cycle = 0 } = {}) {
  const log = [];
  const now = audioCtx.currentTime;
  for (const e of events) {
    if (e.drum || e.bass != null) {
      playBackingEvent(e, base, cycle);
      continue;
    }
    const at = playEvent(audioCtx, soundId, e, base, cycle);
    if (at != null) log.push({ at, lead: at - now, t: e.t, cycle });
  }
  if (append && lastSchedule) {
    lastSchedule.notes.push(...log);
    lastSchedule.cycles = lastSchedule.cycles || [];
    if (!lastSchedule.cycles.includes(cycle)) lastSchedule.cycles.push(cycle);
  } else {
    lastSchedule = { createdAt: now, base, notes: log, cycles: [cycle] };
  }
  if (typeof window !== "undefined") window.__csLastSchedule = lastSchedule;
}

function withBacking(built, sound, style, seed) {
  const funk = SOUNDS[layersOf(sound)[0]].kind === "guitar" && style === "ballad";
  const bk = buildBacking(built.chords || [], style, built.chordStarts, built.beatLen, { seed, funk });
  return [...built.events, ...bk].sort((a, b) => a.t - b.t);
}

async function prepare(soundId) {
  const audioCtx = await resume();
  await loadSound(soundId);
  if (audioCtx.state !== "running") await resume();
  return audioCtx;
}

export function stopPlayback() {
  stopAll();
}

export async function playChordTones(_tones, chord, { sound = "piano" } = {}) {
  stopAll();
  const token = playToken;
  const audioCtx = await prepare(sound);
  if (token !== playToken) return;
  scheduleAll(audioCtx, sound, buildTapEvents(chord, sound), audioCtx.currentTime + 0.04);
}

function shiftEvents(events, dt) {
  return events.map((e) => ({ ...e, t: e.t + dt, end: e.end != null ? e.end + dt : e.end }));
}

function playingCycle(p, time) {
  return Math.max(0, Math.floor((time - p.base) / p.cycleLen + 1e-9));
}

/** Fade the previous cycle's ringing notes at the loop seam so the next first chord takes over. */
function applySeamCut(cycle, seam) {
  for (const v of voices) {
    if (v.cycle !== cycle || v.peak == null || v.end == null) continue;
    if (v.end <= seam + 0.04) continue;
    if (v.start != null && v.start >= seam) continue;
    const t = Math.max((v.start || 0) + 0.02, seam);
    try {
      v.g.gain.cancelScheduledValues(t);
      v.g.gain.setValueAtTime(v.peak, t);
      v.g.gain.setTargetAtTime(0.0001, t, 0.03);
      v.cutAt = t;
    } catch {
      /* ignore */
    }
  }
}

/** Restore the natural ring if looping was turned off before the seam. */
function clearSeamCut(cycle) {
  if (!ctx) return;
  const now = ctx.currentTime;
  for (const v of voices) {
    if (v.cycle !== cycle || !v.cutAt) continue;
    const t = v.cutAt;
    if (now >= t - 0.005) continue;
    try {
      v.g.gain.cancelScheduledValues(t);
      v.g.gain.setValueAtTime(v.peak, t);
      if (v.end > t) v.g.gain.setValueAtTime(v.peak, v.end);
      v.g.gain.setTargetAtTime(0, Math.max((v.start || 0) + 0.004, v.end), (v.release || 0.3) / 3);
      v.cutAt = 0;
    } catch {
      /* ignore */
    }
  }
}

function muteFrom(cycle, when) {
  for (const v of voices) {
    if (v.cycle == null || v.cycle < cycle) continue;
    try {
      v.g.gain.cancelScheduledValues(when);
      if (v.start != null && v.start > when) v.g.gain.setValueAtTime(0, v.start);
      else {
        v.g.gain.setValueAtTime(Math.max(0.0001, v.g.gain.value), when);
        v.g.gain.setTargetAtTime(0, when, 0.02);
      }
    } catch {
      /* ignore */
    }
  }
}

function scheduleCycle(p, n) {
  if (n <= p.scheduledUpTo) return;
  for (let k = p.scheduledUpTo + 1; k <= n; k++) {
    const evs = shiftEvents(p.events, k * p.cycleLen);
    scheduleAll(p.audioCtx, p.sound, evs, p.base, { append: p.scheduledUpTo >= 0 || k > 0, cycle: k });
    if (k > 0) applySeamCut(k - 1, p.base + k * p.cycleLen);
    p.scheduledUpTo = k;
  }
}

function syncLoop(p) {
  if (!p || p.token !== playToken || !p.audioCtx) return;
  const now = p.audioCtx.currentTime;
  const cur = playingCycle(p, now);
  if (wantLoop) scheduleCycle(p, cur + 1);
  else {
    if (p.scheduledUpTo > cur) {
      muteFrom(cur + 1, now);
      p.scheduledUpTo = cur;
    }
    clearSeamCut(cur);
  }
}

/** Flip looping on the current playback. Off: finish this cycle and let it ring out. */
export function setPlaybackLoop(on) {
  wantLoop = !!on;
  if (activePlay && activePlay.token === playToken) syncLoop(activePlay);
}

export function getPlaybackInfo() {
  if (!activePlay || activePlay.token !== playToken) return null;
  const now = activePlay.audioCtx.currentTime;
  return {
    cycle: playingCycle(activePlay, now),
    cycleLen: activePlay.cycleLen,
    tail: activePlay.tail,
    looping: wantLoop,
    scheduledUpTo: activePlay.scheduledUpTo,
    t: now - activePlay.base,
    base: activePlay.base,
  };
}

/**
 * Play a progression on a sound (see lib/instruments.js).
 * style: "fingerpick" | "pop" | "ballad" | "shuffle".
 * onStart fires once the audio is actually scheduled; onIndex follows the audio clock.
 * loop: when true, the next cycle is scheduled on the audio clock with lookahead so the
 * last chord flows into the first at the normal bar length (no 1.2s tail until the loop ends).
 */
export async function playProgression(
  chords,
  { sound = "piano", style = DEFAULT_PLAY_STYLE, beat = 2.0, tempoScale = 1, backing = false, loop = false, onStart, onIndex, onEnd } = {}
) {
  stopAll();
  const token = playToken;
  const audioCtx = await prepare(sound);
  if (token !== playToken) return;
  wantLoop = !!loop;
  const seed = (Math.random() * 1e9) | 0;
  const built =
    style === "shuffle" ? buildShuffleEvents(chords, beat, { seed }) : buildSoundEvents(chords, sound, style, { seed, tempoScale });
  built.chords = chords;
  const events = backing && style !== "shuffle" ? withBacking(built, sound, style, seed) : built.events;
  const cycleLen = built.cycleLen ?? built.total;
  const tail = Math.max(0, (built.total || cycleLen) - cycleLen);
  // small safety margin so the first notes are never late, even on slow phones
  const base = audioCtx.currentTime + 0.12;
  const p = { token, audioCtx, sound, events, built, base, cycleLen, tail, scheduledUpTo: -1, onIndex, onEnd };
  activePlay = p;
  scheduleCycle(p, 0);
  if (wantLoop) scheduleCycle(p, 1);
  if (onStart) onStart();

  const finishIfDue = () => {
    if (token !== playToken) return false;
    const t = audioCtx.currentTime - base;
    const endAt = (p.scheduledUpTo + 1) * cycleLen + (wantLoop ? 1e9 : tail);
    if (t < endAt) return false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (schedTimer) {
      clearInterval(schedTimer);
      schedTimer = 0;
    }
    if (activePlay === p) activePlay = null;
    if (onEnd) onEnd();
    return true;
  };

  const bumpSchedule = () => {
    if (!wantLoop || token !== playToken) return;
    const now = audioCtx.currentTime;
    if (now >= base + (p.scheduledUpTo + 1) * cycleLen - LOOP_AHEAD) scheduleCycle(p, p.scheduledUpTo + 1);
  };

  let shown = -1;
  const tick = () => {
    if (token !== playToken) return;
    const now = audioCtx.currentTime;
    const t = now - base;
    bumpSchedule();
    let local;
    const lastStart = p.scheduledUpTo * cycleLen;
    if (!wantLoop && t >= lastStart + cycleLen) local = cycleLen - 0.001;
    else {
      const cur = playingCycle(p, now);
      local = t - cur * cycleLen;
    }
    let i = -1;
    for (let k = 0; k < built.chordStarts.length; k++) if (local >= built.chordStarts[k] - 0.01) i = k;
    if (i !== shown && i >= 0) {
      shown = i;
      if (onIndex) onIndex(i);
    }
    if (finishIfDue()) return;
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  // rAF pauses in background tabs; keep scheduling the next cycle and firing onEnd
  schedTimer = window.setInterval(() => {
    if (token !== playToken) {
      clearInterval(schedTimer);
      schedTimer = 0;
      return;
    }
    bumpSchedule();
    finishIfDue();
  }, 80);
}

export function isPlaying() {
  return voices.length > 0;
}

export function getLastSchedule() {
  return lastSchedule;
}

// ------------------------------------------------------------ offline render (QA only)

function toWav(buffer) {
  const ch = buffer.numberOfChannels;
  const len = buffer.length;
  const out = new DataView(new ArrayBuffer(44 + len * ch * 2));
  const w = (o, s) => [...s].forEach((c, i) => out.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF");
  out.setUint32(4, 36 + len * ch * 2, true);
  w(8, "WAVEfmt ");
  out.setUint32(16, 16, true);
  out.setUint16(20, 1, true);
  out.setUint16(22, ch, true);
  out.setUint32(24, buffer.sampleRate, true);
  out.setUint32(28, buffer.sampleRate * ch * 2, true);
  out.setUint16(32, ch * 2, true);
  out.setUint16(34, 16, true);
  w(36, "data");
  out.setUint32(40, len * ch * 2, true);
  const data = [...Array(ch)].map((_, c) => buffer.getChannelData(c));
  let o = 44;
  for (let i = 0; i < len; i++)
    for (let c = 0; c < ch; c++) {
      const v = Math.max(-1, Math.min(1, data[c][i]));
      out.setInt16(o, v * 32767, true);
      o += 2;
    }
  return new Uint8Array(out.buffer);
}

/** Render a progression with the exact same engine into a WAV (Uint8Array). */
export async function renderOffline(chords, { sound = "piano", style = "fingerpick", seed = 7, backing = false } = {}) {
  const saved = { ctx, master, outs: new Map(outs), decoded: new Map(decoded), decoding: new Map(decoding), voices };
  const built = buildSoundEvents(chords, sound, style, { seed });
  built.chords = chords;
  const sr = 44100;
  const off = new OfflineAudioContext(2, Math.ceil((built.total + 2.5) * sr), sr);
  try {
    ctx = off;
    master = buildMaster(off);
    outs.clear();
    decoded.clear();
    decoding.clear();
    voices = [];
    await Promise.all(setsFor(sound).map(decodeSet));
    backingBus = null;
    scheduleAll(off, sound, backing ? withBacking(built, sound, style, seed) : built.events, 0.05);
    const buf = await off.startRendering();
    let peak = 0;
    for (let c = 0; c < buf.numberOfChannels; c++) for (const v of buf.getChannelData(c)) peak = Math.max(peak, Math.abs(v));
    return { wav: toWav(buf), peak, seconds: buf.duration, chordStarts: built.chordStarts.map((t) => t + 0.05) };
  } finally {
    ctx = saved.ctx;
    master = saved.master;
    backingBus = null;
    outs.clear();
    saved.outs.forEach((v, k) => outs.set(k, v));
    decoded.clear();
    saved.decoded.forEach((v, k) => decoded.set(k, v));
    decoding.clear();
    saved.decoding.forEach((v, k) => decoding.set(k, v));
    voices = saved.voices;
  }
}

if (typeof window !== "undefined" && /[?&]audiotest/.test(window.location.search)) {
  window.__cs = { renderOffline, getLastSchedule, playProgression, stopPlayback, setPlaybackLoop, getPlaybackInfo };
}
