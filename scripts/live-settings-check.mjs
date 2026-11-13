import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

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
await new Promise((r) => server.listen(4184, r));
const base = "http://127.0.0.1:4184";
fs.mkdirSync(SHOTS, { recursive: true });

const fail = [];
const log = (ok, msg) => {
  console.log(`${ok ? "OK " : "FAIL"} ${msg}`);
  if (!ok) fail.push(msg);
};

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"],
});

async function open(url, viewport) {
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
  page.errors = errors;
  page.status = res?.status();
  return page;
}

function snapshot(page) {
  return page.evaluate(() => {
    const playing = [...document.querySelectorAll(".card")].map((el, i) => ({
      i,
      cls: el.className,
      idx: [...el.querySelectorAll(".chip")].findIndex((c) => c.classList.contains("now")),
    }));
    const active = playing.filter((c) => /\bplaying\b/.test(c.cls) || /\bloading\b/.test(c.cls));
    const sched = window.__csLastSchedule;
    const info = window.__cs?.getPlaybackInfo?.() || null;
    return {
      playingCount: document.querySelectorAll(".card.playing").length,
      loadingCount: document.querySelectorAll(".card.loading").length,
      active,
      logo: document.querySelector(".logo")?.textContent.replace(/\s+/g, "") || "",
      hasFullLegend: !!document.querySelector(".legend:not(.compact)"),
      hasCompactLegend: !!document.querySelector(".legend.compact"),
      title: document.title,
      base: sched?.base ?? null,
      createdAt: sched?.createdAt ?? null,
      cycles: sched?.cycles || [],
      noteCount: sched?.notes?.length || 0,
      looping: info?.looping ?? null,
      t: info?.t ?? null,
    };
  });
}

async function waitPlaying(page, timeout = 15000) {
  await page.waitForFunction(() => document.querySelectorAll(".card.playing").length === 1, { timeout });
}

async function playFirst(page) {
  const btn = await page.$(".card .play");
  await btn.click();
  await waitPlaying(page);
}

async function waitRestart(page, prevBase, timeout = 20000) {
  await page.waitForFunction(
    (prev) => {
      const playing = document.querySelectorAll(".card.playing").length;
      const loading = document.querySelectorAll(".card.loading").length;
      const sched = window.__csLastSchedule;
      const base = sched?.base;
      // after a restart, a new schedule is created and eventually one card is playing
      return playing === 1 && loading === 0 && base != null && (prev == null || base > prev + 0.01);
    },
    { timeout },
    prevBase
  );
}

// Homepage: no full legend, brand in logo + title, then screenshot
{
  const page = await open(base + "/");
  const s = await snapshot(page);
  log(page.status === 200 && page.errors.length === 0, `en home status=${page.status} errors=${page.errors.length}${page.errors.length ? " " + page.errors.join(" | ") : ""}`);
  log(!s.hasFullLegend && !s.hasCompactLegend, `en home has no legend (full=${s.hasFullLegend} compact=${s.hasCompactLegend})`);
  log(s.logo.includes("ChordMoods") && !s.logo.includes("Steps"), `en home logo="${s.logo}"`);
  log(s.title.includes("ChordMoods") && !s.title.includes("ChordSteps"), `en home title="${s.title}"`);
  await page.screenshot({ path: path.join(SHOTS, "home-desktop.png"), fullPage: false });
  console.log("SHOT home-desktop.png");
  await page.close();
}

{
  const page = await open(base + "/zh/");
  const s = await snapshot(page);
  log(page.status === 200 && page.errors.length === 0, `zh home status=${page.status} errors=${page.errors.length}${page.errors.length ? " " + page.errors.join(" | ") : ""}`);
  log(!s.hasFullLegend, `zh home has no full legend`);
  log(s.logo.includes("ChordMoods") && s.title.includes("ChordMoods"), `zh home logo="${s.logo}" title="${s.title}"`);
  await page.close();
}

{
  const page = await open(base + "/sad-chord-progressions/");
  const s = await snapshot(page);
  log(s.hasCompactLegend && !s.hasFullLegend, `sad page keeps compact legend (compact=${s.hasCompactLegend} full=${s.hasFullLegend})`);
  log(s.title.includes("ChordMoods"), `sad title="${s.title}"`);
  await page.close();
}

// Mid-play setting changes on happy (default guitar) so piano switch loads samples
{
  const page = await open(base + "/happy-chord-progressions/?audiotest");
  log(page.status === 200, `happy status=${page.status}`);

  await playFirst(page);
  let s = await snapshot(page);
  log(s.playingCount === 1 && s.active.length === 1, `initial play playing=${s.playingCount} active=${JSON.stringify(s.active)} t=${s.t}`);
  const firstBase = s.base;

  // wait until we're a bit into the progression so a restart is obvious
  await page.waitForFunction(() => {
    const info = window.__cs?.getPlaybackInfo?.();
    return info && info.t > 0.6;
  }, { timeout: 8000 }).catch(() => {});

  // 1) switch instrument to piano
  await page.evaluate(() => {
    const btns = [...document.querySelectorAll(".picker button")];
    const piano = btns.find((b) => /Piano|钢琴/.test(b.textContent));
    if (!piano) throw new Error("piano button missing");
    piano.click();
  });
  await waitRestart(page, firstBase);
  s = await snapshot(page);
  log(
    s.playingCount === 1 && s.loadingCount === 0 && s.base > firstBase + 0.01 && s.active[0]?.i === 0,
    `instrument->piano playing=${s.playingCount} loading=${s.loadingCount} base ${firstBase} -> ${s.base} active=${JSON.stringify(s.active)} errors=${page.errors.length}`
  );
  const afterPiano = s.base;

  await page.waitForFunction(() => window.__cs?.getPlaybackInfo?.()?.t > 0.5, { timeout: 8000 }).catch(() => {});

  // 2) rhythm pattern: click Strum (pop)
  const styleBtns = await page.$$(".ctl.seg:not(.picker) button");
  // there may be 3 style buttons
  log(styleBtns.length >= 3, `style buttons=${styleBtns.length}`);
  await styleBtns[1].click();
  await waitRestart(page, afterPiano);
  s = await snapshot(page);
  log(
    s.playingCount === 1 && s.base > afterPiano + 0.01,
    `style->strum playing=${s.playingCount} base ${afterPiano} -> ${s.base} active=${JSON.stringify(s.active)} errors=${page.errors.length}`
  );
  const afterStyle = s.base;

  await page.waitForFunction(() => window.__cs?.getPlaybackInfo?.()?.t > 0.5, { timeout: 8000 }).catch(() => {});

  // 3) Bass & drums toggle
  await page.click(".ctl.backing");
  await waitRestart(page, afterStyle);
  s = await snapshot(page);
  log(
    s.playingCount === 1 && s.base > afterStyle + 0.01,
    `backing toggle playing=${s.playingCount} base ${afterStyle} -> ${s.base} notes=${s.noteCount} errors=${page.errors.length}`
  );
  const afterBacking = s.base;

  await page.waitForFunction(() => window.__cs?.getPlaybackInfo?.()?.t > 0.5, { timeout: 8000 }).catch(() => {});

  // 4) Loop on
  await page.click(".ctl.loop");
  await waitRestart(page, afterBacking);
  s = await snapshot(page);
  log(
    s.playingCount === 1 && s.base > afterBacking + 0.01 && s.looping === true,
    `loop on playing=${s.playingCount} looping=${s.looping} base ${afterBacking} -> ${s.base} errors=${page.errors.length}`
  );
  const afterLoopOn = s.base;

  await page.waitForFunction(() => window.__cs?.getPlaybackInfo?.()?.t > 0.5, { timeout: 8000 }).catch(() => {});

  // 5) Loop off — also restarts
  await page.click(".ctl.loop");
  await waitRestart(page, afterLoopOn);
  s = await snapshot(page);
  log(
    s.playingCount === 1 && s.base > afterLoopOn + 0.01 && s.looping === false,
    `loop off playing=${s.playingCount} looping=${s.looping} base ${afterLoopOn} -> ${s.base} errors=${page.errors.length}`
  );

  log(page.errors.length === 0, `happy mid-play no console errors${page.errors.length ? " " + page.errors.join(" | ") : ""}`);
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
