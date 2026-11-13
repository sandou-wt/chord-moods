// Placeholder origin until the domain is bought (chordsteps.com is the candidate).
export const ORIGIN = "https://chord-moods.vercel.app";
export const BRAND = "ChordMoods";

export function homePath(lang) {
  return lang === "zh" ? "/zh/" : "/";
}
export function moodPath(lang, slug) {
  return lang === "zh" ? `/zh/${slug}/` : `/${slug}/`;
}
export function progressionPath(lang, slug) {
  return lang === "zh" ? `/zh/progressions/${slug}/` : `/progressions/${slug}/`;
}

/**
 * canonical + hreflang (en, zh-Hans, x-default).
 * kind: "catalog" (home when slug is null, or a mood/style page) | "progression"
 */
export function alternates(lang, slug, kind = "catalog") {
  let en, zh;
  if (!slug) {
    en = homePath("en");
    zh = homePath("zh");
  } else if (kind === "progression") {
    en = progressionPath("en", slug);
    zh = progressionPath("zh", slug);
  } else {
    en = moodPath("en", slug);
    zh = moodPath("zh", slug);
  }
  return {
    canonical: lang === "zh" ? zh : en,
    languages: { en, "zh-Hans": zh, "x-default": en },
  };
}

export function absUrl(path) {
  return ORIGIN + path;
}

/** pageId is a mood id, a style stem, or falsy for the default card. */
export function ogImagePath(pageId) {
  return pageId ? `/og/${pageId}.png` : "/og/default.png";
}

export function ogIdFor(page) {
  if (!page) return null;
  return page.kind === "style" ? page.stem : page.id;
}
