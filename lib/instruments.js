/**
 * Sampled instruments (all self-hosted in public/samples/<set>/<midi>.mp3) and which ones
 * fit each mood. Pure data, safe to import on the server.
 * Sources + licenses: public/samples/CREDITS.md
 */
import MANIFEST from "./sampleManifest.js";

/**
 * kind decides how a pattern is played:
 *  guitar = picked / strummed, keys = arpeggio / comping, mallet = short repeated hits,
 *  pad = sustained chords.
 * range: notes are folded by octaves into this range before playing.
 */
export const SOUNDS = {
  piano: {
    icon: "🎹", en: "Piano", zh: "钢琴", set: "piano", kind: "keys",
    range: [36, 88], gain: 1.3, release: 0.45, wet: 0.2,
  },
  felt: {
    icon: "🧸", en: "Felt piano", zh: "毛毡钢琴", set: "piano", kind: "keys",
    range: [36, 84], gain: 1.47, release: 0.7, wet: 0.3, lowpass: 1500, attack: 0.012, velScale: 0.85,
  },
  epiano: {
    icon: "📻", en: "Lo-fi keys", zh: "电钢琴", set: "epiano", kind: "keys",
    range: [36, 84], gain: 0.57, release: 0.35, wet: 0.22, lowpass: 4200, swing: 0.6, tremolo: 4.5,
  },
  nylon: {
    icon: "🎸", en: "Nylon guitar", zh: "尼龙吉他", set: "nylon", kind: "guitar",
    range: [40, 81], gain: 0.91, release: 0.12, wet: 0.18,
  },
  strings: {
    icon: "🎻", en: "Strings", zh: "弦乐", set: "strings", kind: "pad",
    range: [36, 84], gain: 1.09, release: 0.9, wet: 0.3, attack: 0.18, lowpass: 5500,
  },
  pad: {
    icon: "☁️", en: "Warm pad", zh: "暖暖铺底", set: "pad", kind: "pad",
    range: [36, 79], gain: 0.79, release: 1.1, wet: 0.35, attack: 0.3, lowpass: 3200,
  },
  harp: {
    icon: "🧚", en: "Harp", zh: "竖琴", set: "harp", kind: "keys",
    range: [38, 88], gain: 1.41, release: 0.6, wet: 0.3,
  },
  musicbox: {
    icon: "🎐", en: "Music box", zh: "八音盒", set: "musicbox", kind: "mallet",
    range: [72, 98], gain: 1.48, release: 0.5, wet: 0.32, noBass: true,
  },
  kalimba: {
    icon: "🌼", en: "Kalimba", zh: "拇指琴", set: "kalimba", kind: "mallet",
    range: [60, 88], gain: 1.7, release: 0.3, wet: 0.24,
  },
  marimba: {
    icon: "🪵", en: "Marimba", zh: "马林巴", set: "marimba", kind: "mallet",
    range: [48, 96], gain: 0.87, release: 0.2, wet: 0.2,
  },
  vibes: {
    icon: "💎", en: "Vibraphone", zh: "颤音琴", set: "vibes", kind: "keys",
    range: [53, 89], gain: 0.42, release: 0.5, wet: 0.26, tremolo: 5.5,
  },
  // Layered presets: the first layer plays the pattern, the second sustains / sparkles.
  cinema: {
    icon: "🎬", en: "Piano + strings", zh: "钢琴+弦乐", layers: ["piano", "strings"], layerGain: [1, 0.55],
  },
  dream: {
    icon: "🌌", en: "Pad + music box", zh: "铺底+八音盒", layers: ["pad", "musicbox"], layerGain: [0.9, 0.7],
  },
};

export const SOUND_IDS = Object.keys(SOUNDS);

/** Best match first, then alternatives. */
export const MOOD_SOUNDS = {
  lofi: ["epiano", "vibes", "felt", "nylon"],
  happy: ["piano", "kalimba", "nylon", "musicbox"],
  sad: ["felt", "nylon", "strings", "harp"],
  cinematic: ["cinema", "piano", "strings", "harp"],
  dreamy: ["dream", "harp", "pad", "musicbox"],
  dark: ["strings", "pad", "felt", "piano"],
  groove: ["nylon", "marimba", "kalimba", "vibes"],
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
