/**
 * 175 progressions in C, grouped by mood. Source: Xiaohongshu notes compiled
 * in /workspace/xhs-chords/master-v2 (old site 99 + 76 new).
 * Card main title = title (a short feeling word); subtitle = sub (the scene).
 */

import DATA from "./progressions.js";

export const MOODS = DATA;

export const ALL = MOODS.flatMap((m) =>
  m.list.map((p) => ({
    id: p.id,
    mood: m.id,
    chords: p.chords.trim().split(/\s+/),
    en: p.title.en,
    zh: p.title.zh,
    sub: p.sub,
  }))
);

export function moodBySlug(slug) {
  return MOODS.find((m) => m.slug === slug);
}

export function progressionsFor(moodId) {
  return ALL.filter((p) => p.mood === moodId);
}
