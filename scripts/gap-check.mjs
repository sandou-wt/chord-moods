// Render progressions offline with the site engine for each sound x style, write WAVs to /tmp/gap/
// Usage: node scripts/gap-check.mjs sound1,sound2 [outdir]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { parseChord } from "../lib/chords.js";
const ROOT = path.resolve("out");
const sounds = (process.argv[2] || "guitar").split(",");
const OUT = process.argv[3] || "/tmp/gap";
const BACK = process.argv[4] === "backing";
fs.mkdirSync(OUT, { recursive: true });
const server = http.createServer((req, res) => {
  let f = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": f.endsWith(".js") ? "text/javascript" : f.endsWith(".html") ? "text/html" : "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4185, r));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.goto("http://localhost:4185/?audiotest", { waitUntil: "networkidle0" });
const PROGS = { lofi1: "Cmaj7 Am7 Dm7 G7", happy1: "Am F C G", sad1: "C Am Dm Em", groove: "Am G F E", slash: "C G/B Am7 Fmaj7" };
const index = [];
for (const sound of sounds)
  for (const style of ["fingerpick", "pop", "ballad"])
    for (const [name, prog] of Object.entries(PROGS)) {
      const chords = prog.split(" ").map((c) => { const p = parseChord(c); return { tones: p.tones, bass: p.bass }; });
      const r = await page.evaluate(async (chords, sound, style, BACK) => {
        const r = await window.__cs.renderOffline(chords, { sound, style, seed: 11, backing: BACK });
        let s = "";
        for (let i = 0; i < r.wav.length; i += 0x8000) s += String.fromCharCode.apply(null, r.wav.subarray(i, i + 0x8000));
        return { b64: btoa(s), starts: r.chordStarts };
      }, chords, sound, style, BACK);
      const f = `${OUT}/${sound}-${style}-${name}.wav`;
      fs.writeFileSync(f, Buffer.from(r.b64, "base64"));
      index.push({ file: f, sound, style, name, starts: r.starts });
    }
fs.writeFileSync(`${OUT}/index.json`, JSON.stringify(index));
await browser.close();
server.close();
