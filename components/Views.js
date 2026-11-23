import Explore from "./Explore";
import Legend, { QualityMarks } from "./Legend";
import Mascot, { Note, Sparkle } from "./Mascot";
import { Footer, Header, MoodTiles, StyleTiles } from "./Chrome";
import Board from "./Board";
import ProgressionCard from "./ProgressionCard";
import { Breadcrumbs, FaqList, JsonLd, RelatedList, SeoIntro } from "./Seo";
import { STYLES, itemBySlug, moodById, relatedItems, styleById } from "@/lib/catalog";
import { MOOD_TIPS, T } from "@/lib/i18n";
import { pageCopy } from "@/lib/seo-copy";
import { GUIDES, HOME_COPY } from "@/lib/seo-guides";
import { MORE_COPY } from "@/lib/seo-more";
import { Rich } from "./Rich";
import { pretty } from "@/lib/chords";
import { explainProgression, jsonLdBreadcrumbs, jsonLdFaq, jsonLdWebPage, jsonLdWebsite, numeralLine } from "@/lib/seo";
import { homePath, moodPath, ogIdFor, ogImagePath, progressionPath } from "@/lib/site";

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

function pageKeyed(table, page) {
  return (page.stem && table[page.stem]) || table[page.id] || null;
}

function GuideSections({ lang, sections, idPrefix = "guide" }) {
  return sections.map((s, i) => (
    <section key={s.h} className="guide" aria-labelledby={`${idPrefix}-h${i}`}>
      <h2 id={`${idPrefix}-h${i}`}>{s.h}</h2>
      {(s.p || []).map((x, j) => (
        <p key={j}>
          <Rich lang={lang} text={x} />
        </p>
      ))}
      {s.picks && (
        <ul className="picks">
          {s.picks.map((pk) => {
            const item = itemBySlug(pk.slug);
            if (!item) throw new Error(`Unknown pick: ${pk.slug}`);
            return (
              <li key={pk.slug}>
                <a href={progressionPath(lang, item.slug)}>{lang === "zh" ? item.zh : item.en}</a>{" "}
                <span className="pick-chords">
                  {item.chords.map((c) => pretty(c)).join("–")} · {numeralLine(item.chords)}
                </span>
                <span className="pick-note">{pk.note}</span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  ));
}

export function HomeView({ lang }) {
  const t = T[lang];
  const home = HOME_COPY[lang];
  return (
    <>
      <JsonLd data={jsonLdWebsite(lang)} />
      <JsonLd data={jsonLdFaq(home.faq)} />
      <JsonLd data={jsonLdBreadcrumbs([{ name: t.home, url: homePath(lang) }])} />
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

        <Explore lang={lang} mode="home" />

        <h2 className="sec-title">🎨 {t.browseStyles}</h2>
        <StyleTiles lang={lang} />

        <section className="guide" aria-labelledby="home-guide-h">
          <h2 id="home-guide-h">{home.h2}</h2>
          {home.intro.map((x, i) => (
            <p key={i}>
              <Rich lang={lang} text={x} />
            </p>
          ))}
        </section>

        <FaqList lang={lang} keyword={lang === "zh" ? "和弦进行" : "chord progressions"} items={home.faq} />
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
  const copy = pageCopy(page);
  const guide = pageKeyed(GUIDES, page)?.[lang] || null;
  const more = pageKeyed(MORE_COPY, page)?.[lang] || null;
  const faqItems = copy?.faq?.[lang] ? [...copy.faq[lang], ...(guide?.faq || [])] : null;
  const kw = lang === "zh" ? L.h1 : page.en.kw;
  const crumbs = [
    { name: t.home, href: homePath(lang), url: homePath(lang) },
    { name: L.name, url: moodPath(lang, page.slug) },
  ];
  return (
    <>
      <JsonLd data={jsonLdBreadcrumbs(crumbs)} />
      {faqItems && <JsonLd data={jsonLdFaq(faqItems)} />}
      <JsonLd
        data={jsonLdWebPage({
          name: t.moodTitle(page),
          description: t.moodDesc(page),
          url: moodPath(lang, page.slug),
          lang,
          image: ogImagePath(ogIdFor(page)),
        })}
      />
      <Header lang={lang} slug={page.slug} />
      <main>
        <Breadcrumbs items={crumbs} />
        <section className="hero mood-hero" style={{ "--mood": page.color, "--deep": page.deep }}>
          <div className="hero-text">
            <h1>
              <span className="h1-emoji" aria-hidden="true">
                {page.emoji}
              </span>{" "}
              {guide?.h1 || L.h1}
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

        {copy?.intro?.[lang] && (
          <>
            <SeoIntro>{copy.intro[lang]}</SeoIntro>
            {guide?.start && <GuideSections lang={lang} sections={guide.start} idPrefix="listen" />}
          </>
        )}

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

        {guide && <GuideSections lang={lang} sections={guide.sections} />}

        {more && (
          <section className="guide" aria-labelledby="more-h">
            <h2 id="more-h">{more.h}</h2>
            <p>
              <Rich lang={lang} text={more.p} />
            </p>
          </section>
        )}

        {faqItems && <FaqList lang={lang} keyword={kw} items={faqItems} />}

        <h2 className="sec-title">🧭 {t.otherMoods}</h2>
        <MoodTiles lang={lang} current={page.kind === "mood" ? page.id : undefined} />

        <h2 className="sec-title">🎨 {t.otherStyles}</h2>
        <StyleTiles lang={lang} current={page.kind === "style" ? page.id : undefined} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

export function ProgressionView({ lang, item }) {
  const t = T[lang];
  const mood = moodById(item.mood);
  const name = lang === "zh" ? item.zh : item.en;
  const sub = item.sub?.[lang] || item.sub?.en;
  const nums = numeralLine(item.chords);
  const tip = MOOD_TIPS[mood.id];
  const why = explainProgression(item, lang, { mood, tip });
  const L = lang === "zh" ? mood.zh : mood.en;
  const styles = (item.styles || []).map((id) => styleById(id)).filter(Boolean);
  const crumbs = [
    { name: t.home, href: homePath(lang), url: homePath(lang) },
    { name: L.name, href: moodPath(lang, mood.slug), url: moodPath(lang, mood.slug) },
    { name, url: progressionPath(lang, item.slug) },
  ];
  const related = relatedItems(item, 6).map((p) => ({
    id: p.id,
    name: lang === "zh" ? p.zh : p.en,
    nums: numeralLine(p.chords),
    href: progressionPath(lang, p.slug),
  }));
  const pageUrl = progressionPath(lang, item.slug);
  return (
    <>
      <JsonLd data={jsonLdBreadcrumbs(crumbs)} />
      <JsonLd
        data={jsonLdWebPage({
          name: t.progTitle(name, nums),
          description: t.progDesc(name, nums, lang === "zh" ? L.h1 : mood.en.kw),
          url: pageUrl,
          lang,
          image: ogImagePath(mood.id),
        })}
      />
      <Header lang={lang} slug={item.slug} kind="progression" />
      <main className="page-prog" style={{ "--mood": mood.color, "--deep": mood.deep }}>
        <Breadcrumbs items={crumbs} />
        <header className="prog-head">
          <p className="prog-kicker">
            <a href={moodPath(lang, mood.slug)}>
              {mood.emoji} {L.name}
            </a>
            {styles.map((s) => (
              <a key={s.id} href={moodPath(lang, s.slug)} className="prog-style">
                {s.emoji} {lang === "zh" ? s.zh.short : s.en.short}
              </a>
            ))}
          </p>
          <h1>{name}</h1>
          {sub ? <p className="hero-sub">{sub}</p> : null}
          <p className="prog-nums">{nums}</p>
        </header>

        <Board lang={lang} mood={mood.id}>
          <div className="prog-card">
            <ProgressionCard p={item} mood={mood} defaultOpen={0} linked={false} />
          </div>
        </Board>

        <section className="why" aria-labelledby="why-h">
          <h2 id="why-h">{t.whyTitle}</h2>
          <p>{why}</p>
        </section>

        {related.length > 0 && <RelatedList lang={lang} items={related} />}
      </main>
      <Footer lang={lang} />
    </>
  );
}

/** @deprecated alias */
export const MoodView = CatalogView;
