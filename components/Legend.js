import DegreeFace from "./DegreeFace";
import { LEGEND, paletteFor, tagLabel } from "@/lib/chords";
import { T } from "@/lib/i18n";

const NUM = { home: "I", longing: "vi", open: "IV", tension: "V", wander: "ii", wistful: "iii", rebel: "♭VII", gaze: "♭VI", pull: "III/VI", eerie: "♭V", edge: "vii°", mystery: "♭II", bold: "♭III", lift: "II", dusk: "i", glimmer: "vii", hazy: "v", ache: "iv" };

export default function Legend({ lang, tags = LEGEND, compact = false }) {
  const t = T[lang];
  return (
    <section className={`legend ${compact ? "compact" : ""}`}>
      {!compact && (
        <h2>
          🎨 {t.colors} <small>{t.colorsSub}</small>
        </h2>
      )}
      <ul>
        {tags.map((tag, i) => {
          const p = paletteFor(tag);
          return (
            <li key={tag} style={{ "--c": p.color, "--ink": p.ink, "--d": `${i * 0.12}s` }}>
              <span className="blob">{NUM[tag] || ""}</span>
              <span className="lg-tag">
                <DegreeFace tag={tag} size={compact ? 18 : 22} /> {tagLabel(tag, lang)}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
