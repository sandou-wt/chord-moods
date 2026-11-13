/**
 * Note events per instrument kind. Pure (DOM-free) so it can be tested in node and
 * reused by the offline renderer.
 * Event: { t, midi, end, gain, layer, s? (guitar string), palm? }
 */
import { buildEvents as buildGuitarEvents, buildChordEvents as guitarChord, makeRng, voiceChord, playStyleById } from "./guitar.js";
import { SOUNDS, foldInto, layersOf } from "./instruments.js";
import { parseNote } from "./chords.js";

const BPM = { fingerpick: 84, pop: 96, ballad: 68 };

function voicings(chords, styleId) {
  let prev = null;
  return chords.map((c) => {
    const v = voiceChord(c, styleId === "pop" ? "pop" : "fingerpick", prev);
    prev = v.upper;
    return v;
  });
}

/** Keys / mallets / harp: arpeggio ("fingerpick"), comping ("pop"), rolled ballad ("ballad"). */
function keysEvents(chords, styleId, inst, layer, rng, starts, barLen, beatLen, gainScale) {
  const events = [];
  const vel = (a) => 1 + (rng() * 2 - 1) * a;
  const jit = (ms) => (rng() * 2 - 1) * ms * 0.001;
  const swing = inst.swing || 0.5;
  const sw = (b) => {
    const whole = Math.floor(b + 1e-9);
    const f = b - whole;
    return whole + (f >= 0.5 - 1e-9 ? swing : f);
  };
  const mallet = inst.kind === "mallet";
  const vs = (inst.velScale || 1) * gainScale;
  const fold = (m) => foldInto(m, inst.range);
  const vcs = voicings(chords, styleId);
  vcs.forEach((v, ci) => {
    const t0 = starts[ci];
    const last = ci === chords.length - 1;
    const tEnd = last ? t0 + 3.6 : starts[ci + 1];
    const at = (b) => t0 + sw(b) * beatLen;
    const bass = inst.noBass ? null : fold(v.bass - (v.bass >= 48 ? 12 : 0));
    const up = v.upper.map((m) => fold(m + (inst.noBass ? 12 : 0)));
    const fifth = fold(v.alt);
    const add = (t, midi, ring, g) =>
      events.push({ t: Math.max(0, t + jit(6)), midi, end: Math.min(t + ring, tEnd + 0.25), gain: g * vel(0.08) * vs, layer });
    if (last) {
      if (bass != null) add(t0, bass, 3.6, 0.5);
      [fifth, ...up].forEach((m, k) => add(t0 + 0.05 + k * 0.07, m, 3.5, 0.36 - k * 0.02));
      return;
    }
    const ring = mallet ? beatLen * 1.6 : barLen + 0.2;
    if (styleId === "pop") {
      // comp: bass on 1 and 3, chord stabs on 1, the "and" of 2, and 4
      if (bass != null) {
        add(at(0), bass, barLen * 0.55, 0.5);
        add(at(2), bass + (bass + 7 <= inst.range[1] ? 7 : -5), barLen * 0.45, 0.38);
      }
      [[0, 0.36], [1.5, 0.3], [3, 0.27]].forEach(([b, g]) =>
        up.forEach((m, k) => add(at(b) + k * 0.008, m, mallet ? beatLen : beatLen * 1.25, g)));
    } else if (styleId === "ballad") {
      // slow rolled chord, then the top notes answer on beat 3
      if (bass != null) add(at(0), bass, barLen + 0.3, 0.5);
      [fifth, ...up].forEach((m, k) => add(at(0) + 0.06 + k * 0.075, m, mallet ? beatLen * 2 : barLen + 0.2, 0.32 + k * 0.01));
      add(at(2), up[1], mallet ? beatLen * 1.5 : barLen * 0.5 + 0.2, 0.26);
      add(at(2.5), up[2], mallet ? beatLen * 1.5 : barLen * 0.5 + 0.2, 0.28);
      if (mallet) add(at(3), up[0], beatLen * 1.5, 0.24);
    } else {
      // flowing 8th-note arpeggio over a held bass
      if (bass != null) add(at(0), bass, barLen + 0.3, 0.5);
      const seq = [fifth, up[0], up[1], up[2], up[1], up[0], up[1], up[2]];
      seq.forEach((m, k) => {
        if (k === 0 && bass == null) return;
        add(at(k * 0.5), m, ring, (k % 2 === 0 ? 0.33 : 0.27) + (m === up[2] ? 0.03 : 0));
      });
    }
  });
  return events;
}

/** Pads / strings: one held chord per bar; "pop" re-bows on beat 3. */
function padEvents(chords, styleId, inst, layer, rng, starts, barLen, beatLen, gainScale) {
  const events = [];
  const vel = (a) => 1 + (rng() * 2 - 1) * a;
  const fold = (m) => foldInto(m, inst.range);
  const vcs = voicings(chords, "fingerpick");
  vcs.forEach((v, ci) => {
    const t0 = starts[ci];
    const last = ci === chords.length - 1;
    const tEnd = last ? t0 + 3.4 : starts[ci + 1] + 0.12;
    const notes = [fold(v.bass - (v.bass >= 48 ? 12 : 0)), fold(v.alt), ...v.upper.map(fold)];
    const hits = styleId === "pop" && !last ? [[t0, t0 + barLen / 2 + 0.06], [t0 + barLen / 2, tEnd]] : [[t0, tEnd]];
    hits.forEach(([a, b], h) =>
      notes.forEach((m, k) =>
        events.push({ t: a + k * 0.012, midi: m, end: b, gain: (k === 0 ? 0.36 : 0.3) * (h ? 0.85 : 1) * vel(0.05) * gainScale, layer })
      )
    );
  });
  return events;
}

/**
 * Build events for a sound id (may be layered).
 * Returns { events, chordStarts, total }.
 */
export function buildSoundEvents(chords, soundId, styleId, { seed = 1, tempoScale = 1 } = {}) {
  const sound = SOUNDS[soundId] || SOUNDS.piano;
  const layers = layersOf(soundId);
  const rng = makeRng(seed);
  const first = SOUNDS[layers[0]];
  // Guitar keeps its own tempo/grooves from guitar.js.
  if (first.kind === "guitar" && layers.length === 1) {
    const g = buildGuitarEvents(chords, styleId, { tempoScale, seed });
    g.events.forEach((e) => (e.layer = 0));
    g.beatLen = 60 / (playStyleById(styleId).bpm * tempoScale);
    return g;
  }
  const bpm = (BPM[styleId] || 84) * tempoScale * (first.kind === "pad" ? 0.85 : 1);
  const beatLen = 60 / bpm;
  const barLen = beatLen * 4;
  const chordStarts = chords.map((_, i) => i * barLen);
  const total = (chords.length - 1) * barLen + 3.6;
  let events = [];
  layers.forEach((id, li) => {
    const inst = SOUNDS[id];
    const gs = sound.layerGain ? sound.layerGain[li] : 1;
    const fn = inst.kind === "pad" ? padEvents : keysEvents;
    events = events.concat(fn(chords, styleId, inst, li, rng, chordStarts, barLen, beatLen, gs));
  });
  events.sort((a, b) => a.t - b.t);
  return { events, chordStarts, total, beatLen };
}

/** One chord tap: guitar strums, keys roll, pads swell. */
export function buildTapEvents(chord, soundId) {
  const layers = layersOf(soundId);
  const first = SOUNDS[layers[0]];
  if (first.kind === "guitar" && layers.length === 1) {
    return guitarChord(chord).map((e) => ({ ...e, layer: 0 }));
  }
  const events = [];
  layers.forEach((id, li) => {
    const inst = SOUNDS[id];
    const gs = SOUNDS[soundId].layerGain ? SOUNDS[soundId].layerGain[li] : 1;
    const v = voiceChord(chord, "fingerpick", null);
    const notes = [
      ...(inst.noBass ? [] : [foldInto(v.bass - (v.bass >= 48 ? 12 : 0), inst.range)]),
      foldInto(v.alt + (inst.noBass ? 12 : 0), inst.range),
      ...v.upper.map((m) => foldInto(m + (inst.noBass ? 12 : 0), inst.range)),
    ];
    const roll = inst.kind === "pad" ? 0.01 : 0.035;
    notes.forEach((m, k) => events.push({ t: k * roll, midi: m, end: 2.4, gain: (k === 0 ? 0.42 : 0.32) * gs, layer: li }));
  });
  return events.sort((a, b) => a.t - b.t);
}

export { playStyleById };

/**
 * Light backing: a soft bass line on the chord roots and a simple drum groove matched to the
 * style. Events: { t, end, gain, bass: midi } or { t, gain, drum: "kick"|"snare"|"ghost"|"hat" }.
 * Grooves per style slot: fingerpick = laid-back, pop = pop beat, ballad (guitar "funk") = funk.
 */
export function buildBacking(chords, styleId, chordStarts, beatLen, { seed = 1, funk = false } = {}) {
  const rng = makeRng(seed ^ 0x5bd1);
  const vel = (a) => 1 + (rng() * 2 - 1) * a;
  const ev = [];
  const style = funk ? "funk" : styleId === "pop" ? "pop" : styleId === "ballad" ? "slow" : "easy";
  const D = {
    easy: { kick: [0, 2.5], snare: [1, 3], ghost: [], hat: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5], bass: [[0, 1.5, 0], [2, 1.4, 7]] },
    pop: { kick: [0, 1.5, 2], snare: [1, 3], ghost: [], hat: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5], bass: [[0, 1.3, 0], [1.5, 0.45, 0], [2, 0.9, 0], [3, 0.4, 7], [3.5, 0.45, 12]] },
    slow: { kick: [0, 2], snare: [3], ghost: [], hat: [0, 1, 2, 3], bass: [[0, 3.8, 0]] },
    funk: {
      kick: [0, 0.75, 2.5],
      snare: [1, 3],
      ghost: [1.75, 2.25, 3.75],
      hat: [...Array(16)].map((_, i) => i * 0.25),
      bass: [[0, 0.45, 0], [0.75, 0.2, 12], [1.5, 0.2, 0], [2.5, 0.45, 0], [3.25, 0.2, 10], [3.5, 0.2, 7]],
    },
  }[style];
  chords.forEach((c, ci) => {
    const t0 = chordStarts[ci];
    const last = ci === chords.length - 1;
    const rootPc = parseNote(c.bass || c.tones[0]).pc;
    const root = 28 + ((rootPc - 4 + 12) % 12); // E1..D#2
    if (last) {
      ev.push({ t: t0, drum: "kick", gain: 0.9 });
      ev.push({ t: t0, drum: "hat", gain: 0.5 });
      ev.push({ t: t0, bass: root, end: t0 + 2.6, gain: 0.9 });
      return;
    }
    const at = (b) => t0 + b * beatLen;
    D.kick.forEach((b) => ev.push({ t: at(b), drum: "kick", gain: (b === 0 ? 1 : 0.8) * vel(0.05) }));
    D.snare.forEach((b) => ev.push({ t: at(b), drum: "snare", gain: 0.85 * vel(0.06) }));
    D.ghost.forEach((b) => ev.push({ t: at(b), drum: "ghost", gain: 0.6 * vel(0.15) }));
    D.hat.forEach((b, i) => {
      const accent = style === "funk" ? (i % 4 === 2 ? 1 : i % 2 === 0 ? 0.75 : 0.45) : Math.round(b * 2) % 2 === 0 ? 0.9 : 0.6;
      ev.push({ t: at(b) + (rng() - 0.5) * 0.006, drum: "hat", gain: accent * vel(0.12) });
    });
    D.bass.forEach(([b, len, iv]) => {
      ev.push({ t: at(b), bass: root + iv, end: at(b) + len * beatLen, gain: (b === 0 ? 1 : 0.8) * vel(0.05) });
    });
  });
  return ev.sort((a, b) => a.t - b.t);
}
