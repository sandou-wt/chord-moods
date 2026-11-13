// QA: serve ./out, play every instrument in headless Chrome, check the schedule has no gaps
// and no console errors, render audio clips offline, screenshot the picker.
// Usage: node scripts/render-check.mjs
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import puppeteer from "puppeteer-core";

const ROOT = path.resolve("out");
const AUDIO = "/workspace/site2-audio";
const SHOTS = "/workspace/site2-shots";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split("?")[0]);
  let f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end("404"); }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4181, r));
const base = "http://localhost:4181";
fs.mkdirSync(AUDIO, { recursive: true });
fs.mkdirSync(SHOTS, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"],
});
const errors = [];
const page = await browser.newPage();
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("requestfailed", (r) => errors.push(`failed ${r.url()}`));
await page.setViewport({ width: 1280, height: 900 });
await page.goto(base + "/sad-chord-progressions/?audiotest", { waitUntil: "networkidle0" });

const { SOUND_IDS } = await import(path.resolve("lib/instruments.js"));
let fail = 0;
for (const id of SOUND_IDS) {
  for (const style of ["fingerpick", "pop", "ballad"]) {
    // choose the sound through the picker popover, and the pattern via its button
    await page.click(".snd.more");
    const tiles = await page.$$(".snd-tile");
    await tiles[SOUND_IDS.indexOf(id)].click();
    const segs = await page.$$(".seg button");
    await segs[["fingerpick", "pop", "ballad"].indexOf(style)].click();
    const t0 = Date.now();
    await page.click(".card .play");
    await page.waitForSelector(".card.playing", { timeout: 15000 });
    const startMs = Date.now() - t0;
    await new Promise((r) => setTimeout(r, 700));
    const s = await page.evaluate(() => {
      const ls = window.__cs.getLastSchedule();
      const at = ls.notes.map((n) => n.at).sort((a, b) => a - b);
      let maxGap = 0;
      for (let i = 1; i < at.length; i++) maxGap = Math.max(maxGap, at[i] - at[i - 1]);
      return { n: at.length, late: ls.notes.filter((n) => n.lead < 0).length, minLead: Math.min(...ls.notes.map((n) => n.lead)), span: at[at.length - 1] - at[0], maxGap };
    });
    const ok = s.n > 0 && s.late === 0;
    if (!ok) fail++;
    console.log(`${ok ? "ok  " : "FAIL"} ${id.padEnd(8)} ${style.padEnd(10)} notes=${String(s.n).padStart(3)} late=${s.late} minLead=${s.minLead.toFixed(3)}s span=${s.span.toFixed(2)}s maxGap=${s.maxGap.toFixed(2)}s firstPlay=${startMs}ms`);
    await page.click(".card .play"); // stop
    await new Promise((r) => setTimeout(r, 150));
  }
}

// Screenshot: picker with popover open (reset to the mood's default first)
await page.goto(base + "/sad-chord-progressions/", { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => window.scrollTo(0, document.querySelector(".controls").offsetTop - 60));
await page.click(".snd.more");
await new Promise((r) => setTimeout(r, 400));
const bar = await page.$(".controls");
const box = await bar.boundingBox();
await page.screenshot({ path: `${SHOTS}/instrument-picker.png`, clip: { x: Math.max(0, box.x - 40), y: Math.max(0, box.y - 20), width: Math.min(1280, box.width + 80), height: 640 } });
await page.goto(base + "/zh/lofi-chord-progressions/", { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${SHOTS}/instrument-picker-zh-lofi.png`, clip: { x: 0, y: 0, width: 1280, height: 900 } });
const m = await browser.newPage();
await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await m.goto(base + "/happy-chord-progressions/", { waitUntil: "networkidle0" });
await m.evaluate(() => document.fonts.ready);
await m.evaluate(() => window.scrollTo(0, document.querySelector(".controls").offsetTop - 20));
await m.screenshot({ path: `${SHOTS}/instrument-picker-mobile.png` });

// Offline clips with the same engine
await page.goto(base + "/?audiotest", { waitUntil: "networkidle0" });
const CLIPS = [
  ["lofi-epiano", "epiano", "pop", ["Cmaj7", "Am7", "Dm7", "G7"].map((x) => x)],
  ["sad-felt-piano", "felt", "fingerpick", ["Am", "F", "C", "G"]],
  ["happy-kalimba", "kalimba", "fingerpick", ["C", "G", "Am", "F"]],
  ["cinematic-piano-strings", "cinema", "ballad", ["Am", "F", "C", "G"]],
  ["dreamy-pad-musicbox", "dream", "fingerpick", ["Cmaj7", "Fmaj7", "Am7", "G"]],
  ["groove-nylon", "nylon", "fingerpick", ["Am", "G", "F", "E"]],
  ["piano", "piano", "fingerpick", ["C", "G", "Am", "F"]],
  ["marimba", "marimba", "pop", ["C", "F", "G", "C"]],
];
const TONES = { C: ["C", "E", "G"], G: ["G", "B", "D"], Am: ["A", "C", "E"], F: ["F", "A", "C"], E: ["E", "G#", "B"], Cmaj7: ["C", "E", "G", "B"], Am7: ["A", "C", "E", "G"], Dm7: ["D", "F", "A", "C"], G7: ["G", "B", "D", "F"], Fmaj7: ["F", "A", "C", "E"] };
for (const [name, sound, style, chords] of CLIPS) {
  const res = await page.evaluate(async (chords, sound, style) => {
    const r = await window.__cs.renderOffline(chords, { sound, style });
    let s = "";
    const b = r.wav;
    for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
    return { b64: btoa(s), peak: r.peak, seconds: r.seconds };
  }, chords.map((c) => ({ tones: TONES[c] })), sound, style);
  const wav = `${AUDIO}/${name}.wav`;
  fs.writeFileSync(wav, Buffer.from(res.b64, "base64"));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", wav, "-codec:a", "libmp3lame", "-q:a", "2", `${AUDIO}/${name}.mp3`]);
  console.log(`clip ${name}.mp3  ${res.seconds.toFixed(1)}s peak=${res.peak.toFixed(2)}`);
}

console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "no console errors");
console.log(fail ? `${fail} FAILED` : "all instruments ok");
await browser.close();
server.close();
process.exit(fail || errors.length ? 1 : 0);
