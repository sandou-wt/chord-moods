// Serve ./out, headless-check quality labels/badges, take screenshots.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const ROOT = path.resolve("out");
const SHOTS = "/workspace/site2-shots";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end("404"); }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4181, r));
const base = "http://localhost:4181";
fs.mkdirSync(SHOTS, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--font-render-hinting=none"],
});
const errors = [];
const fail = [];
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

function report(ok, msg) {
  if (!ok) fail.push(msg);
  console.log(ok ? "OK " : "FAIL", msg);
}

{
  const p = await open("/", D);
  const info = await p.evaluate(() => ({
    hasQ: !!document.querySelector(".q-marks"),
    qText: document.querySelector(".q-marks")?.innerText.replace(/\s+/g, " ").slice(0, 200),
    hasColorLegend: !!document.querySelector("section.legend"),
  }));
  report(info.hasQ, "home has quality marks: " + info.qText);
  report(!info.hasColorLegend, "home has no color legend");
  await p.close();
}

{
  const p = await open("/lofi-chord-progressions/", D);
  const info = await p.evaluate(() => {
    const first = document.querySelector(".card");
    const chips = [...first.querySelectorAll(".chip")].map((c) => ({
      name: c.querySelector(".chip-name")?.textContent,
      tag: c.querySelector(".chip-tag")?.textContent,
      hasBadge: !!c.querySelector(".q-badge"),
      badgeKind: c.querySelector(".q-badge")?.getAttribute("data-kind") || c.querySelector(".q-badge")?.dataset?.kind || "",
      tagW: c.querySelector(".chip-tag")?.scrollWidth,
      tagCW: c.querySelector(".chip-tag")?.clientWidth,
      chipW: c.clientWidth,
      overflowX: c.scrollWidth - c.clientWidth,
      tagOverflow: (c.querySelector(".chip-tag")?.scrollWidth || 0) - (c.querySelector(".chip-tag")?.clientWidth || 0),
    }));
    const marks = document.querySelector(".q-marks")?.innerText.replace(/\s+/g, " ");
    const compact = !!document.querySelector("section.legend.compact");
    const badges = document.querySelectorAll(".chip .q-badge").length;
    return { title: first.querySelector("h3")?.textContent, chips, marks, compact, badges, nCards: document.querySelectorAll(".card").length };
  });
  report(info.title?.includes("Lazy"), "first card is Lazy: " + info.title);
  const want = [
    ["Cmaj7", "home · glow", true],
    ["Am7", "longing · mellow", true],
    ["Dm7", "wander · mellow", true],
    ["G7", "tension · poised", true],
  ];
  want.forEach(([n, tag, badge], i) => {
    const c = info.chips[i];
    report(c?.name === n && c?.tag === tag, `chip ${i} ${c?.name} "${c?.tag}" (want ${n} ${tag})`);
    report(!!c?.hasBadge === badge, `chip ${i} badge=${c?.hasBadge}`);
    report(c.overflowX <= 1 && c.tagOverflow <= 2, `chip ${i} fits chipW=${c.chipW} overflow=${c.overflowX} tagOverflow=${c.tagOverflow} tagW=${c.tagW}/${c.tagCW}`);
  });
  report(info.compact, "mood page keeps compact degree legend");
  report(!!info.marks, "mood page has quality marks: " + info.marks);
  report(info.badges >= 4, "badges on chips: " + info.badges);

  // open fretboard on first chip
  const chip0 = await p.$(".card .chip");
  await chip0.click();
  await new Promise((r) => setTimeout(r, 400));
  const fret = await p.evaluate(() => {
    const t = document.querySelector(".fret-tag");
    return {
      text: t?.innerText.replace(/\s+/g, " ").trim(),
      hasBadge: !!t?.querySelector(".q-badge"),
      visible: !!document.querySelector(".fretboard"),
    };
  });
  report(fret.visible, "fretboard opened");
  report(fret.text?.includes("home") && fret.text?.includes("glow"), "fret tag: " + fret.text);
  report(fret.hasBadge, "fret tag has quality badge");

  await p.screenshot({ path: `${SHOTS}/quality-desktop.png`, fullPage: false });
  // tighter crop of first card + marks if needed — also a full page
  await p.screenshot({ path: `${SHOTS}/quality-desktop-full.png`, fullPage: true });
  await p.close();
}

{
  const p = await open("/zh/lofi-chord-progressions/", M);
  const info = await p.evaluate(() => {
    const first = document.querySelector(".card");
    const chips = [...first.querySelectorAll(".chip")].map((c) => ({
      name: c.querySelector(".chip-name")?.textContent,
      tag: c.querySelector(".chip-tag")?.textContent,
      hasBadge: !!c.querySelector(".q-badge"),
      overflowX: c.scrollWidth - c.clientWidth,
      tagOverflow: (c.querySelector(".chip-tag")?.scrollWidth || 0) - (c.querySelector(".chip-tag")?.clientWidth || 0),
      chipW: c.clientWidth,
    }));
    return { title: first.querySelector("h3")?.textContent, chips, marks: document.querySelector(".q-marks")?.innerText.replace(/\s+/g, " ") };
  });
  const want = [
    ["Cmaj7", "回家·微醺"],
    ["Am7", "想念·慵懒"],
    ["Dm7", "散步·慵懒"],
    ["G7", "紧张·待发"],
  ];
  want.forEach(([n, tag], i) => {
    const c = info.chips[i];
    report(c?.name === n && c?.tag === tag, `zh chip ${i} ${c?.name} "${c?.tag}" (want ${tag})`);
    report(c?.hasBadge, `zh chip ${i} has badge`);
    report(c.overflowX <= 1 && c.tagOverflow <= 2, `zh chip ${i} fits w=${c.chipW} overflow=${c.overflowX} tagOv=${c.tagOverflow}`);
  });
  report(!!info.marks?.includes("质量记号"), "zh quality marks: " + info.marks);

  const chip0 = await p.$(".card .chip");
  await chip0.click();
  await new Promise((r) => setTimeout(r, 400));
  const fret = await p.evaluate(() => document.querySelector(".fret-tag")?.innerText.replace(/\s+/g, " ").trim());
  report(fret?.includes("回家") && fret?.includes("微醺"), "zh fret tag: " + fret);

  await p.screenshot({ path: `${SHOTS}/quality-zh-mobile.png`, fullPage: false });
  await p.screenshot({ path: `${SHOTS}/quality-zh-mobile-full.png`, fullPage: true });
  await p.close();
}

// dreamy m9 / 7sus4 labels exist in DOM when that card is in view
{
  const p = await open("/dreamy-chord-progressions/", D);
  const found = await p.evaluate(() => {
    const tags = [...document.querySelectorAll(".chip-tag")].map((t) => t.textContent);
    return {
      lush: tags.includes("wander · lush"),
      hanging: tags.includes("tension · hanging"),
      glow: tags.filter((t) => t === "home · glow").length,
    };
  });
  report(found.lush && found.hanging, "dreamy has lush + hanging: " + JSON.stringify(found));
  await p.close();
}

await browser.close();
server.close();
if (errors.length) {
  console.log("CONSOLE", errors);
}
if (fail.length || errors.length) {
  console.log("FAILED", fail.length, "console", errors.length);
  process.exit(1);
}
console.log("all headless checks passed");
