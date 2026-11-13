/**
 * Sampled instruments (all self-hosted in public/samples/<set>/<midi>.mp3) and which ones
 * fit each mood. Pure data, safe to import on the server.
 * Sources + licenses: public/samples/CREDITS.md
 */
import MANIFEST from "./sampleManifest.js";

/**
 * kind decides how a pattern is played: guitar = picked / strummed, keys = arpeggio / comping.
 * range: notes are folded by octaves into this range before playing.
 */
export const SOUNDS = {
  guitar: {
    icon: "🎸", en: "Guitar", zh: "吉他", set: "eguitar", kind: "guitar",
    range: [40, 81], gain: 0.72, release: 0.15, wet: 0.24, lowpass: 3600,
  },
  piano: {
    icon: "🎹", en: "Piano", zh: "钢琴", set: "piano", kind: "keys",
    range: [36, 88], gain: 1.3, release: 0.45, wet: 0.2,
  },
};

export const SOUND_IDS = Object.keys(SOUNDS);

/** Best match first, then alternatives. */
/** Best match first, then alternatives. */
export const MOOD_SOUNDS = {
  lofi: ["piano", "guitar"],
  happy: ["guitar", "piano"],
  sad: ["piano", "guitar"],
  cinematic: ["piano", "guitar"],
  dreamy: ["piano", "guitar"],
  dark: ["piano", "guitar"],
  groove: ["guitar", "piano"],
};

export function defaultSoundFor(moodId) {
  return (MOOD_SOUNDS[moodId] || ["piano"])[0];
}

/** Base instruments (sample sets) a sound needs. */
export function layersOf(id) {
  const s = SOUNDS[id] || SOUNDS.piano;
  return s.layers ? s.layers : [id in SOUNDS ? id : "piano"];
}

export function setInfo(set) {
  return MANIFEST[set];
}

export function nearestNote(notes, midi) {
  let best = notes[0];
  for (const n of notes) {
    const d = Math.abs(n - midi);
    const bd = Math.abs(best - midi);
    // prefer pitching a sample down rather than up when equidistant
    if (d < bd || (d === bd && n > best)) best = n;
  }
  return best;
}

export function foldInto(midi, [lo, hi]) {
  let m = midi;
  while (m < lo) m += 12;
  while (m > hi) m -= 12;
  return m;
}
