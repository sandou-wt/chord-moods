// Serve ./out and take screenshots with headless Chrome.
// Usage: node scripts/shots.mjs [outDir]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const ROOT = path.resolve("out");
const OUT = process.argv[2] || "/workspace/site2-shots";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end("404"); }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4180, r));
const base = "http://localhost:4180";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--font-render-hinting=none"],
});
const errors = [];
async function open(url, vp) {
  const page = await browser.newPage();
  page.on("pageerror", (e) => errors.push(`${url}: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`${url}: ${m.text()}`));
  await page.setViewport(vp);
  await page.goto(base + url, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  return page;
}
const D = { width: 1280, height: 900, deviceScaleFactor: 1 };
const M = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

const shots = [
  ["/", D, "home-desktop.png"],
  ["/", M, "home-mobile.png"],
  ["/sad-chord-progressions/", D, "sad-desktop.png"],
  ["/sad-chord-progressions/", M, "sad-mobile.png"],
  ["/zh/", D, "zh-home-desktop.png"],
  ["/zh/", M, "zh-home-mobile.png"],
];
for (const [url, vp, name] of shots) {
  const p = await open(url, vp);
  await p.screenshot({ path: `${OUT}/${name}`, fullPage: true });
  await p.close();
}

// Fretboard open + playing state on the sad page.
{
  const p = await open("/sad-chord-progressions/", D);
  const cards = await p.$$(".card");
  const chips = await cards[1].$$(".chip");
  await chips[2].click();
  await new Promise((r) => setTimeout(r, 600));
  await (await cards[0].$(".play")).click();
  await p.waitForSelector(".card.playing .chip.now", { timeout: 15000 }).catch(() => errors.push("never reached playing state"));
  await new Promise((r) => setTimeout(r, 3200)); // into chord 2
  const state = await p.evaluate(() => [...document.querySelectorAll(".card")].slice(0, 2).map((c) => c.className + " now=" + [...c.querySelectorAll(".chip")].findIndex((x) => x.classList.contains("now"))));
  console.log("states", state);
  await p.screenshot({ path: `${OUT}/sad-fretboard-open.png`, clip: { x: 0, y: 380, width: 1280, height: 560 } });
  await p.screenshot({ path: `${OUT}/sad-fretboard-open-full.png` });
  // transpose to E and open a barre chord
  await p.select(".controls select", "E");
  await new Promise((r) => setTimeout(r, 300));
  const names = await p.evaluate(() => [...document.querySelectorAll(".card")][1].innerText.replace(/\n+/g, " | "));
  console.log("card2 in E:", names);
  await p.close();
}
{
  const p = await open("/zh/sad-chord-progressions/", M);
  const cards = await p.$$(".card");
  await (await cards[2].$$(".chip"))[2].click();
  await new Promise((r) => setTimeout(r, 600));
  await p.evaluate(() => document.querySelectorAll(".card")[2].scrollIntoView({ block: "center" }));
  await new Promise((r) => setTimeout(r, 400));
  await p.screenshot({ path: `${OUT}/zh-sad-mobile-fretboard.png` });
  await p.close();
}
console.log(errors.length ? "ERRORS:\n" + errors.join("\n") : "no console errors");
await browser.close();
server.close();
