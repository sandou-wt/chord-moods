import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import puppeteer from "puppeteer-core";
import DATA from "../lib/catalog-data.js";

const ROOT = "/tmp/og-render";
const OUT = path.resolve("public/og");
fs.mkdirSync(ROOT, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const MASCOT = (fill) => `
  <svg width="280" height="308" viewBox="0 0 120 132" aria-hidden="true">
    <path d="M60 16 q6 -12 18 -10 q-4 12 -18 10z" fill="#9BE08A" stroke="#3b2f4f" stroke-width="2.5" stroke-linejoin="round" />
    <path d="M60 18 v-6" stroke="#3b2f4f" stroke-width="2.5" stroke-linecap="round" />
    <path d="M60 18 C96 18 113 31 110 54 C106 84 80 116 60 127 C40 116 14 84 10 54 C7 31 24 18 60 18Z" fill="${fill}" stroke="#3b2f4f" stroke-width="3"/>
    <path d="M26 44 C30 32 44 27 54 27" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7" />
    <ellipse cx="45" cy="60" rx="5.5" ry="7" fill="#3b2f4f" />
    <ellipse cx="75" cy="60" rx="5.5" ry="7" fill="#3b2f4f" />
    <circle cx="47" cy="57" r="2" fill="#fff" />
    <circle cx="77" cy="57" r="2" fill="#fff" />
    <ellipse cx="35" cy="73" rx="7" ry="4" fill="#FF8FB1" opacity=".7" />
    <ellipse cx="85" cy="73" rx="7" ry="4" fill="#FF8FB1" opacity=".7" />
    <path d="M52 73 Q60 82 68 73" stroke="#3b2f4f" stroke-width="3" fill="#FF7A9C" stroke-linecap="round" />
  </svg>`;

const SPARK = (c, x, y, s) => `<svg class="spark" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px" viewBox="0 0 24 24"><path d="M12 2 C13 9 15 11 22 12 C15 13 13 15 12 22 C11 15 9 13 2 12 C9 11 11 9 12 2Z" fill="${c}" stroke="#3b2f4f" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

function html({ title, sub, fill, color, emoji }) {
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Nunito:wght@700;800&display=swap" rel="stylesheet">
<style>
  html,body{margin:0;padding:0;background:#FFF6EC;}
  .og{width:1200px;height:630px;position:relative;overflow:hidden;
    background:
      radial-gradient(circle at 18% 20%, ${color || "#FFD6E5"}aa 0 160px, transparent 161px),
      radial-gradient(circle at 88% 78%, ${color || "#D9CCFF"}88 0 180px, transparent 181px),
      #FFF6EC;
    font-family: Nunito, sans-serif; color:#3b2f4f;
  }
  .og::before{content:"";position:absolute;inset:18px;border:4px dashed #3b2f4f33;border-radius:36px;pointer-events:none;}
  .row{display:flex;align-items:center;gap:48px;height:630px;padding:0 80px;box-sizing:border-box;}
  .art{flex:none;filter:drop-shadow(8px 10px 0 rgba(59,47,79,.12));}
  .copy{flex:1;min-width:0;}
  .brand{font-family:Fredoka,sans-serif;font-size:42px;font-weight:700;margin:0 0 10px;letter-spacing:-.5px;}
  .brand b{color:#e0668f;}
  h1{font-family:Fredoka,sans-serif;font-weight:700;font-size:64px;line-height:1.05;margin:0 0 16px;letter-spacing:-1px;}
  .sub{font-size:26px;font-weight:800;color:#7a6b88;max-width:22ch;line-height:1.35;}
  .spark{position:absolute;}
  .emoji{font-size:48px;display:block;margin-bottom:6px;}
</style></head><body>
<div class="og">
  ${SPARK("#FFD166", 1040, 70, 46)}
  ${SPARK("#F9A8C9", 80, 500, 34)}
  ${SPARK("#B38CF2", 1080, 500, 28)}
  <div class="row">
    <div class="art">${MASCOT(fill || "#FFC2D4")}</div>
    <div class="copy">
      <p class="brand">Chord<b>Moods</b></p>
      ${emoji ? `<span class="emoji">${emoji}</span>` : ""}
      <h1>${title}</h1>
      <p class="sub">${sub}</p>
    </div>
  </div>
</div>
</body></html>`;
}

const jobs = [
  { id: "default", title: "Chord progressions<br>by mood", sub: "Tap ▶ to hear them on real piano or guitar.", fill: "#FFC2D4", color: "#FFD6E5" },
];
for (const p of [...DATA.moods, ...DATA.styles]) {
  jobs.push({
    id: p.kind === "style" ? p.stem : p.id,
    title: p.en.h1.replace(/ Chord Progressions/, "<br>chord progressions"),
    sub: p.en.tagline,
    fill: p.id === "sad" ? "#BFDDFF" : "#FFC2D4",
    color: p.color,
    emoji: p.emoji,
  });
}

for (const j of jobs) {
  fs.writeFileSync(path.join(ROOT, `${j.id}.html`), html(j));
}

const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split("?")[0].replace(/^\//, "")) || "default.html");
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end("404"); }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4183, r));

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--font-render-hinting=none", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 2 });
for (const j of jobs) {
  await page.goto(`http://localhost:4183/${j.id}.html`, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, `${j.id}.png`), type: "png" });
  console.log("wrote", j.id, fs.statSync(path.join(OUT, `${j.id}.png`)).size);
}
await browser.close();
server.close();
console.log("og count", jobs.length);
