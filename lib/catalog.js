/**
 * Original 7 mood categories plus 13 music-style tags.
 * Mood grouping and slugs stay as on the live site; styles come from category-proposal.json.
 */
import DATA from "./catalog-data.js";

export const MOODS = DATA.moods;
export const STYLES = DATA.styles;
export const ALL = DATA.items;
export const PAGES = [...MOODS, ...STYLES];

const MOOD_BY_ID = Object.fromEntries(MOODS.map((m) => [m.id, m]));
const STYLE_BY_ID = Object.fromEntries(STYLES.map((s) => [s.id, s]));
const STYLE_BY_STEM = Object.fromEntries(STYLES.map((s) => [s.stem, s]));
const PAGE_BY_SLUG = Object.fromEntries(PAGES.map((p) => [p.slug, p]));

export function moodById(id) {
  return MOOD_BY_ID[id];
}

export function styleById(id) {
  return STYLE_BY_ID[id];
}

export function styleByStem(stem) {
  return STYLE_BY_STEM[stem] || null;
}

export function pageBySlug(slug) {
  return PAGE_BY_SLUG[slug];
}

export function moodBySlug(slug) {
  const p = PAGE_BY_SLUG[slug];
  return p && p.kind === "mood" ? p : undefined;
}

export function itemsForMood(moodId) {
  return ALL.filter((p) => p.mood === moodId);
}

export function itemsForStyle(styleId) {
  return ALL.filter((p) => p.styles.includes(styleId));
}

export function itemsFiltered({ moodId = null, styleId = null } = {}) {
  return ALL.filter((p) => (!moodId || p.mood === moodId) && (!styleId || p.styles.includes(styleId)));
}

export const progressionsFor = itemsForMood;
export const feelingById = moodById;
