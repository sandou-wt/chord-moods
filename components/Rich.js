import { itemBySlug, pageBySlug } from "@/lib/catalog";
import { moodPath, progressionPath } from "@/lib/site";

const LINK = /\[([^\]]+)\]\((p|c):([a-z0-9-]+)\)/g;

/** href for an inline copy link; throws at build time if the target does not exist. */
export function richHref(lang, kind, slug) {
  if (kind === "p") {
    if (!itemBySlug(slug)) throw new Error(`Unknown progression link: ${slug}`);
    return progressionPath(lang, slug);
  }
  if (!pageBySlug(slug)) throw new Error(`Unknown category link: ${slug}`);
  return moodPath(lang, slug);
}

/** Render a copy string with [text](p:slug) / [text](c:slug) links. */
export function Rich({ lang, text }) {
  const out = [];
  let last = 0;
  let m;
  LINK.lastIndex = 0;
  while ((m = LINK.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <a key={m.index} href={richHref(lang, m[2], m[3])}>
        {m[1]}
      </a>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Plain-text version (for JSON-LD or meta). */
export function plain(text) {
  return text.replace(LINK, "$1");
}
