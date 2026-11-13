"""RMS-gap analysis for renders from scripts/gap-check.mjs.
Flags any stretch > 80 ms (inside the progression, before the last chord) where the 10 ms RMS
falls below 35% of the surrounding 600 ms median, and reports dips at chord boundaries."""
import json, subprocess, sys
import numpy as np
SR = 44100
idx = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "/tmp/gap/index.json"))
summary = {}
for it in idx:
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", it["file"], "-ac", "1", "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
    hop = int(0.01 * SR)
    r = np.sqrt(np.convolve(x ** 2, np.ones(hop) / hop, "same")[::hop])
    starts = it["starts"]
    a, b = int(starts[0] * 100) + 5, int(starts[-1] * 100) + 30
    gaps, run = [], 0
    for i in range(a, min(b, len(r))):
        lo, hi = max(0, i - 30), min(len(r), i + 30)
        ref = np.median(r[lo:hi])
        if r[i] < 0.35 * ref:
            run += 1
        else:
            if run * 10 > 80: gaps.append((round((i - run) / 100, 2), run * 10))
            run = 0
    # boundary dip: min RMS in [b-150ms, b+60ms] relative to mean RMS of the 300 ms before
    bd = []
    for s in starts[1:]:
        i = int(s * 100)
        pre = r[i - 45:i - 15].mean()
        mn = r[i - 15:i + 6].min()
        bd.append(round(float(mn / (pre + 1e-9)), 2))
    S = np.abs(np.fft.rfft(x)); fr = np.fft.rfftfreq(len(x), 1 / SR)
    cen = float((S * fr).sum() / S.sum())
    hi4 = float((S[fr > 4000] ** 2).sum() / (S ** 2).sum())
    key = (it["sound"])
    summary.setdefault(key, []).append((cen, hi4))
    flag = "GAP" if gaps else "ok "
    print(f"{flag} {it['sound']:11s} {it['style']:10s} {it['name']:7s} boundary min/pre {bd} gaps {gaps}")
for k, v in summary.items():
    v = np.array(v)
    print(f"== {k:11s} centroid {v[:,0].mean():.0f} Hz  energy>4kHz {v[:,1].mean()*100:.2f}%")
