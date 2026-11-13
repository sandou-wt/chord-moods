// Placeholder origin until the domain is bought (chordsteps.com is the candidate).
export const ORIGIN = "https://chord-moods.vercel.app";
export const BRAND = "ChordSteps";

export function homePath(lang) {
  return lang === "zh" ? "/zh/" : "/";
}
export function moodPath(lang, slug) {
  return lang === "zh" ? `/zh/${slug}/` : `/${slug}/`;
}

/** canonical + hreflang (en, zh-Hans, x-default) for a page that exists in both languages. */
export function alternates(lang, slug) {
  const en = slug ? moodPath("en", slug) : homePath("en");
  const zh = slug ? moodPath("zh", slug) : homePath("zh");
  return {
    canonical: lang === "zh" ? zh : en,
    languages: { en, "zh-Hans": zh, "x-default": en },
  };
}
