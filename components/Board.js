"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { KEYS, pretty } from "@/lib/chords";
import { T } from "@/lib/i18n";
import { MOOD_SOUNDS, SOUNDS, SOUND_IDS, defaultSoundFor, layersOf } from "@/lib/instruments";
import { loadSound, preloadSound, setPlaybackLoop, unlockOnGesture } from "@/lib/audio";

const Ctx = createContext({ keyName: "C", style: "fingerpick", lang: "en", sound: null, backing: null, loop: false });
export const useBoard = () => useContext(Ctx);

const STYLE_ICONS = { fingerpick: "🌊", pop: "🥁", ballad: "🌙" };

/** Whether a card plays bass + drums: the toggle, or on by default for guitar. */
export function backingForCard(backing, sound) {
  return backing ?? kindOf(sound) === "guitar";
}

/** The sound a card should use: the picked one, or its mood's best match. */
export function soundForCard(sound, moodId) {
  return sound || defaultSoundFor(moodId);
}

function kindOf(id) {
  return SOUNDS[layersOf(id)[0]].kind;
}

function SoundPicker({ lang, mood, sound, setSound }) {
  const t = T[lang];
  const [busy, setBusy] = useState(null);
  const best = mood ? (MOOD_SOUNDS[mood] || ["piano"])[0] : null;
  const choose = (id) => {
    setSound(id);
    setBusy(id);
    // this click is a user gesture: decode now so the next ▶ starts instantly
    loadSound(id)
      .catch(() => {})
      .finally(() => setBusy((b) => (b === id ? null : b)));
  };
  return (
    <div className="ctl seg picker" role="group" aria-label={t.sound}>
      {SOUND_IDS.map((id) => (
        <button
          key={id}
          type="button"
          className={`${sound === id ? "on" : ""} ${busy === id ? "busy" : ""}`}
          onClick={() => choose(id)}
          aria-pressed={sound === id}
        >
          <span className="snd-ico" aria-hidden="true">{SOUNDS[id].icon}</span> {lang === "zh" ? SOUNDS[id].zh : SOUNDS[id].en}
          {best === id && <span className="snd-star" aria-hidden="true">★</span>}
        </button>
      ))}
    </div>
  );
}

/** Shared key + sound controls for every card below it. mood: set on mood pages. */
export default function Board({ lang, mood = null, children }) {
  const [keyName, setKey] = useState("C");
  const [style, setStyle] = useState("fingerpick");
  // mood pages start on the mood's best instrument; home starts on "mood match"
  const [sound, setSound] = useState(mood ? defaultSoundFor(mood) : null);
  const [backing, setBacking] = useState(null); // null = auto: on for guitar, off for piano
  const [loop, setLoop] = useState(false);
  const [loopReady, setLoopReady] = useState(false);
  const t = T[lang];
  const kind = kindOf(sound || (mood ? defaultSoundFor(mood) : "piano"));
  const labels = t.stylesBy[kind] || t.styles;
  const backingOn = backing ?? kind === "guitar";

  useEffect(() => {
    try {
      if (localStorage.getItem("cs-loop") === "1") setLoop(true);
    } catch {
      /* private mode */
    }
    setLoopReady(true);
  }, []);

  useEffect(() => {
    if (!loopReady) return;
    setPlaybackLoop(loop);
    try {
      localStorage.setItem("cs-loop", loop ? "1" : "0");
    } catch {
      /* private mode */
    }
  }, [loop, loopReady]);

  useEffect(() => {
    const wanted = sound ? [sound] : mood ? [defaultSoundFor(mood)] : ["piano", "guitar"];
    const idle = window.requestIdleCallback || ((fn) => window.setTimeout(fn, 600));
    const handle = idle(() => wanted.forEach(preloadSound));
    const off = unlockOnGesture(wanted);
    return () => {
      off();
      if (window.cancelIdleCallback && typeof handle === "number") window.cancelIdleCallback(handle);
    };
  }, [sound, mood]);

  return (
    <Ctx.Provider value={{ keyName, style, lang, sound, backing, loop }}>
      <div className="controls" role="toolbar">
        <label className="ctl">
          <span className="ctl-label"><span className="ico" aria-hidden="true">🎼 </span>{t.key}</span>
          <select value={keyName} onChange={(e) => setKey(e.target.value)} aria-label={t.key}>
            {KEYS.map((k) => (
              <option key={k} value={k}>
                {pretty(k)}
              </option>
            ))}
          </select>
        </label>
        <SoundPicker lang={lang} mood={mood} sound={sound} setSound={setSound} />
        <div className="ctl seg" aria-label={t.style}>
          {Object.keys(STYLE_ICONS).map((id) => (
            <button key={id} type="button" className={style === id ? "on" : ""} onClick={() => setStyle(id)} aria-pressed={style === id}>
              <span className="ico" aria-hidden="true">{STYLE_ICONS[id]} </span>{labels[id]}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`ctl backing ${backingOn ? "on" : ""}`}
          onClick={() => setBacking(!backingOn)}
          aria-pressed={backingOn}
          title={t.backing}
        >
          <span aria-hidden="true">🥁</span> {t.backing}
        </button>
        <button
          type="button"
          className={`ctl loop ${loop ? "on" : ""}`}
          onClick={() => setLoop(!loop)}
          aria-pressed={loop}
          title={t.loop}
        >
          <span aria-hidden="true">🔁</span> {t.loop}
        </button>
      </div>
      {children}
    </Ctx.Provider>
  );
}
