// Serve ./out and verify fret-tag faces swap instantly (inline SVG, no leftover img).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const ROOT = path.resolve("out");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end("404"); }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4182, r));
const base = "http://localhost:4182";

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
  // Faces must be inlined — abort any leftover /faces/*.svg fetches.
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const u = req.url();
    if (/\/faces\/[^/]+\.svg(\?|$)/.test(u)) {
      errors.push(`unexpected face fetch: ${u}`);
      return req.abort();
    }
    req.continue();
  });
  await page.setViewport(vp);
  await page.goto(base + url, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  return page;
}
const D = { width: 1280, height: 900, deviceScaleFactor: 1 };

async function readFret(page) {
  return page.evaluate(() => {
    const card = document.querySelector(".card");
    const wrap = card?.querySelector(".fret-tag .deg-face-wrap");
    const svg = wrap?.querySelector("svg.deg-face");
    const sel = card?.querySelector(".chip.sel") || card?.querySelector(".chip.now");
    const chip = card?.querySelector(".chip.sel") || sel;
    const chipWrap = chip?.querySelector(".deg-face-wrap");
    return {
      name: chip?.querySelector(".chip-name")?.textContent,
      chipFace: chipWrap?.dataset.face,
      chipBadge: chipWrap?.dataset.badge || "",
      fretFace: wrap?.dataset.face,
      fretBadge: wrap?.dataset.badge || "",
      fretLabel: card?.querySelector(".fret-tag")?.innerText.replace(/\s+/g, " ").trim(),
      hasSvg: !!svg,
      hasImg: !!card?.querySelector(".fret-tag img"),
      pathCount: svg?.querySelectorAll("path, circle, ellipse, rect").length || 0,
    };
  });
}

{
  const p = await open("/", D);
  const info = await p.evaluate(() => ({
    q: !!document.querySelector(".q-marks"),
    colors: !!document.querySelector("section.legend"),
    text: document.body.innerText.includes("Quality marks"),
  }));
  report(!info.q && !info.text, "en home has no Quality marks");
  report(!info.colors, "en home has no color legend");
  await p.close();
}
{
  const p = await open("/zh/", D);
  const info = await p.evaluate(() => ({
    q: !!document.querySelector(".q-marks"),
    text: document.body.innerText.includes("质量记号"),
  }));
  report(!info.q && !info.text, "zh home has no 质量记号");
  await p.close();
}
{
  const p = await open("/lofi-chord-progressions/", D);
  const info = await p.evaluate(() => ({
    q: !!document.querySelector(".q-marks"),
    imgs: document.querySelectorAll("img.deg-face").length,
    svgs: document.querySelectorAll("svg.deg-face").length,
    wraps: document.querySelectorAll(".deg-face-wrap[data-face]").length,
  }));
  report(info.q, "lofi page keeps Quality marks");
  report(info.imgs === 0, "no img.deg-face left: " + info.imgs);
  report(info.svgs > 0 && info.wraps === info.svgs, `inline svg faces: svg=${info.svgs} wraps=${info.wraps}`);

  const chips = await p.$$(".card:first-of-type .chips .chip");
  report(chips.length >= 4 && chips.length <= 8, "first card chip count " + chips.length);

  const seen = [];
  for (let i = 0; i < chips.length; i++) {
    await chips[i].click();
    // First animation frame after the click — the face must already match.
    const r = await p.evaluate(async () => {
      await new Promise((res) => requestAnimationFrame(res));
      const card = document.querySelector(".card");
      const chips = [...card.querySelectorAll(".chip")];
      const chip = chips.find((c) => c.classList.contains("sel"));
      const wrap = card.querySelector(".fret-tag .deg-face-wrap");
      const svg = wrap?.querySelector("svg.deg-face");
      const chipWrap = chip?.querySelector(".deg-face-wrap");
      return {
        name: chip?.querySelector(".chip-name")?.textContent,
        chipFace: chipWrap?.dataset.face,
        chipBadge: chipWrap?.dataset.badge || "",
        fretFace: wrap?.dataset.face,
        fretBadge: wrap?.dataset.badge || "",
        fretLabel: card.querySelector(".fret-tag")?.innerText.replace(/\s+/g, " ").trim(),
        hasSvg: !!svg,
        hasImg: !!card.querySelector(".fret-tag img"),
        pathCount: svg?.querySelectorAll("path, circle, ellipse, rect").length || 0,
      };
    });
    const match = r.chipFace === r.fretFace && r.chipBadge === r.fretBadge;
    report(match && r.hasSvg && !r.hasImg && r.pathCount > 0,
      `frame1 ${r.name} chip=${r.chipFace}/${r.chipBadge || "-"} fret=${r.fretFace}/${r.fretBadge || "-"} label="${r.fretLabel}" paths=${r.pathCount}`);
    seen.push(r.fretFace);
  }
  report(new Set(seen).size > 1, "fret face actually changed across chips: " + seen.join(" -> "));

  // Rapid back-and-forth with no extra delay beyond the click + one rAF.
  const flicker = [];
  for (let n = 0; n < 12; n++) {
    await chips[n % chips.length].click();
    const r = await readFret(p);
    const ok = r.chipFace === r.fretFace && r.chipBadge === r.fretBadge && r.hasSvg && !r.hasImg && r.pathCount > 0;
    flicker.push({ ok, name: r.name, want: `${r.chipFace}/${r.chipBadge || "-"}`, got: `${r.fretFace}/${r.fretBadge || "-"}` });
  }
  const bad = flicker.filter((s) => !s.ok);
  report(bad.length === 0, `rapid 12 switches, mismatches=${bad.length}` + (bad.length ? " " + JSON.stringify(bad.slice(0, 3)) : ""));
  console.log("rapid sequence", flicker.map((s) => s.name + ":" + s.got).join(", "));

  await p.close();
}

{
  const p = await open("/zh/lofi-chord-progressions/", D);
  const hasQ = await p.evaluate(() => !!document.querySelector(".q-marks"));
  report(hasQ, "zh lofi keeps 质量记号");
  await p.close();
}

await browser.close();
server.close();
if (errors.length) console.log("CONSOLE", errors);
if (fail.length || errors.length) {
  console.log("FAILED", fail.length, "console", errors.length);
  process.exit(1);
}
console.log("all face-switch checks passed");
