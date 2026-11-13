import Explore from "./Explore";
import Legend, { QualityMarks } from "./Legend";
import Mascot, { Note, Sparkle } from "./Mascot";
import { Footer, Header, MoodTiles, StyleTiles } from "./Chrome";
import { STYLES } from "@/lib/catalog";
import { MOOD_TIPS, T } from "@/lib/i18n";
import { homePath, moodPath } from "@/lib/site";

function Doodles() {
  return (
    <div className="doodles" aria-hidden="true">
      <Note className="dd n1" color="#B38CF2" />
      <Sparkle className="dd s1" color="#FFD166" />
      <Note className="dd n2" color="#94C6FF" size={18} />
      <Sparkle className="dd s2" color="#F9A8C9" size={14} />
      <Sparkle className="dd s3" color="#A4E38E" size={12} />
    </div>
  );
}

export function HomeView({ lang }) {
  const t = T[lang];
  return (
    <>
      <Header lang={lang} />
      <main>
        <section className="hero">
          <div className="hero-text">
            <h1>{t.h1}</h1>
            <p className="hero-sub">{t.heroSub}</p>
            <ul className="pills">
              {t.heroPills.map((x, i) => (
                <li key={x} style={{ "--d": `${i * 0.2}s` }}>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-art">
            <div className="hero-blob" />
            <Mascot size={150} className="bob" />
            <Doodles />
          </div>
        </section>

        <QualityMarks lang={lang} />

        <Explore lang={lang} mode="home" />

        <h2 className="sec-title">🎨 {t.browseStyles}</h2>
        <StyleTiles lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function CatalogView({ lang, page }) {
  const t = T[lang];
  const L = lang === "zh" ? page.zh : page.en;
  const tip = page.kind === "mood" ? MOOD_TIPS[page.id] : null;
  const mascotMood = page.kind === "mood" ? page.id : undefined;
  return (
    <>
      <Header lang={lang} slug={page.slug} />
      <main>
        <nav className="crumbs">
          <a href={homePath(lang)}>{t.home}</a> <span>›</span> {L.name}
        </nav>
        <section className="hero mood-hero" style={{ "--mood": page.color, "--deep": page.deep }}>
          <div className="hero-text">
            <h1>
              <span className="h1-emoji" aria-hidden="true">
                {page.emoji}
              </span>{" "}
              {L.h1}
            </h1>
            <p className="hero-sub">{t.moodSub(page)}</p>
            {tip && (
              <div className="tip">
                <span className="tip-q">💡 {lang === "zh" ? tip.zh : tip.en}</span>
                <Legend lang={lang} tags={tip.tags} compact />
              </div>
            )}
          </div>
          <div className="hero-art">
            <div className="hero-blob" />
            <Mascot size={130} mood={mascotMood} className="bob" />
            <Doodles />
          </div>
        </section>

        <QualityMarks lang={lang} />

        {page.kind === "style" && (
          <nav className="style-jump" aria-label={t.stylesLabel}>
            {STYLES.map((s) => (
              <a
                key={s.id}
                href={moodPath(lang, s.slug)}
                className={`style-chip ${s.id === page.id ? "on" : ""}`}
                style={{ "--mood": s.color, "--deep": s.deep }}
              >
                <span aria-hidden="true">{s.emoji}</span> {lang === "zh" ? s.zh.short : s.en.short}
                <span className="chip-n">{s.count}</span>
              </a>
            ))}
          </nav>
        )}

        <Explore lang={lang} mode={page.kind} page={page} />

        <h2 className="sec-title">🧭 {t.otherMoods}</h2>
        <MoodTiles lang={lang} current={page.kind === "mood" ? page.id : undefined} />

        <h2 className="sec-title">🎨 {t.otherStyles}</h2>
        <StyleTiles lang={lang} current={page.kind === "style" ? page.id : undefined} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

/** @deprecated alias */
export const MoodView = CatalogView;
