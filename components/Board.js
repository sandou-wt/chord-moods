"use client";

import { createContext, useContext, useState } from "react";
import { KEYS, pretty } from "@/lib/chords";
import { T } from "@/lib/i18n";

const Ctx = createContext({ keyName: "C", style: "fingerpick", lang: "en" });
export const useBoard = () => useContext(Ctx);

const STYLE_ICONS = { fingerpick: "🪕", pop: "🎸", ballad: "🌙" };

/** Shared key + sound controls for every card below it. */
export default function Board({ lang, children }) {
  const [keyName, setKey] = useState("C");
  const [style, setStyle] = useState("fingerpick");
  const t = T[lang];
  return (
    <Ctx.Provider value={{ keyName, style, lang }}>
      <div className="controls" role="toolbar">
        <label className="ctl">
          <span className="ctl-label"><span className="ico" aria-hidden="true">🎹 </span>{t.key}</span>
          <select value={keyName} onChange={(e) => setKey(e.target.value)} aria-label={t.key}>
            {KEYS.map((k) => (
              <option key={k} value={k}>
                {pretty(k)}
              </option>
            ))}
          </select>
        </label>
        <div className="ctl seg" aria-label={t.style}>
          {Object.keys(STYLE_ICONS).map((id) => (
            <button key={id} type="button" className={style === id ? "on" : ""} onClick={() => setStyle(id)} aria-pressed={style === id}>
              <span className="ico" aria-hidden="true">{STYLE_ICONS[id]} </span>{t.styles[id]}
            </button>
          ))}
        </div>
      </div>
      {children}
    </Ctx.Provider>
  );
}
