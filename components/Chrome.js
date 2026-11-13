import Mascot from "./Mascot";
import { MOODS } from "@/lib/moods";
import { BRAND, homePath, moodPath } from "@/lib/site";
import { T } from "@/lib/i18n";

const CREDITS = [
  { name: "Salamander Grand Piano", by: "Alexander Holm", license: "CC BY 3.0", href: "https://archive.org/details/SalamanderGrandPianoV3" },
  { name: "Wurlitzer EP200", by: "Greg Sullivan", license: "CC BY 3.0", href: "http://www.sullivang.net/" },
  { name: "Fluid R3 GM", by: "Frank Wen", license: "MIT", href: "https://member.keymusician.com/Member/FluidR3_GM/README.html" },
  { name: "VSCO 2 CE + VCSL", by: "Versilian Studios", license: "CC0", href: "https://versilian-studios.com/vsco-community/" },
];

/** Header with logo and EN / 中文 switcher pointing at the same page in the other language. */
export function Header({ lang, slug }) {
  const other = lang === "zh" ? "en" : "zh";
  const href = slug ? moodPath(other, slug) : homePath(other);
  return (
    <header className="site-header">
      <a className="logo" href={homePath(lang)}>
        <Mascot size={34} />
        <span>
          Chord<b>Steps</b>
        </span>
      </a>
      <nav className="lang" aria-label="Language">
        <a href={lang === "en" ? undefined : href} className={lang === "en" ? "on" : ""} hrefLang="en" lang="en">
          EN
        </a>
        <a href={lang === "zh" ? undefined : href} className={lang === "zh" ? "on" : ""} hrefLang="zh-Hans" lang="zh-Hans">
          中文
        </a>
      </nav>
    </header>
  );
}

export function Footer({ lang }) {
  const t = T[lang];
  return (
    <footer className="site-footer">
      <nav className="foot-moods">
        {MOODS.map((m) => (
          <a key={m.id} href={moodPath(lang, m.slug)}>
            {m.emoji} {lang === "zh" ? m.zh.h1 : m.en.h1}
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

export function MoodTiles({ lang, current }) {
  return (
    <div className="tiles">
      {MOODS.map((m, i) => (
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
          <span className="tile-count">{m.list.length}</span>
        </a>
      ))}
    </div>
  );
}
