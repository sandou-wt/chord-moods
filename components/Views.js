import Board from "./Board";
import ProgressionCard from "./ProgressionCard";
import Legend from "./Legend";
import Mascot, { Note, Sparkle } from "./Mascot";
import { Footer, Header, MoodTiles } from "./Chrome";
import { MOODS, progressionsFor } from "@/lib/moods";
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

        <h2 className="sec-title">🧭 {t.pickMood}</h2>
        <MoodTiles lang={lang} />

        <Legend lang={lang} />

        <Board lang={lang}>
          {MOODS.map((m) => {
            const items = progressionsFor(m.id);
            return (
              <section key={m.id} className="mood-sec" style={{ "--mood": m.color, "--deep": m.deep }}>
                <div className="mood-sec-head">
                  <h2>
                    <span aria-hidden="true">{m.emoji}</span> {lang === "zh" ? m.zh.h1 : m.en.h1}
                  </h2>
                  <a href={moodPath(lang, m.slug)}>{t.seeAll(items.length)}</a>
                </div>
                <div className="grid">
                  {items.slice(0, 3).map((p) => (
                    <ProgressionCard key={p.id} p={p} mood={m} />
                  ))}
                </div>
              </section>
            );
          })}
        </Board>
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function MoodView({ lang, mood }) {
  const t = T[lang];
  const L = lang === "zh" ? mood.zh : mood.en;
  const tip = MOOD_TIPS[mood.id];
  const items = progressionsFor(mood.id);
  return (
    <>
      <Header lang={lang} slug={mood.slug} />
      <main>
        <nav className="crumbs">
          <a href={homePath(lang)}>{t.home}</a> <span>›</span> {L.name}
        </nav>
        <section className="hero mood-hero" style={{ "--mood": mood.color, "--deep": mood.deep }}>
          <div className="hero-text">
            <h1>
              <span className="h1-emoji" aria-hidden="true">
                {mood.emoji}
              </span>{" "}
              {L.h1}
            </h1>
            <p className="hero-sub">{t.moodSub(mood)}</p>
            <div className="tip">
              <span className="tip-q">💡 {lang === "zh" ? tip.zh : tip.en}</span>
              <Legend lang={lang} tags={tip.tags} compact />
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-blob" />
            <Mascot size={130} mood={mood.id} className="bob" />
            <Doodles />
          </div>
        </section>

        <Board lang={lang} mood={mood.id}>
          <div className="grid">
            {items.map((p) => (
              <ProgressionCard key={p.id} p={p} mood={mood} />
            ))}
          </div>
        </Board>

        <h2 className="sec-title">🧭 {t.otherMoods}</h2>
        <MoodTiles lang={lang} current={mood.id} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
