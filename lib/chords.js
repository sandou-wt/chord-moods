/**
 * Chord parsing, transposing, color/function tags and guitar shapes.
 * Data is written in C; colors come from each chord's function in that key,
 * so they stay the same when the whole progression is transposed.
 */

const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const SHARPS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLATS = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

export const KEYS = ["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
const FLAT_KEYS = new Set(["F", "Bb", "Eb", "Ab", "Db"]);

export function parseNote(name) {
  const letter = name[0];
  let acc = 0;
  for (const ch of name.slice(1)) {
    if (ch === "#" || ch === "♯") acc += 1;
    else if (ch === "b" || ch === "♭") acc -= 1;
  }
  if (!(letter in LETTER_PC)) throw new Error(`Bad note name: ${name}`);
  return { letter, acc, pc: (LETTER_PC[letter] + acc + 120) % 12 };
}

const QUALITY = {
  "": [0, 4, 7],
  m: [0, 3, 7],
  "7": [0, 4, 7, 10],
  maj7: [0, 4, 7, 11],
  m7: [0, 3, 7, 10],
  m9: [0, 3, 7, 10, 14], // minor 7 plus the 9th
  "7sus4": [0, 5, 7, 10],
  m7b5: [0, 3, 6, 10], // half-diminished
  dim: [0, 3, 6],
  sus2: [0, 2, 7],
  sus4: [0, 5, 7],
};

// Longer qualities first so m7b5 / 7sus4 / m9 are not eaten by m7, 7, or m.
const RE = /^([A-G][#b]?)(maj7|m7b5|m9|m7|7sus4|sus2|sus4|dim|m|7)?(?:\/([A-G][#b]?))?$/;

export function parseChord(name) {
  const m = RE.exec(name);
  if (!m) throw new Error(`Bad chord: ${name}`);
  const [, root, quality = "", bass] = m;
  const rootPc = parseNote(root).pc;
  const tones = QUALITY[quality].map((i) => SHARPS[(rootPc + i) % 12]);
  tones[0] = root;
  return { name, root, quality, bass: bass || null, rootPc, tones };
}

function spell(pc, key, original) {
  if (key === "C") return original;
  // Borrowed flat chords stay flat (bVI in D is Bb, not A#); naturals follow the key.
  let useFlats = FLAT_KEYS.has(key);
  if (original.includes("b")) useFlats = true;
  else if (original.includes("#")) useFlats = false;
  return (useFlats ? FLATS : SHARPS)[pc];
}

/** Transpose a chord symbol from C to `key`. */
export function transposeChord(name, key) {
  const c = parseChord(name);
  const shift = parseNote(key).pc;
  const root = spell((c.rootPc + shift) % 12, key, c.root);
  const bass = c.bass ? "/" + spell((parseNote(c.bass).pc + shift) % 12, key, c.bass) : "";
  return root + c.quality + bass;
}

/** Pretty text: Bb -> B♭, F# -> F♯. */
export function pretty(name) {
  return name.replace(/([A-G])b/g, "$1♭").replace(/([A-G])#/g, "$1♯").replace(/b(\d)/g, "♭$1");
}

// ---------------------------------------------------------------- color & feeling

/** Function colors (degree in C + minor-ish flag). tag = feeling word; face = SVG in /faces. */
const PALETTE = {
  home: { color: "#FFD166", face: "home" },
  dusk: { color: "#B9A7F0", face: "dusk" },
  wander: { color: "#F9A8C9", face: "wander" },
  lift: { color: "#7FD4F5", face: "lift" },
  wistful: { color: "#8FDCC2", face: "wistful" },
  pull: { color: "#FF9A76", face: "pull" },
  open: { color: "#A4E38E", face: "open" },
  ache: { color: "#B9CC9A", face: "ache" },
  tension: { color: "#FFB04D", face: "tension" },
  hazy: { color: "#F5CBA7", face: "hazy" },
  longing: { color: "#94C6FF", face: "longing" },
  edge: { color: "#FF8A95", face: "edge" },
  glimmer: { color: "#C9B8FF", face: "glimmer" },
  rebel: { color: "#B38CF2", face: "rebel" },
  gaze: { color: "#8C7CF0", face: "gaze" },
  bold: { color: "#F38FD6", face: "bold" },
  eerie: { color: "#76839F", face: "eerie" },
  mystery: { color: "#FF6F6F", face: "mystery" },
};

export const TAG_ZH = {
  home: "回家",
  dusk: "黄昏",
  wander: "散步",
  lift: "升起",
  wistful: "怀念",
  pull: "牵引",
  open: "敞开",
  ache: "隐痛",
  tension: "紧张",
  hazy: "朦胧",
  longing: "想念",
  edge: "悬崖",
  glimmer: "微光",
  rebel: "叛逆",
  gaze: "仰望",
  bold: "大胆",
  eerie: "诡异",
  mystery: "神秘",
};

/** English labels (most tags are already the word; ♭VI is two words). */
export const TAG_EN = {
  home: "home",
  dusk: "dusk",
  wander: "wander",
  lift: "lift",
  wistful: "wistful",
  pull: "pull",
  open: "open",
  ache: "ache",
  tension: "tension",
  hazy: "hazy",
  longing: "longing",
  edge: "edge",
  glimmer: "glimmer",
  rebel: "rebel",
  gaze: "gaze up",
  bold: "bold",
  eerie: "eerie",
  mystery: "mystery",
};

export function tagLabel(tag, lang) {
  return lang === "zh" ? TAG_ZH[tag] || tag : TAG_EN[tag] || tag;
}

export function faceSrc(tag) {
  const p = PALETTE[tag];
  return p ? `/faces/${p.face}.svg` : "/faces/home.svg";
}

export const LEGEND = ["home", "longing", "open", "tension", "wander", "wistful", "rebel", "gaze", "pull", "eerie"];

function minorish(q) {
  return q === "m" || q === "m7" || q === "m9" || q === "m7b5" || q === "dim";
}

export function chordFeel(name) {
  const c = parseChord(name);
  const d = c.rootPc;
  // sus chords borrow the color of the diatonic chord on that degree (Asus4 ~ Am).
  const mi = c.quality.startsWith("sus") ? [2, 4, 9, 11].includes(d) : minorish(c.quality);
  let tag;
  switch (d) {
    case 0: tag = c.quality === "dim" ? "eerie" : mi ? "dusk" : "home"; break;
    case 1: tag = "mystery"; break;
    case 2: tag = mi ? "wander" : "lift"; break;
    case 3: tag = "bold"; break;
    case 4: tag = mi ? "wistful" : "pull"; break;
    case 5: tag = mi ? "ache" : "open"; break;
    case 6: tag = "eerie"; break;
    case 7: tag = mi ? "hazy" : "tension"; break;
    case 8: tag = "gaze"; break;
    case 9: tag = mi ? "longing" : "pull"; break;
    case 10: tag = "rebel"; break;
    default: tag = c.quality === "dim" ? "edge" : mi ? "glimmer" : "pull";
  }
  const p = PALETTE[tag];
  return { tag, color: p.color, face: p.face, ink: inkFor(p.color) };
}

export function paletteFor(tag) {
  const p = PALETTE[tag];
  return { tag, color: p.color, face: p.face, ink: inkFor(p.color) };
}

function inkFor(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.58 ? "#ffffff" : "#3b2f4f";
}

const NUMERALS = ["I", "♭II", "II", "♭III", "III", "IV", "♭V", "V", "♭VI", "VI", "♭VII", "VII"];

/** Roman numeral relative to C. */
export function numeral(name) {
  const c = parseChord(name);
  let n = NUMERALS[c.rootPc];
  if (minorish(c.quality)) n = n.replace(/[IV]+/, (s) => s.toLowerCase());
  const suf = { "": "", m: "", "7": "7", maj7: "maj7", m7: "7", m9: "m9", "7sus4": "7sus4", m7b5: "ø7", dim: "°", sus2: "sus2", sus4: "sus4" }[c.quality];
  return n + suf + (c.bass ? "/" + NUMERALS[parseNote(c.bass).pc].replace("♭", "♭") : "");
}

// ---------------------------------------------------------------- guitar shapes

// Frets low E -> high e; -1 = muted.
const OPEN = {
  C: [-1, 3, 2, 0, 1, 0],
  Cmaj7: [-1, 3, 2, 0, 0, 0],
  C7: [-1, 3, 2, 3, 1, 0],
  Csus2: [-1, 3, 0, 0, 1, 3],
  Csus4: [-1, 3, 3, 0, 1, 1],
  D: [-1, -1, 0, 2, 3, 2],
  Dm: [-1, -1, 0, 2, 3, 1],
  Dm7: [-1, -1, 0, 2, 1, 1],
  D7: [-1, -1, 0, 2, 1, 2],
  E: [0, 2, 2, 1, 0, 0],
  Em: [0, 2, 2, 0, 0, 0],
  Em7: [0, 2, 2, 0, 3, 0],
  E7: [0, 2, 0, 1, 0, 0],
  Fmaj7: [-1, -1, 3, 2, 1, 0],
  Fsus2: [-1, -1, 3, 0, 1, 1],
  G: [3, 2, 0, 0, 0, 3],
  G7: [3, 2, 0, 0, 0, 1],
  Gmaj7: [3, 2, 0, 0, 0, 2],
  A: [-1, 0, 2, 2, 2, 0],
  Am: [-1, 0, 2, 2, 1, 0],
  Am7: [-1, 0, 2, 0, 1, 0],
  A7: [-1, 0, 2, 0, 2, 0],
  Asus4: [-1, 0, 2, 2, 3, 0],
  Asus2: [-1, 0, 2, 2, 0, 0],
  B7: [-1, 2, 1, 2, 0, 2],
  Bdim: [-1, 2, 3, 4, 3, -1],
  "G/B": [-1, 2, 0, 0, 0, 3],
  "C/E": [0, 3, 2, 0, 1, 0],
  G7sus4: [3, -1, 3, 0, 1, 1],
  Dm9: [-1, 5, 3, 5, 5, 5],
  Bm7b5: [-1, 2, 3, 2, 3, -1],
};

const E_SHAPE = {
  "": [0, 2, 2, 1, 0, 0],
  m: [0, 2, 2, 0, 0, 0],
  "7": [0, 2, 0, 1, 0, 0],
  m7: [0, 2, 0, 0, 0, 0],
  m9: [0, 2, 0, 0, 0, 2],
  "7sus4": [0, 2, 0, 2, 0, 0],
  m7b5: [0, 1, 0, 0, 3, 0],
  maj7: [0, -1, 1, 1, 0, -1],
  sus4: [0, 2, 2, 2, 0, 0],
  dim: [0, 1, 2, 0, -1, -1],
};
const A_SHAPE = {
  "": [-1, 0, 2, 2, 2, 0],
  m: [-1, 0, 2, 2, 1, 0],
  "7": [-1, 0, 2, 0, 2, 0],
  m7: [-1, 0, 2, 0, 1, 0],
  m9: [-1, 0, 2, 0, 0, 0],
  "7sus4": [-1, 0, 2, 0, 3, 0],
  m7b5: [-1, 0, 1, 0, 1, -1],
  maj7: [-1, 0, 2, 1, 2, 0],
  sus2: [-1, 0, 2, 2, 0, 0],
  sus4: [-1, 0, 2, 2, 3, 0],
  dim: [-1, 0, 1, 2, 1, -1],
};

/** { frets, barre: {fret, from, to} | null, bassNote } for a chord symbol. */
export function guitarShape(name) {
  const key = name.replace("#", "#");
  const c = parseChord(name);
  const enharm = { "C#": "Db", "D#": "Eb", "G#": "Ab", "A#": "Bb" };
  const alias = (s) => s.replace(/^([A-G]#)/, (r) => enharm[r] || r);
  const look = OPEN[key] || OPEN[alias(key)];
  if (look) return { frets: look, barre: null };
  const base = c.root + c.quality;
  if (OPEN[base] && c.bass) return { frets: OPEN[base], barre: null, slash: c.bass };
  if (OPEN[base]) return { frets: OPEN[base], barre: null };
  const cands = [];
  const eR = (c.rootPc - 4 + 12) % 12;
  const aR = (c.rootPc - 9 + 12) % 12;
  if (E_SHAPE[c.quality]) cands.push({ r: eR || 12, tpl: E_SHAPE[c.quality], from: 0 });
  if (A_SHAPE[c.quality]) cands.push({ r: aR || 12, tpl: A_SHAPE[c.quality], from: 1 });
  cands.sort((x, y) => x.r - y.r);
  const best = cands[0];
  if (!best) return { frets: [-1, -1, -1, -1, -1, -1], barre: null, slash: c.bass || null };
  const frets = best.tpl.map((f) => (f < 0 ? -1 : f + best.r));
  const at = frets.map((f, i) => (f === best.r ? i : -1)).filter((i) => i >= 0);
  let barre = null;
  if (at.length >= 2) {
    const from = at[0];
    const to = at[at.length - 1];
    if (frets.slice(from, to + 1).every((f) => f === -1 || f >= best.r)) barre = { fret: best.r, from, to };
  }
  return { frets, barre, slash: c.bass || null };
}
