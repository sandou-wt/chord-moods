import Mascot from "./Mascot";
import { MOODS, STYLES } from "@/lib/catalog";
import { BRAND, homePath, moodPath, progressionPath } from "@/lib/site";
import { T } from "@/lib/i18n";

const CREDITS = [
  { name: "Salamander Grand Piano", by: "Alexander Holm", license: "CC BY 3.0", href: "https://archive.org/details/SalamanderGrandPianoV3" },
  { name: "Black and Green Guitars (Gretsch)", by: "Karoryfer Samples", license: "CC0", href: "https://github.com/sfzinstruments/karoryfer.black-and-green-guitars" },
];

/** Header with logo and EN / 中文 switcher pointing at the same page in the other language. */
export function Header({ lang, slug, kind = "catalog" }) {
  const pathFor = (l) =>
    kind === "progression"
      ? progressionPath(l, slug)
      : slug
        ? moodPath(l, slug)
        : homePath(l);
  return (
    <header className="site-header">
      <a className="logo" href={homePath(lang)}>
        <Mascot size={34} />
        <span>
          Chord<b>Moods</b>
        </span>
      </a>
      <nav className="lang" aria-label="Language">
        <a href={pathFor("en")} className={lang === "en" ? "on" : ""} hrefLang="en" lang="en">
          EN
        </a>
        <a href={pathFor("zh")} className={lang === "zh" ? "on" : ""} hrefLang="zh-Hans" lang="zh-Hans">
          中文
        </a>
      </nav>
    </header>
  );
}

export function Footer({ lang }) {
  const t = T[lang];
  const moodName = (m) => (lang === "zh" ? m.zh.name : m.en.name);
  const styleName = (m) => (lang === "zh" ? m.zh.short : m.en.short);
  return (
    <footer className="site-footer">
      <nav className="foot-moods" aria-label={t.pickMood}>
        {MOODS.map((m) => (
          <a key={m.id} href={moodPath(lang, m.slug)}>
            {m.emoji} {moodName(m)}
          </a>
        ))}
      </nav>
      <nav className="foot-moods" aria-label={t.stylesLabel}>
        <span className="foot-lab">{t.stylesLabel}</span>
        {STYLES.map((m) => (
          <a key={m.id} href={moodPath(lang, m.slug)}>
            {m.emoji} {styleName(m)}
          </a>
        ))}
      </nav>
      <p>
        © {BRAND} · {t.credit}{" "}
        {CREDITS.map((c, i) => (
          <span key={c.name}>
            {i > 0 && " · "}
            <a href={c.href} rel="noopener" target="_blank">
              {c.name}
            </a>{" "}
            {c.by} ({c.license})
          </span>
        ))}
      </p>
    </footer>
  );
}

export function MoodTiles({ lang, current, items = MOODS, variant = "moods" }) {
  return (
    <div className={`tiles ${variant}`}>
      {items.map((m, i) => (
        <a
          key={m.id}
          href={moodPath(lang, m.slug)}
          className={`tile ${current === m.id ? "cur" : ""}`}
          style={{ "--mood": m.color, "--deep": m.deep, "--d": `${i * 0.35}s` }}
        >
          <span className="tile-emoji" aria-hidden="true">
            {m.emoji}
          </span>
          <span className="tile-name">{lang === "zh" ? m.zh.name : m.en.name}</span>
          <span className="tile-count">{m.count}</span>
        </a>
      ))}
    </div>
  );
}

export function StyleTiles({ lang, current }) {
  return <MoodTiles lang={lang} current={current} items={STYLES} variant="styles" />;
}
