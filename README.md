# chord-moods (ChordSteps)

Chord progressions by mood, playable in the browser. Next.js static export, deployed on Vercel.

- `npm run build` → `out/`
- `node scripts/render-check.mjs` → plays every instrument × pattern in headless Chrome, checks the
  audio schedule (no late notes), console errors, renders demo clips to /workspace/site2-audio and
  screenshots to /workspace/site2-shots
- `node scripts/loudness.mjs` → LUFS per instrument (used to balance `gain` in lib/instruments.js)
- `python3 scripts/build-samples.py [set...]` → rebuild public/samples/* from the open sources

## Audio
- lib/instruments.js: the two instruments (guitar, piano) and per-mood defaults (`MOOD_SOUNDS`)
- lib/patterns.js: note patterns per instrument kind (keys / guitar)
- lib/audio.js: Web Audio engine. Samples prefetched when idle, decoded once on first tap, every note
  scheduled up front on the AudioContext clock; convolution reverb + per-instrument send.

## Sample credits
See public/samples/CREDITS.md. Salamander Grand Piano (Alexander Holm, CC BY 3.0) and a clean Gretsch
hollow-body electric guitar (Karoryfer Samples "Black and Green Guitars", CC0). Backing bass + drums are
synthesized in the browser. `node scripts/gap-check.mjs guitar` + `python3 scripts/gap_analyze.py`
check renders for dropouts at chord changes.
