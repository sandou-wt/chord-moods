// Render every sound offline and print integrated loudness (LUFS) for gain balancing.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import puppeteer from "puppeteer-core";
const ROOT = path.resolve("out");
const server = http.createServer((req, res) => {
  let f = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": f.endsWith(".js") ? "text/javascript" : f.endsWith(".html") ? "text/html" : "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4182, r));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.goto("http://localhost:4182/?audiotest", { waitUntil: "networkidle0" });
const { SOUND_IDS } = await import(path.resolve("lib/instruments.js"));
const chords = [["A", "C", "E"], ["F", "A", "C"], ["C", "E", "G"], ["G", "B", "D"]].map((tones) => ({ tones }));
const out = {};
for (const id of SOUND_IDS) {
  const r = await page.evaluate(async (chords, sound) => {
    const r = await window.__cs.renderOffline(chords, { sound, style: "fingerpick" });
    let s = "";
    for (let i = 0; i < r.wav.length; i += 0x8000) s += String.fromCharCode.apply(null, r.wav.subarray(i, i + 0x8000));
    return { b64: btoa(s), peak: r.peak };
  }, chords, id);
  const f = `/tmp/loud-${id}.wav`;
  fs.writeFileSync(f, Buffer.from(r.b64, "base64"));
  let txt = "";
  try { execFileSync("ffmpeg", ["-hide_banner", "-i", f, "-af", "ebur128", "-f", "null", "-"], { stdio: ["ignore", "ignore", "pipe"] }); } catch (e) { txt = String(e.stderr); }
  const log = execFileSync("bash", ["-c", `ffmpeg -hide_banner -i ${f} -af ebur128 -f null - 2>&1 | grep -A1 'Integrated' | grep ' I:'`]).toString();
  const L = parseFloat(log.split("I:")[1]);
  out[id] = { L, peak: +r.peak.toFixed(2) };
  console.log(id.padEnd(8), L, "LUFS peak", r.peak.toFixed(2));
}
fs.writeFileSync("/tmp/loudness.json", JSON.stringify(out));
await browser.close();
server.close();
