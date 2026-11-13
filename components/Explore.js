"use client";

import { useEffect, useMemo, useState } from "react";
import Board from "./Board";
import ProgressionCard from "./ProgressionCard";
import { ALL, MOODS, STYLES, itemsFiltered, itemsForMood, moodById, styleByStem } from "@/lib/catalog";
import { T } from "@/lib/i18n";
import { moodPath } from "@/lib/site";

function labelOf(item, lang) {
  return lang === "zh" ? item.zh.short || item.zh.name : item.en.short || item.en.name;
}

function MoodTabs({ lang, value, onChange }) {
  const t = T[lang];
  return (
    <div className="mood-tabs" role="tablist" aria-label={t.pickMood}>
      <button
        type="button"
        role="tab"
        className={`mood-tab ${value === "all" ? "on" : ""}`}
        aria-selected={value === "all"}
        onClick={() => onChange("all")}
      >
        {t.all}
        <span className="tab-n">{ALL.length}</span>
      </button>
      {MOODS.map((m) => (
        <button
          key={m.id}
          type="button"
          role="tab"
          className={`mood-tab ${value === m.id ? "on" : ""}`}
          style={{ "--mood": m.color, "--deep": m.deep }}
          aria-selected={value === m.id}
          onClick={() => onChange(m.id)}
        >
          <span aria-hidden="true">{m.emoji}</span> {lang === "zh" ? m.zh.name : m.en.name}
          <span className="tab-n">{m.count}</span>
        </button>
      ))}
    </div>
  );
}

function StyleChips({ lang, moodId, selectedStem, onToggle }) {
  const t = T[lang];
  const mid = moodId && moodId !== "all" ? moodId : null;
  return (
    <div className="style-row">
      <div className="style-label">🎨 {t.filterStyle}</div>
      <div className="style-chips" role="group" aria-label={t.stylesLabel}>
        {STYLES.map((s) => {
          const n = itemsFiltered({ moodId: mid, styleId: s.id }).length;
          const on = selectedStem === s.stem;
          return (
            <button
              key={s.id}
              type="button"
              className={`style-chip ${on ? "on" : ""} ${n ? "" : "off"}`}
              style={{ "--mood": s.color, "--deep": s.deep }}
              disabled={!n}
              aria-pressed={on}
              onClick={() => n && onToggle(s.stem)}
            >
              <span aria-hidden="true">{s.emoji}</span> {labelOf(s, lang)}
              <span className="chip-n">{n}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CardGrid({ items }) {
  return (
    <div className="grid">
      {items.map((p) => (
        <ProgressionCard key={p.id} p={p} mood={moodById(p.mood)} />
      ))}
    </div>
  );
}

function PreviewSections({ lang }) {
  const t = T[lang];
  return MOODS.map((m) => {
    const items = itemsForMood(m.id);
    return (
      <section key={m.id} className="mood-sec" style={{ "--mood": m.color, "--deep": m.deep }}>
        <div className="mood-sec-head">
          <h2>
            <span aria-hidden="true">{m.emoji}</span> {lang === "zh" ? m.zh.h1 : m.en.h1}
          </h2>
          <a href={moodPath(lang, m.slug)}>{t.seeAll(items.length)}</a>
        </div>
        <CardGrid items={items.slice(0, 3)} />
      </section>
    );
  });
}

/**
 * Mood-tab + style-chip + board UI.
 * mode: "home" | "mood" | "style"
 * Board stays mounted so filter changes do not interrupt playback.
 */
export default function Explore({ lang, mode, page = null }) {
  const t = T[lang];
  const [moodId, setMoodId] = useState(mode === "mood" ? page.id : "all");
  const [styleStem, setStyleStem] = useState(null);
  const [queryReady, setQueryReady] = useState(mode !== "mood");

  useEffect(() => {
    if (mode !== "mood") return;
    const stem = new URLSearchParams(window.location.search).get("style");
    if (stem && styleByStem(stem)) setStyleStem(stem);
    setQueryReady(true);
  }, [mode]);

  useEffect(() => {
    if (mode !== "mood") return;
    let el = document.querySelector('meta[name="robots"][data-filter]');
    if (styleStem) {
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", "robots");
        el.setAttribute("data-filter", "1");
        document.head.appendChild(el);
      }
      el.setAttribute("content", "noindex,follow");
    } else if (el) {
      el.remove();
    }
  }, [mode, styleStem]);

  const setStyleFilter = (stem) => {
    const next = stem === styleStem ? null : stem;
    setStyleStem(next);
    if (mode !== "mood" || typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("style", next);
    else url.searchParams.delete("style");
    const qs = url.searchParams.toString();
    history.replaceState(null, "", url.pathname + (qs ? `?${qs}` : "") + url.hash);
  };

  const styleObj = styleStem ? styleByStem(styleStem) : null;
  const mid = mode === "style" ? null : moodId === "all" ? null : moodId;
  const styleId = mode === "style" ? page.id : styleObj ? styleObj.id : null;
  const items = useMemo(() => itemsFiltered({ moodId: mid, styleId }), [mid, styleId]);

  const filtered = mode === "home" && (moodId !== "all" || styleObj);
  const boardMood = mode === "mood" ? page.id : null;
  const showPreviews = mode === "home" && !filtered;
  const showChips = mode !== "style";

  const pageLink = (() => {
    if (mode === "home" && moodId !== "all" && !styleObj) {
      const m = moodById(moodId);
      return { href: moodPath(lang, m.slug), label: t.seeAll(items.length) };
    }
    if (styleObj && (mode === "home" || mode === "mood")) {
      return { href: moodPath(lang, styleObj.slug), label: t.seeStylePage(styleObj.count) };
    }
    return null;
  })();

  return (
    <div className="explore">
      {mode === "home" && (
        <>
          <h2 className="sec-title">🧭 {t.pickMood}</h2>
          <MoodTabs lang={lang} value={moodId} onChange={setMoodId} />
        </>
      )}
      {showChips && (
        <StyleChips lang={lang} moodId={moodId} selectedStem={styleStem} onToggle={setStyleFilter} />
      )}
      {pageLink && (
        <p className="explore-link">
          {items.length} · <a href={pageLink.href}>{pageLink.label}</a>
        </p>
      )}
      <Board lang={lang} mood={boardMood}>
        {mode === "mood" && !queryReady ? (
          <CardGrid items={itemsForMood(page.id)} />
        ) : showPreviews ? (
          <PreviewSections lang={lang} />
        ) : (
          <CardGrid items={items} />
        )}
      </Board>
    </div>
  );
}
