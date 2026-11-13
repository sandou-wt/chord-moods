import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const ROOT = path.resolve("out");
const SHOTS = "/workspace/site2-shots";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end("404"); }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4184, r));
const base = "http://localhost:4184";
fs.mkdirSync(SHOTS, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--font-render-hinting=none"],
});
const errors = [];
const fail = [];
function report(ok, msg) {
  if (!ok) fail.push(msg);
  console.log(ok ? "OK " : "FAIL", msg);
}
async function open(url, vp) {
  const page = await browser.newPage();
  page.on("pageerror", (e) => errors.push(`${url}: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`${url}: ${m.text()}`));
  await page.setViewport(vp);
  await page.goto(base + url, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  return page;
}
const D = { width: 1280, height: 900, deviceScaleFactor: 2 };
const M = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

{
  const p = await open("/", D);
  const info2 = await p.evaluate(() => ({
    q: !!document.querySelector(".q-marks"),
    types: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent)["@type"]),
  }));
  report(!info2.q, "home still has no quality marks");
  report(info2.types.includes("WebSite") && info2.types.includes("BreadcrumbList"), "home JSON-LD " + info2.types.join(","));
  await p.close();
}

{
  const p = await open("/lofi-chord-progressions/", D);
  const info = await p.evaluate(() => {
    const intro = document.querySelector(".seo-intro")?.textContent || "";
    const faqs = [...document.querySelectorAll(".faq details")];
    const openFaqs = faqs.filter((d) => d.open).length;
    const link = document.querySelector('a.card-detail[href*="lazy-and-smooth"]');
    return {
      introWords: intro.trim().split(/\s+/).length,
      introStart: intro.slice(0, 40),
      faqN: faqs.length,
      openFaqs,
      hasLink: !!link,
      href: link?.getAttribute("href"),
      qmarks: !!document.querySelector(".q-marks"),
    };
  });
  report(info.introWords >= 80 && info.introWords <= 120, "lofi intro words " + info.introWords + " " + info.introStart);
  report(info.faqN === 4 && info.openFaqs === 0, `lofi faq ${info.faqN} collapsed (open=${info.openFaqs})`);
  report(info.hasLink && info.href.includes("/progressions/imaj7-vi7-ii7-v7-lazy-and-smooth/"), "card details link to progression " + info.href);
  report(info.qmarks, "lofi keeps quality marks");
  await p.close();
}

const progUrl = "/progressions/imaj7-vi7-ii7-v7-lazy-and-smooth/";
{
  const p = await open(progUrl, D);
  const info = await p.evaluate(() => ({
    h1: document.querySelector("h1")?.textContent,
    why: document.querySelector(".why p")?.textContent || "",
    related: document.querySelectorAll(".related a").length,
    card: !!document.querySelector(".card"),
    chips: [...document.querySelectorAll(".card .chip-tag")].map((t) => t.textContent),
    faces: document.querySelectorAll(".deg-face-wrap[data-face]").length,
    fret: !!document.querySelector(".fretboard") || !!document.querySelector(".fret-pop"),
    crumbs: document.querySelector(".crumbs")?.innerText.replace(/\s+/g, " ").trim(),
    footerMoods: document.querySelectorAll(".foot-moods a").length,
    titleLinkOnPage: !!document.querySelector(".page-prog .card-detail, .page-prog .card-link"),
  }));
  report(info.h1.includes("Lazy"), "prog h1 " + info.h1);
  report(info.why.includes("home") && info.why.includes("glow"), "why uses degree/quality words: " + info.why.slice(0, 120));
  report(info.related >= 4, "related " + info.related);
  report(info.card && info.chips.length === 4, "playable card chips " + info.chips.join(" | "));
  report(info.faces >= 4, "faces " + info.faces);
  report(info.fret, "fretboard visible (default open)");
  report(info.crumbs.includes("Home") && info.crumbs.includes("Lazy"), "crumbs " + info.crumbs);
  report(info.footerMoods >= 20, "footer links " + info.footerMoods);
  report(!info.titleLinkOnPage, "featured card is not a self-link");
  await p.screenshot({ path: `${SHOTS}/seo-progression-desktop.png`, fullPage: false });
  await p.screenshot({ path: `${SHOTS}/seo-progression-desktop-full.png`, fullPage: true });
  await p.close();
}

{
  const p = await open("/zh/progressions/imaj7-vi7-ii7-v7-lazy-and-smooth/", M);
  const info = await p.evaluate(() => ({
    h1: document.querySelector("h1")?.textContent,
    why: document.querySelector(".why p")?.textContent || "",
    related: document.querySelectorAll(".related a").length,
    fret: !!document.querySelector(".fret-pop"),
    chips: [...document.querySelectorAll(".card .chip-tag")].map((t) => t.textContent),
  }));
  report(info.h1.includes("慵懒丝滑"), "zh h1 " + info.h1);
  report(info.why.includes("微醺") || info.why.includes("回家"), "zh why " + info.why.slice(0, 80));
  report(info.related >= 4 && info.fret, "zh related+fret " + info.related);
  report(info.chips.join(" ").includes("微醺"), "zh chips " + info.chips.join(" | "));
  await p.screenshot({ path: `${SHOTS}/seo-progression-zh-mobile.png`, fullPage: false });
  await p.screenshot({ path: `${SHOTS}/seo-progression-zh-mobile-full.png`, fullPage: true });
  await p.close();
}

await browser.close();
if (errors.length) console.log("CONSOLE", errors);
if (fail.length || errors.length) {
  console.log("FAILED", fail.length, "console", errors.length);
  process.exit(1);
}
console.log("all seo headless checks passed");
// leave server up? close it — lighthouse will start its own if needed
server.close();
