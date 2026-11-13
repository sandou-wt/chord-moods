"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { chordFeel, feelLabel, numeral, parseChord, pretty, transposeChord } from "@/lib/chords";
import DegreeFace from "./DegreeFace";
import { T } from "@/lib/i18n";
import { progressionPath } from "@/lib/site";
import { playChordTones, playProgression, stopPlayback } from "@/lib/audio";
import { backingForCard, soundForCard, useBoard } from "./Board";
import Fretboard from "./Fretboard";

const SPARKS = [0, 1, 2, 3, 4, 5, 6, 7];

export default function ProgressionCard({ p, mood, defaultOpen = null, linked = true }) {
  const { keyName, style, lang, sound: picked, backing: backingPick, loop } = useBoard();
  const sound = soundForCard(picked, mood.id);
  const backing = backingForCard(backingPick, sound);
  const t = T[lang];
  const [state, setState] = useState("idle"); // idle | loading | playing
  const [idx, setIdx] = useState(-1);
  const [open, setOpen] = useState(defaultOpen);
  const [burst, setBurst] = useState(0);
  const mine = useRef(false);
  const restarting = useRef(false);
  const mounted = useRef(false);

  const chords = useMemo(
    () =>
      p.chords.map((c) => {
        const name = transposeChord(c, keyName);
        return { src: c, name, feel: chordFeel(c), num: numeral(c) };
      }),
    [p.chords, keyName]
  );

  const toObj = (name) => {
    const c = parseChord(name);
    return { tones: c.tones, bass: c.bass };
  };

  const beginPlay = () => {
    // playProgression() always stopAll()s first, which emits cs-audio-stop.
    // Hold ownership through that so a mid-play settings restart still sees this card as active.
    restarting.current = true;
    mine.current = true;
    setState("loading");
    setIdx(-1);
    setBurst((b) => b + 1);
    playProgression(
      chords.map((c) => toObj(c.name)),
      {
        style,
        sound,
        backing,
        loop,
        onStart: () => setState("playing"),
        onIndex: (i) => {
          setState("playing");
          setIdx(i);
        },
        onEnd: () => {
          mine.current = false;
          setState("idle");
          setIdx(-1);
        },
      }
    ).catch(() => {
      mine.current = false;
      setState("idle");
    });
    restarting.current = false;
  };

  useEffect(() => {
    const onStop = () => {
      if (restarting.current) return;
      if (!mine.current) return;
      mine.current = false;
      setState("idle");
      setIdx(-1);
    };
    window.addEventListener("cs-audio-stop", onStop);
    return () => window.removeEventListener("cs-audio-stop", onStop);
  }, []);

  // Mid-play changes to instrument, rhythm, backing, or loop: stop cleanly and
  // restart this same progression from the top with the new settings.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (!mine.current) return;
    beginPlay();
  }, [style, sound, backing, loop]); // eslint-disable-line react-hooks/exhaustive-deps -- beginPlay reads latest render values

  const play = () => {
    if (state !== "idle") {
      stopPlayback();
      return;
    }
    beginPlay();
  };

  const tapChord = (i) => {
    setOpen(open === i ? null : i);
    playChordTones(null, toObj(chords[i].name), { sound }).catch(() => {});
  };

  const sel = open != null ? chords[open] : null;
  const name = lang === "zh" ? p.zh : p.en;
  const sub = p.sub ? (lang === "zh" ? p.sub.zh : p.sub.en) : "";

  return (
    <article className={`card ${state}`} style={{ "--mood": mood.color, "--deep": mood.deep }}>
      <div className="card-head">
        <span className="mood-badge" aria-hidden="true">
          {mood.emoji}
        </span>
        <div className="card-title">
          <h3>{name}</h3>
          {sub ? <p className="card-sub">{sub}</p> : null}
          <p className="numerals">{chords.map((c) => c.num).join(" · ")}</p>
          {linked && p.slug ? (
            <a className="card-detail" href={progressionPath(lang, p.slug)}>
              {t.details}
            </a>
          ) : null}
        </div>
        <button type="button" className="play" onClick={play} aria-label={state === "idle" ? t.play : t.stop}>
          {state === "idle" ? (
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M8 5.5 L18.5 12 L8 18.5 Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          ) : state === "loading" ? (
            <span className="spinner" aria-hidden="true" />
          ) : (
            <span className="bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          )}
          {burst > 0 && (
            <span className="sparks" key={burst} aria-hidden="true">
              {SPARKS.map((s) => (
                <i key={s} style={{ "--a": `${s * 45}deg` }} />
              ))}
            </span>
          )}
        </button>
      </div>

      <div className="chips">
        {chords.map((c, i) => (
          <button
            type="button"
            key={i}
            className={`chip ${idx === i ? "now" : ""} ${open === i ? "sel" : ""}`}
            style={{ "--c": c.feel.color, "--ink": c.feel.ink }}
            onClick={() => tapChord(i)}
            aria-label={`${pretty(c.name)}: ${feelLabel(c.feel, lang)}`}
          >
            {idx === i && (
              <span className="hop" aria-hidden="true">
                ♪
              </span>
            )}
            <DegreeFace tag={c.feel.tag} mod={c.feel.mod} size={22} />
            <span className={`chip-name ${pretty(c.name).length > 5 ? "long" : ""}`}>{pretty(c.name)}</span>
            <span className={`chip-tag${feelLabel(c.feel, lang).length > 8 ? " long" : ""}`}>{feelLabel(c.feel, lang)}</span>
          </button>
        ))}
      </div>

      {sel ? (
        <div className="fret-pop" style={{ "--c": sel.feel.color }}>
          <Fretboard name={sel.name} color={sel.feel.color} size={150} />
          <div className="fret-info">
            <div className="fret-name">{pretty(sel.name)}</div>
            <div className="fret-tag">
              <DegreeFace tag={sel.feel.tag} mod={sel.feel.mod} size={22} /> {feelLabel(sel.feel, lang)}
            </div>
            <div className="fret-num">{sel.num}</div>
          </div>
          <button type="button" className="fret-close" onClick={() => setOpen(null)} aria-label={t.close}>
            ×
          </button>
        </div>
      ) : (
        <p className="hint">{state === "loading" ? t.loading : t.tapChord}</p>
      )}
    </article>
  );
}
