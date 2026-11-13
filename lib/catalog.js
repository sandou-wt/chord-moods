/**
 * Original 7 mood categories plus 13 music-style tags.
 * Mood grouping and slugs stay as on the live site; styles come from category-proposal.json.
 */
import DATA from "./catalog-data.js";
import { progressionSlugFor } from "./seo.js";

export const MOODS = DATA.moods;
export const STYLES = DATA.styles;

const used = new Set();
export const ALL = DATA.items.map((item) => {
  let slug = progressionSlugFor(item);
  if (used.has(slug)) slug = `${slug}-${item.id}`;
  used.add(slug);
  return { ...item, slug };
});
export const PAGES = [...MOODS, ...STYLES];

const MOOD_BY_ID = Object.fromEntries(MOODS.map((m) => [m.id, m]));
const STYLE_BY_ID = Object.fromEntries(STYLES.map((s) => [s.id, s]));
const STYLE_BY_STEM = Object.fromEntries(STYLES.map((s) => [s.stem, s]));
const PAGE_BY_SLUG = Object.fromEntries(PAGES.map((p) => [p.slug, p]));
const ITEM_BY_SLUG = Object.fromEntries(ALL.map((p) => [p.slug, p]));
const ITEM_BY_ID = Object.fromEntries(ALL.map((p) => [p.id, p]));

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

export function itemBySlug(slug) {
  return ITEM_BY_SLUG[slug];
}

export function itemById(id) {
  return ITEM_BY_ID[id];
}

/** Same mood first, then shared styles, excluding the item itself. */
export function relatedItems(item, n = 6) {
  const out = [];
  const seen = new Set([item.id]);
  const push = (p) => {
    if (!p || seen.has(p.id)) return;
    seen.add(p.id);
    out.push(p);
  };
  for (const p of ALL) {
    if (out.length >= n) break;
    if (p.mood === item.mood) push(p);
  }
  const styleSet = new Set(item.styles);
  for (const p of ALL) {
    if (out.length >= n) break;
    if (p.styles.some((s) => styleSet.has(s))) push(p);
  }
  return out;
}

export const progressionsFor = itemsForMood;
export const feelingById = moodById;
