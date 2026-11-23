/** Run after npm run build: node --experimental-specifier-resolution=node scripts/landing-seo-check.mjs
 * Static HTML checks only: does not launch a browser or claim playback verification.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ALL, PAGES, pageBySlug, itemBySlug } from "../lib/catalog.js";
import { T } from "../lib/i18n.js";
import { pageCopy } from "../lib/seo-copy.js";
import { GUIDES } from "../lib/seo-guides.js";
import { MORE_COPY } from "../lib/seo-more.js";
import { moodPath, progressionPath, ORIGIN } from "../lib/site.js";

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const text = (s) => decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const plain = (s) => s.replace(/\[([^\]]+)\]\((?:p|c):[a-z0-9-]+\)/g, "$1");
const read = (url) => fs.readFileSync(path.join("out", url, "index.html"), "utf8");
const targets = PAGES.filter((p) => ["groove", "j-pop"].includes(p.id));
for (const page of targets) {
  const members = ALL.filter((p) => page.kind === "mood" ? p.mood === page.id : p.styles.includes(page.id));
  for (const lang of ["en", "zh"]) {
    const url = moodPath(lang, page.slug);
    const html = read(url);
    const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    const visible = text(body);
    const guide = GUIDES[page.id][lang];
    const copy = pageCopy(page);
    const title = text(html.match(/<title>([\s\S]*?)<\/title>/)[1]);
    assert.equal(title, T[lang].moodTitle(page));
    assert.equal(decode(html.match(/<meta name="description" content="([^"]*)"/)[1]), T[lang].moodDesc(page));
    assert.equal((body.match(/<h1\b/g) || []).length, 1);
    assert.ok(text(body.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]).includes(guide.h1));
    assert.ok(visible.includes(copy.intro[lang]));
    assert.ok(copy.intro[lang].includes(String(members.length)));
    // Deliberately stale display count must not leak into the new intro/metadata.
    assert.equal(pageCopy({ ...page, count: 999 }).intro[lang], copy.intro[lang]);
    assert.equal(T[lang].moodDesc({ ...page, count: 999 }), T[lang].moodDesc(page));
    assert.ok(!visible.includes("{count}"));
    assert.equal((body.match(/<article class="card /g) || []).length, members.length);
    assert.equal((body.match(/class="play"/g) || []).length, members.length);
    assert.ok(body.indexOf('id="listen-h0"') < body.indexOf('class="explore"'));
    const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, "unique section/control IDs");
    for (const section of [...guide.start, ...guide.sections]) {
      assert.ok(visible.includes(section.h));
      for (const p of section.p || []) assert.ok(visible.includes(plain(p)), "server-rendered paragraph");
      for (const pick of section.picks || []) {
        const item = itemBySlug(pick.slug);
        assert.ok(members.includes(item), "listening pick belongs to current category");
        const href = progressionPath(lang, item.slug);
        assert.ok(body.includes(`href="${href}"`));
        const detail = read(href);
        assert.ok(detail.includes('class="play"'), "destination has a playable example");
        assert.ok(visible.includes(pick.note));
      }
    }
    const more = MORE_COPY[page.id][lang];
    assert.ok(visible.includes(plain(more.p)));
    for (const m of JSON.stringify({ guide, more }).matchAll(/\]\((p|c):([a-z0-9-]+)\)/g)) {
      assert.ok(m[1] === "p" ? itemBySlug(m[2]) : pageBySlug(m[2]), "valid contextual link");
    }
    for (const m of body.matchAll(/href="(\/[^"?#]*)"/g)) {
      const href = decode(m[1]);
      assert.ok(fs.existsSync(path.join("out", href, href.endsWith("/") ? "index.html" : "")), `exists: ${href}`);
      if (lang === "zh" && href.includes("/progressions/")) assert.ok(href.startsWith("/zh/"));
    }
    assert.ok(html.includes(`<link rel="canonical" href="${ORIGIN}${url}"`));
    for (const [code, href] of [["en", moodPath("en",page.slug)], ["zh-Hans", moodPath("zh",page.slug)], ["x-default", moodPath("en",page.slug)]]) {
      assert.ok(html.includes(`hrefLang="${code}" href="${ORIGIN}${href}"`), `hreflang ${code}`);
    }
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const faq = schemas.find((s) => s["@type"] === "FAQPage");
    assert.equal(faq.mainEntity.length, copy.faq[lang].length);
    assert.equal((body.match(/<details>/g) || []).length, copy.faq[lang].length);
    for (const [i, entry] of faq.mainEntity.entries()) {
      assert.equal(entry.name, copy.faq[lang][i].q);
      assert.equal(entry.acceptedAnswer.text, copy.faq[lang][i].a);
      assert.ok(visible.includes(entry.name) && visible.includes(entry.acceptedAnswer.text));
    }
    const web = schemas.find((s) => s["@type"] === "WebPage");
    assert.equal(web.name, title);
    assert.equal(web.description, T[lang].moodDesc(page));
    assert.ok(html.includes("G-XRPB045FE6"));
    console.log(`PASS ${url}: ${members.length} unchanged playable cards, 3 listening picks, metadata, SSR, FAQ, links, canonical/hreflang, GA4`);
  }
}
console.log("All four priority landing pages passed static checks. Browser, screenshots and audio not exercised.");
