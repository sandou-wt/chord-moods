import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { MOODS, STYLES, itemsFiltered } from "../lib/catalog.js";

const ROOT = path.resolve("out");
const SHOTS = "/workspace/site2-shots";
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".mp3": "audio/mpeg",
  ".woff2": "font/woff2",
  ".json": "application/json",
};
const server = http.createServer((req, res) => {
  const pth = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(ROOT, pth);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) {
    res.writeHead(404);
    return res.end("404");
  }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4183, r));
const base = "http://127.0.0.1:4183";
fs.mkdirSync(SHOTS, { recursive: true });

const fail = [];
const log = (ok, msg) => {
  console.log(`${ok ? "OK " : "FAIL"} ${msg}`);
  if (!ok) fail.push(msg);
};

function readPage(urlPath) {
  return fs.readFileSync(path.join(ROOT, urlPath, "index.html"), "utf8");
}
function seoCheck(urlPath, expect) {
  const html = readPage(urlPath || ".");
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || "";
  const canon = (html.match(/rel="canonical" href="([^"]+)"/i) || [])[1] || "";
  const langs = Object.fromEntries(
    [...html.matchAll(/rel="alternate"[^>]*hrefLang="([^"]+)"[^>]*href="([^"]+)"/gi),
     ...html.matchAll(/rel="alternate"[^>]*href="([^"]+)"[^>]*hrefLang="([^"]+)"/gi)].map((m) =>
      m[0].toLowerCase().includes("hreflang=\"" + (m[1].toLowerCase().startsWith("http") ? m[2] : m[1]).toLowerCase())
        ? (m[1].startsWith("http") ? [m[2], m[1]] : [m[1], m[2]])
        : [m[1].startsWith("http") ? m[2] : m[1], m[1].startsWith("http") ? m[1] : m[2]]
    )
  );
  // simpler parse
  const simple = {};
  for (const tag of html.match(/<link[^>]+rel="alternate"[^>]*>/gi) || []) {
    const lang = (tag.match(/hreflang="([^"]+)"/i) || [])[1];
    const href = (tag.match(/href="([^"]+)"/i) || [])[1];
    if (lang && href) simple[lang] = href;
  }
  if (expect.titlePart && !title.includes(expect.titlePart)) {
    log(false, `${urlPath || "/"} title missing ${expect.titlePart}: ${title}`);
  } else {
    log(true, `title ${urlPath || "/"} ${title}`);
  }
  if (expect.canonical && canon !== expect.canonical) log(false, `${urlPath} canonical ${canon} != ${expect.canonical}`);
  else log(true, `canonical ${urlPath || "/"} ${canon}`);
  for (const [k, v] of Object.entries(expect.langs || {})) {
    if (simple[k] !== v) log(false, `${urlPath || "/"} hreflang ${k} ${simple[k]} != ${v}`);
  }
}

seoCheck("", {
  titlePart: "175",
  canonical: "https://chord-moods.vercel.app/",
  langs: {
    en: "https://chord-moods.vercel.app/",
    "zh-Hans": "https://chord-moods.vercel.app/zh/",
    "x-default": "https://chord-moods.vercel.app/",
  },
});
seoCheck("zh", {
  titlePart: "175",
  canonical: "https://chord-moods.vercel.app/zh/",
  langs: {
    en: "https://chord-moods.vercel.app/",
    "zh-Hans": "https://chord-moods.vercel.app/zh/",
    "x-default": "https://chord-moods.vercel.app/",
  },
});
for (const p of [...MOODS, ...STYLES]) {
  for (const lang of ["en", "zh"]) {
    const urlPath = lang === "zh" ? `zh/${p.slug}` : p.slug;
    const canon = `https://chord-moods.vercel.app/${lang === "zh" ? "zh/" : ""}${p.slug}/`;
    seoCheck(urlPath, {
      titlePart: String(p.count),
      canonical: canon,
      langs: {
        en: `https://chord-moods.vercel.app/${p.slug}/`,
        "zh-Hans": `https://chord-moods.vercel.app/zh/${p.slug}/`,
        "x-default": `https://chord-moods.vercel.app/${p.slug}/`,
      },
    });
  }
}

// collision / kept slugs
log(fs.existsSync(path.join(ROOT, "lofi-chord-progressions/index.html")), "mood /lofi-chord-progressions exists");
log(fs.existsSync(path.join(ROOT, "lofi-style-chord-progressions/index.html")), "style /lofi-style-chord-progressions exists");
log(fs.existsSync(path.join(ROOT, "cinematic-chord-progressions/index.html")), "mood /cinematic-chord-progressions exists");
log(fs.existsSync(path.join(ROOT, "cinematic-style-chord-progressions/index.html")), "style /cinematic-style-chord-progressions exists");
log(fs.existsSync(path.join(ROOT, "groovy-chord-progressions/index.html")), "mood /groovy-chord-progressions exists");
log(!fs.existsSync(path.join(ROOT, "groove-chord-progressions/index.html")), "no /groove-chord-progressions page");
log(fs.existsSync(path.join(ROOT, "faces/home.svg")), "faces exported");
log(fs.existsSync(path.join(ROOT, "faces/mystery.svg")) && fs.existsSync(path.join(ROOT, "faces/gaze.svg")) && fs.existsSync(path.join(ROOT, "faces/edge.svg")), "renamed-degree faces exported");

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
log((sitemap.match(/<url>/g) || []).length === 42, `sitemap urls ${(sitemap.match(/<url>/g) || []).length} expect 42`);
log(!sitemap.includes("groove-chord-progressions"), "sitemap has no groove- (uses groovy)");
log(sitemap.includes("groovy-chord-progressions") && sitemap.includes("lofi-style-chord-progressions"), "sitemap has groovy + lofi-style");

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"],
});

async function openPage(url, viewport) {
  const page = await browser.newPage();
  await page.setViewport(viewport || { width: 1440, height: 1100 });
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror " + e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push("console " + m.text());
  });
  page.on("requestfailed", (r) => {
    const u = r.url();
    if (u.includes("favicon")) return;
    errors.push(`failed ${u} ${r.failure()?.errorText || ""}`);
  });
  const res = await page.goto(url, { waitUntil: "networkidle0", timeout: 30000 });
  return { page, errors, status: res?.status() };
}

const guitarMoods = new Set(["happy", "groove"]);
for (const lang of ["en", "zh"]) {
  for (const p of [...MOODS, ...STYLES]) {
    const url = lang === "zh" ? `${base}/zh/${p.slug}/` : `${base}/${p.slug}/`;
    const { page, errors, status } = await openPage(url);
    const count = await page.$$eval(".card", (els) => els.length);
    const faces = await page.$$eval("img.deg-face", (els) => els.length);
    const h1 = await page.$eval("h1", (el) => el.textContent.replace(/\s+/g, " ").trim());
    log(
      status === 200 && count === p.count && errors.length === 0,
      `${url.replace(base, "")} status=${status} cards=${count} expect=${p.count} faces=${faces} h1="${h1}" errors=${errors.length}${errors.length ? " " + errors.join(" | ") : ""}`
    );
    log(faces > 0, `  faces rendered on ${p.slug} (${faces})`);
    if (p.kind === "mood") {
      const guitarFirst = guitarMoods.has(p.id);
      const want = lang === "zh" ? (guitarFirst ? "吉他" : "钢琴") : guitarFirst ? "Guitar" : "Piano";
      const starOn = await page.$$eval(".picker button", (btns) =>
        btns.map((b) => ({ text: b.textContent, star: !!b.querySelector(".snd-star") }))
      );
      const hit = starOn.find((s) => s.star);
      log(!!hit && hit.text.includes(want), `  default instrument ${p.id} star="${hit && hit.text}" want ${want}`);
    }
    await page.close();
  }
}

// homepage tabs + chips + filter
{
  const { page, errors, status } = await openPage(base + "/");
  const tabs = await page.$$eval(".mood-tab", (els) => els.length);
  const chips = await page.$$eval(".style-chip", (els) => els.length);
  const preview = await page.$$eval(".card", (els) => els.length);
  const faces = await page.$$eval("img.deg-face", (els) => els.length);
  log(status === 200 && errors.length === 0, `home status=${status} tabs=${tabs} chips=${chips} preview=${preview} faces=${faces} errors=${errors.length}${errors.length ? " " + errors.join(" | ") : ""}`);
  log(tabs === 8, `home mood tabs All+7=${tabs}`);
  log(chips === 13, `home style chips=${chips}`);
  log(preview === 21, `home All preview cards=${preview} expect 21`);
  log(faces >= 10, `home legend faces=${faces}`);

  for (const t of await page.$$(".mood-tab")) {
    const tx = await t.evaluate((e) => e.textContent);
    if (/Happy|明亮元气|Bright/.test(tx)) {
      await t.click();
      break;
    }
  }
  await page.waitForFunction(() => document.querySelectorAll(".card").length === 38, { timeout: 5000 }).catch(() => {});
  const afterHappy = await page.$$eval(".card", (els) => els.length);
  log(afterHappy === 38, `home happy tab cards=${afterHappy} expect 38`);

  const expectPopHappy = itemsFiltered({ moodId: "happy", styleId: "pop" }).length;
  for (const c of await page.$$(".style-chip")) {
    const info = await c.evaluate((e) => ({ text: e.textContent, disabled: e.disabled, n: e.querySelector(".chip-n")?.textContent }));
    if (!info.disabled && Number(info.n) > 0 && /pop|流行/i.test(info.text) && !/j-pop|日系/i.test(info.text)) {
      await c.click();
      break;
    }
  }
  await page.waitForFunction((n) => document.querySelectorAll(".card").length === n, { timeout: 5000 }, expectPopHappy).catch(() => {});
  const afterChip = await page.$$eval(".card", (els) => els.length);
  log(afterChip === expectPopHappy && expectPopHappy > 0, `home happy+pop cards=${afterChip} expect=${expectPopHappy}`);
  await page.close();
}

// mood page chip filter + noindex + faces screenshot
{
  const { page, errors } = await openPage(base + "/sad-chord-progressions/");
  const start = await page.$$eval(".card", (els) => els.length);
  const faces = await page.$$eval("img.deg-face", (els) => els.length);
  log(start === 24 && errors.length === 0 && faces > 0, `sad start cards=${start} faces=${faces} errors=${errors.length}${errors.length ? " " + errors.join(" | ") : ""}`);

  // open first chord so fret-tag face is visible
  const firstChip = await page.$(".card .chip");
  if (firstChip) await firstChip.click();
  await page.waitForSelector(".fret-tag .deg-face", { timeout: 3000 }).catch(() => {});
  const fretFace = await page.$(".fret-tag .deg-face");
  log(!!fretFace, "sad fret-tag shows degree face");

  // labels: no leftover spice/epic emoji words as degree names on chips? mystery/gaze up if present
  const labels = await page.$$eval(".chip-tag", (els) => els.map((e) => e.textContent.trim()));
  log(!labels.includes("spice") && !labels.includes("epic") && !labels.includes("辛辣") && !labels.includes("史诗"), `sad chip tags ok: ${[...new Set(labels)].join(", ")}`);

  await page.screenshot({ path: path.join(SHOTS, "categories-desktop.png"), fullPage: false });
  console.log("SHOT categories-desktop.png");

  // style filter on lofi mood (has jazz?)
  await page.close();
}

{
  const { page } = await openPage(base + "/lofi-chord-progressions/");
  const start = await page.$$eval(".card", (els) => els.length);
  log(start === 30, `lofi mood cards=${start} expect 30`);
  const expect = itemsFiltered({ moodId: "lofi", styleId: "jazz-rnb" }).length;
  for (const c of await page.$$(".style-chip")) {
    const tx = await c.evaluate((e) => e.textContent);
    if (/jazz|爵士/i.test(tx)) {
      await c.click();
      break;
    }
  }
  if (expect > 0) {
    await page.waitForFunction((n) => document.querySelectorAll(".card").length === n, { timeout: 5000 }, expect).catch(() => {});
    const after = await page.$$eval(".card", (els) => els.length);
    const url = page.url();
    const robots = await page.evaluate(() => document.querySelector('meta[name="robots"]')?.getAttribute("content") || "");
    log(after === expect && url.includes("style=jazz"), `lofi?style=jazz cards=${after} expect=${expect} url=${url} robots=${robots}`);
    log(/noindex/i.test(robots), `lofi?style=jazz robots noindex (${robots})`);
  } else {
    log(true, "lofi+jazz is 0, skipped filter assert");
  }
  await page.close();
}

{
  const { page, errors, status } = await openPage(base + "/zh/sad-chord-progressions/", {
    width: 390,
    height: 844,
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  const faces = await page.$$eval("img.deg-face", (els) => els.length);
  const count = await page.$$eval(".card", (els) => els.length);
  log(status === 200 && errors.length === 0 && count === 24, `zh sad mobile status=${status} cards=${count} faces=${faces} errors=${errors.length}${errors.length ? " " + errors.join(" | ") : ""}`);
  // scroll a bit to show chips/faces
  await page.evaluate(() => {
    const el = document.querySelector(".grid, .chips, .legend");
    if (el) el.scrollIntoView({ block: "start" });
  });
  const firstChip = await page.$(".card .chip");
  if (firstChip) await firstChip.click();
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: path.join(SHOTS, "categories-zh-mobile.png"), fullPage: false });
  console.log("SHOT categories-zh-mobile.png");
  await page.close();
}

await browser.close();
server.close();
if (fail.length) {
  console.log("\nFAILED", fail.length);
  for (const f of fail) console.log(" -", f);
  process.exit(1);
}
console.log("\nALL CHECKS PASSED");
