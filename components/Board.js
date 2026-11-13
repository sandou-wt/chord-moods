"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { KEYS, pretty } from "@/lib/chords";
import { T } from "@/lib/i18n";
import { MOOD_SOUNDS, SOUNDS, SOUND_IDS, defaultSoundFor, layersOf } from "@/lib/instruments";
import { loadSound, preloadSound, unlockOnGesture } from "@/lib/audio";

const Ctx = createContext({ keyName: "C", style: "fingerpick", lang: "en", sound: null });
export const useBoard = () => useContext(Ctx);

const STYLE_ICONS = { fingerpick: "🌊", pop: "🥁", ballad: "🌙" };
const HOME_PICKS = ["piano", "epiano", "nylon", "strings"];

/** The sound a card should use: the picked one, or its mood's best match. */
export function soundForCard(sound, moodId) {
  return sound || defaultSoundFor(moodId);
}

function kindOf(id) {
  return SOUNDS[layersOf(id)[0]].kind;
}

function SoundPicker({ lang, mood, sound, setSound }) {
  const t = T[lang];
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(null);
  const ref = useRef(null);
  const picks = mood ? MOOD_SOUNDS[mood] : HOME_PICKS;
  const label = (id) => (lang === "zh" ? SOUNDS[id].zh : SOUNDS[id].en);
  const current = sound || null;

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [open]);

  const choose = (id) => {
    setSound(id);
    setOpen(false);
    if (!id) return;
    setBusy(id);
    // this click is a user gesture: decode now so the next ▶ starts instantly
    loadSound(id)
      .catch(() => {})
      .finally(() => setBusy((b) => (b === id ? null : b)));
  };

  const btn = (id, extra = "") => (
    <button
      key={id || "auto"}
      type="button"
      className={`snd ${current === id ? "on" : ""} ${busy === id ? "busy" : ""} ${extra}`}
      onClick={() => choose(id)}
      aria-pressed={current === id}
      title={id ? label(id) : t.autoHint}
      aria-label={id ? label(id) : t.auto}
    >
      <span className="snd-ico" aria-hidden="true">{id ? SOUNDS[id].icon : "✨"}</span>
      {mood && id === picks[0] && <span className="snd-star" aria-hidden="true">★</span>}
    </button>
  );

  const shown = mood ? picks : [null, ...picks];
  const extraOn = current && !shown.includes(current);
  return (
    <div className="ctl picker" ref={ref}>
      <span className="ctl-label">{t.sound}</span>
      <div className="snd-row">
        {shown.map((id) => btn(id))}
        {extraOn && btn(current)}
        <button
          type="button"
          className={`snd more ${open ? "on" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={t.more}
          title={t.more}
        >
          <span className="snd-ico" aria-hidden="true">＋</span>
        </button>
      </div>
      <span className="snd-name">{current ? label(current) : t.auto}</span>
      {open && (
        <div className="snd-pop" role="menu">
          <div className="snd-pop-title">🎶 {t.more}</div>
          <div className="snd-grid">
            {!mood && (
              <button type="button" role="menuitem" className={`snd-tile ${!current ? "on" : ""}`} onClick={() => choose(null)}>
                <span className="snd-ico" aria-hidden="true">✨</span>
                <span>{t.auto}</span>
              </button>
            )}
            {SOUND_IDS.map((id) => (
              <button
                key={id}
                type="button"
                role="menuitem"
                className={`snd-tile ${current === id ? "on" : ""} ${picks.includes(id) ? "rec" : ""}`}
                onClick={() => choose(id)}
              >
                <span className="snd-ico" aria-hidden="true">{SOUNDS[id].icon}</span>
                <span>{label(id)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Shared key + sound controls for every card below it. mood: set on mood pages. */
export default function Board({ lang, mood = null, children }) {
  const [keyName, setKey] = useState("C");
  const [style, setStyle] = useState("fingerpick");
  // mood pages start on the mood's best instrument; home starts on "mood match"
  const [sound, setSound] = useState(mood ? defaultSoundFor(mood) : null);
  const t = T[lang];
  const kind = kindOf(sound || (mood ? defaultSoundFor(mood) : "piano"));
  const labels = t.stylesBy[kind] || t.styles;

  useEffect(() => {
    const wanted = sound ? [sound] : mood ? [defaultSoundFor(mood)] : ["piano", "epiano"];
    const idle = window.requestIdleCallback || ((fn) => window.setTimeout(fn, 600));
    const handle = idle(() => wanted.forEach(preloadSound));
    const off = unlockOnGesture(wanted);
    return () => {
      off();
      if (window.cancelIdleCallback && typeof handle === "number") window.cancelIdleCallback(handle);
    };
  }, [sound, mood]);

  return (
    <Ctx.Provider value={{ keyName, style, lang, sound }}>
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
      </div>
      {children}
    </Ctx.Provider>
  );
}
