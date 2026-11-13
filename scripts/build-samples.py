#!/usr/bin/env python3
"""Download open-licensed multisamples, trim/normalize them and write small mono mp3s to
public/samples/<instrument>/<midi>.mp3 plus lib/sampleManifest.js.
Sources and licenses: see public/samples/CREDITS.md. Raw downloads are cached in
/workspace/site2-raw (not committed)."""
import json, os, re, subprocess, sys, urllib.parse, urllib.request
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.environ.get("RAW", "/workspace/site2-raw")
SR = 44100
NAMES = {"c": 0, "d": 2, "e": 4, "f": 5, "g": 7, "a": 9, "b": 11}

def midi_of(name):
    m = re.match(r"^([A-Ga-g])(#|b|s)?(-?\d)$", name)
    pc = NAMES[m.group(1).lower()] + {"#": 1, "s": 1, "b": -1, None: 0}[m.group(2)]
    return pc + 12 * (int(m.group(3)) + 1)

SAL = "https://tonejs.github.io/audio/salamander/"
GL = "https://gleitz.github.io/midi-js-soundfonts/FluidR3_GM/"
VS = "https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/"
VC = "https://smpldsnds.github.io/sgossner-vcsl/"
DGM = "https://raw.githubusercontent.com/sfzinstruments/Discord-SFZ-GM-Bank/05d5ed8befa042fd9d99a6d159dfc3673d3f8edc/Discord%20GM/Melodic/"
EP = "https://smpldsnds.github.io/sfzinstruments-greg-sullivan-e-pianos/"

def q(path):
    return urllib.parse.quote(path)

# instrument -> (length seconds, fade seconds, [(note name, url)], loop?)
SETS = {
  "piano": (5.0, 1.5, [(n, SAL + n + ".mp3") for n in
      ["C2","Ds2","Fs2","A2","C3","Ds3","Fs3","A3","C4","Ds4","Fs4","A4","C5","Ds5","Fs5","A5","C6"]]),
  # Martin HD28 steel-string acoustic by Jeff Learman (CC0), Discord SFZ GM Bank, pinned commit.
  # Samples carry a sustain loop (smpl chunk); short high notes are extended along it.
  "steel": (3.6, 1.0, [(n, DGM + q("026-Acoustic Guitar (steel)/MartinGM2_" + f + "_1.wav")) for n, f in
      [("E2","040__E2"),("G2","043__G2"),("Bb2","046_Bb2"),("Db3","049_Db3"),("E3","052__E3"),("G3","055__G3"),("Bb3","058_Bb3"),
       ("Db4","061_Db4"),("E4","064__E4"),("Ab4","068_Ab4"),("B4","071__B4"),("D5","074__D5"),("F5","077__F5"),("Ab5","080_Ab5"),("B5","083__B5")]]),
}

OCT = {}

def fetch(url):
    fn = os.path.join(RAW, re.sub(r"[^A-Za-z0-9._-]", "_", url.split("://", 1)[1]))
    if not os.path.exists(fn):
        req = urllib.request.Request(url, headers={"User-Agent": "chordsteps-sample-builder"})
        with urllib.request.urlopen(req, timeout=60) as r, open(fn, "wb") as f:
            f.write(r.read())
    return fn

def smpl_loop(fn):
    """(start, end) sample frames of the first loop in a WAV smpl chunk, or None."""
    if not fn.lower().endswith(".wav"): return None
    import struct
    data = open(fn, "rb").read()
    i = data.find(b"smpl")
    if i < 0: return None
    n = struct.unpack("<I", data[i + 36:i + 40])[0]
    if n < 1: return None
    start, end = struct.unpack("<II", data[i + 52:i + 60])
    rate = struct.unpack("<I", data[data.find(b"fmt ") + 12:data.find(b"fmt ") + 16])[0]
    return start / rate, end / rate

def extend_loop(x, loop, length):
    """Continue a looped sample to `length` seconds with a gentle decay."""
    a, b = int(loop[0] * SR), int(loop[1] * SR)
    n = int(length * SR) + SR
    if b - a < 200 or len(x) >= n: return x
    out = list(x[:b]); seg = x[a:b]
    while sum(len(c) if not isinstance(c, float) else 1 for c in [out]) and len(out) < n:
        out.extend(seg)
    y = np.array(out[:n], dtype=np.float32)
    t = np.arange(len(y) - b) / SR
    y[b:] *= np.exp(-t / 1.4)
    return y

def decode(fn):
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", fn, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         check=True, capture_output=True).stdout
    return np.frombuffer(out, dtype=np.float32).copy()

def detect_pitch(x):
    """Rough f0 via normalized autocorrelation on a steady chunk -> fractional midi."""
    a = int(0.08 * SR); seg = x[a:a + int(0.25 * SR)]
    if len(seg) < 2048: seg = x[:int(0.3 * SR)]
    seg = seg - seg.mean()
    n = len(seg)
    f = np.fft.rfft(seg, 2 * n)
    ac = np.fft.irfft(f * np.conj(f))[:n]
    ac /= ac[0] + 1e-12
    lo, hi = int(SR / 4500), int(SR / 50)
    # first peak above 0.8 of max in range (avoids octave-low errors)
    rng = ac[lo:hi]
    mx = rng.max()
    idx = None
    for i in range(1, len(rng) - 1):
        if rng[i] > 0.85 * mx and rng[i] >= rng[i - 1] and rng[i] >= rng[i + 1]:
            idx = i; break
    if idx is None: idx = int(np.argmax(rng))
    # parabolic interpolation
    y0, y1, y2 = rng[idx - 1], rng[idx], rng[idx + 1]
    d = 0.5 * (y0 - y2) / (y0 - 2 * y1 + y2 + 1e-12)
    lag = lo + idx + d
    return 69 + 12 * np.log2(SR / lag / 440)

def process(x, length, fade, loop):
    peak = np.abs(x).max() + 1e-9
    on = int(np.argmax(np.abs(x) > peak * 0.02))
    x = x[max(0, on - int(0.002 * SR)):]
    n = int(length * SR)
    x = x[:n].copy()
    if len(x) < n: x = np.concatenate([x, np.zeros(n - len(x), np.float32)])
    meta = {}
    if loop:
        # bake a crossfaded loop: play [0, L1), jump back to L0.
        L0, L1, xf = int(1.0 * SR), int(2.7 * SR), int(0.35 * SR)
        t = np.linspace(0, 1, xf, dtype=np.float32)
        tail = x[L1 - xf:L1].copy()
        head = x[L0 - xf:L0].copy()
        x[L1 - xf:L1] = tail * np.sqrt(1 - t) + head * np.sqrt(t)
        x = x[:L1]
        meta = {"loop": [round(L0 / SR, 4), round(L1 / SR, 4)]}
    else:
        f = int(fade * SR)
        x[-f:] *= np.linspace(1, 0, f, dtype=np.float32) ** 2
    x[:16] *= np.linspace(0, 1, 16, dtype=np.float32)
    # loudness: RMS of the first 0.6 s
    rms = np.sqrt(np.mean(x[:int(0.6 * SR)] ** 2)) + 1e-9
    return x, rms, meta

def encode(x, path):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-codec:a", "libmp3lame", "-q:a", "4", path], input=x.astype(np.float32).tobytes(), check=True)

def main():
    os.makedirs(RAW, exist_ok=True)
    only = sys.argv[1:]
    manifest_path = os.path.join(ROOT, "lib", "sampleManifest.json")
    manifest = json.load(open(manifest_path)) if os.path.exists(manifest_path) else {}
    for inst, spec in SETS.items():
        if only and inst not in only: continue
        length, fade, items = spec[0], spec[1], spec[2]
        loop = len(spec) > 3
        outdir = os.path.join(ROOT, "public", "samples", inst)
        os.makedirs(outdir, exist_ok=True)
        for f in os.listdir(outdir):
            if f.endswith(".mp3"): os.remove(os.path.join(outdir, f))
        done = []
        for name, url in items:
            fn = fetch(url)
            x = decode(fn)
            lp = smpl_loop(fn)
            if lp: x = extend_loop(x, lp, length)
            midi = midi_of(name) + OCT.get(inst, 0)
            got = detect_pitch(x)
            diff = float(got - midi)
            y, rms, meta = process(x, length, fade, loop)
            # fine-tune (kalimbas are not tuned to equal temperament); ignore octave errors
            if inst in ("kalimba", "steel") and 0.06 <= abs(diff) <= 0.6:
                meta = {**meta, "tune": round(-diff, 3)}
            done.append([midi, y, rms, meta, round(float(got), 2)])
        target = np.median([d[2] for d in done])
        # even out notes within the set, then scale the whole set so its loudest note peaks at 0.9
        gains = [float(np.clip(target / d[2], 0.5, 2.0)) for d in done]
        set_peak = max(float(np.abs(d[1]).max()) * g for d, g in zip(done, gains))
        for d, g in zip(done, gains):
            d[1] = d[1] * (g * 0.9 / set_peak)
        notes, metas = [], {}
        for midi, y, rms, meta, got in sorted(done, key=lambda d: d[0]):
            encode(y, os.path.join(outdir, f"{midi}.mp3"))
            notes.append(int(midi))
            if meta: metas[int(midi)] = meta
            print(f"{inst:8s} {midi:3d} detected {got:6.2f} {meta}")
        size = sum(os.path.getsize(os.path.join(outdir, f)) for f in os.listdir(outdir) if f.endswith(".mp3"))
        print(f"== {inst}: {len(notes)} samples, {size/1024:.0f} KB")
        entry = {"notes": notes}
        if loop: entry["loop"] = metas[notes[0]]["loop"]
        tune = {m: v["tune"] for m, v in metas.items() if "tune" in v}
        if tune: entry["tune"] = tune
        manifest[inst] = entry
    json.dump(manifest, open(manifest_path, "w"), indent=1)
    with open(os.path.join(ROOT, "lib", "sampleManifest.js"), "w") as f:
        f.write("// Generated by scripts/build-samples.py. Sample notes per set (MIDI), loop points, fine tuning.\n")
        f.write("const MANIFEST = " + json.dumps(manifest) + ";\nexport default MANIFEST;\n")

main()
