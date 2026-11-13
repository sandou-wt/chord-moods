import { chordFeel, feelLabel, numeral, pretty } from "./chords.js";
import { BRAND, ORIGIN, alternates, ogImagePath } from "./site.js";

function slugToken(num) {
  return num
    .toLowerCase()
    .replace(/♭/g, "b")
    .replace(/♯/g, "s")
    .replace(/°/g, "dim")
    .replace(/ø/g, "h")
    .replace(/\//g, "-over-")
    .replace(/[^a-z0-9-]+/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function nameSlug(s) {
  return s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** URL slug: roman-numeral pattern + English title, e.g. i-v-vi-iv-feel-good-anthem */
export function progressionSlugFor(item) {
  const pattern = item.chords.map((c) => slugToken(numeral(c))).join("-");
  return `${pattern}-${nameSlug(item.en)}`;
}

export function numeralLine(chords) {
  return chords.map((c) => numeral(c)).join(" – ");
}

function qualityNotes(feels, lang) {
  const mods = [];
  const seen = new Set();
  for (const f of feels) {
    if (!f.feel.mod || seen.has(f.feel.mod.id)) continue;
    seen.add(f.feel.mod.id);
    mods.push(f.feel.mod);
  }
  if (!mods.length) return lang === "zh" ? "这里大多是三和弦，颜色更直接，轮廓也更清楚。" : "Most of these are plain triads, so the colors feel direct and the outline stays clear.";
  const bits = mods.map((m) => (lang === "zh" ? `${m.zh}` : m.en));
  if (lang === "zh") {
    return `多出来的质量词（${bits.join("、")}）是这些色彩发亮或发软的原因：七和弦和挂留不会把情绪说满，只是在底词旁边轻轻加一层。`;
  }
  return `The extra quality words (${bits.join(", ")}) are why the colors soften or spark: sevenths and sus chords never quite say the feeling in a straight line.`;
}

/**
 * Short "why it sounds this way" paragraph using degree + quality imagery words.
 * Unique per item because it names the title, subtitle, numerals, and feel journey.
 */
export function explainProgression(item, lang, { mood, tip } = {}) {
  const feels = item.chords.map((c) => {
    const feel = chordFeel(c);
    return { name: pretty(c), num: numeral(c), feel, label: feelLabel(feel, lang) };
  });
  const nums = feels.map((f) => f.num).join(" – ");
  const names = feels.map((f) => f.name).join("  ");
  const journey = feels.map((f) => f.label).join(" → ");
  const title = lang === "zh" ? item.zh : item.en;
  const sub = (item.sub && (item.sub[lang] || item.sub.en)) || "";
  const moodName = mood ? (lang === "zh" ? mood.zh.name : mood.en.name) : "";
  const moodShort = mood ? (lang === "zh" ? mood.zh.short || mood.zh.name : mood.en.short || "chord") : "";
  const q = qualityNotes(feels, lang);
  const tipLine = tip ? (lang === "zh" ? tip.zh : tip.en) : "";
  if (lang === "zh") {
    const tipZh = tipLine ? `也呼应了这类心情的小提示：${tipLine}。` : "";
    return `「${title}」是一条${moodName}的和弦进行，走向是 ${nums}（在 C 大调里是 ${names}）。感觉一路从 ${journey} 走过去。${q}${tipZh}所以它会像「${sub}」那样。可以在上面用钢琴或吉他试听，也可以随时换调。`;
  }
  const tipEn = tipLine ? ` That matches a small tip for this mood: ${tipLine.charAt(0).toLowerCase()}${tipLine.slice(1)}.` : "";
  return `${title} is a ${moodShort} chord progression that moves ${nums} (${names} in C). The feeling walks ${journey}. ${q}${tipEn} That is why it fits a scene like “${sub}.” Play it on piano or guitar above, and switch keys if you want it higher or lower.`;
}

export function jsonLdWebsite(lang) {
  const url = lang === "zh" ? `${ORIGIN}/zh/` : `${ORIGIN}/`;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND,
    url: ORIGIN,
    inLanguage: lang === "zh" ? "zh-Hans" : "en",
    description:
      lang === "zh"
        ? "按情绪和风格分类的和弦进行表，钢琴和吉他真实采样一键试听。"
        : "A chord progression chart sorted by mood and style, with real piano and guitar samples you can hear in one tap.",
    publisher: { "@type": "Organization", name: BRAND, url: ORIGIN },
  };
}

export function jsonLdBreadcrumbs(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.url ? { item: it.url.startsWith("http") ? it.url : ORIGIN + it.url } : {}),
    })),
  };
}

export function jsonLdFaq(faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };
}

export function jsonLdWebPage({ name, description, url, lang, image }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: url.startsWith("http") ? url : ORIGIN + url,
    inLanguage: lang === "zh" ? "zh-Hans" : "en",
    isPartOf: { "@type": "WebSite", name: BRAND, url: ORIGIN },
    ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: ORIGIN + image } } : {}),
  };
}

/** Shared title/description/canonical/hreflang/OG/Twitter metadata. */
export function socialMeta({ title, description, lang, slug = null, kind = "catalog", imageId = null }) {
  const alts = alternates(lang, slug, kind);
  const image = ogImagePath(imageId);
  return {
    title,
    description,
    alternates: alts,
    openGraph: {
      title,
      description,
      locale: lang === "zh" ? "zh_CN" : "en_US",
      type: "website",
      siteName: BRAND,
      url: ORIGIN + alts.canonical,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
