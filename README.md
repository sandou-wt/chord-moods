# chord-moods (ChordSteps)

Chord progressions by mood, playable in the browser. Next.js static export, deployed on Vercel.

- `npm run build` → `out/`
- `node scripts/render-check.mjs` → plays every instrument × pattern in headless Chrome, checks the
  audio schedule (no late notes), console errors, renders demo clips to /workspace/site2-audio and
  screenshots to /workspace/site2-shots
- `node scripts/loudness.mjs` → LUFS per instrument (used to balance `gain` in lib/instruments.js)
- `python3 scripts/build-samples.py [set...]` → rebuild public/samples/* from the open sources

## Audio
- lib/instruments.js: instruments, per-mood defaults (`MOOD_SOUNDS`)
- lib/patterns.js: note patterns per instrument kind (keys / mallet / pad / guitar)
- lib/audio.js: Web Audio engine. Samples prefetched when idle, decoded once on first tap, every note
  scheduled up front on the AudioContext clock; convolution reverb + per-instrument send.

## Sample credits
See public/samples/CREDITS.md. Salamander Grand Piano (Alexander Holm, CC BY 3.0), Wurlitzer EP200
(Greg Sullivan, CC BY 3.0), Fluid R3 GM (Frank Wen, MIT), VSCO 2 CE + VCSL (Versilian Studios, CC0).
