import { guitarShape, pretty } from "@/lib/chords";

const SX = (i) => 22 + i * 19;
const FY = 30;
const FH = 23;

/** Chord box diagram (low E on the left), dots in the chord's color. */
export default function Fretboard({ name, color, ink = "#3b2f4f", size = 150 }) {
  const { frets, barre, slash } = guitarShape(name);
  const played = frets.filter((f) => f > 0);
  const max = Math.max(...played, 0);
  const start = max <= 4 ? 1 : Math.min(...played);
  const y = (f) => FY + (f - start + 0.5) * FH;
  return (
    <svg className="fretboard" width={size} height={size * 1.08} viewBox="0 0 140 152" role="img" aria-label={`${pretty(name)} guitar chord diagram`}>
      <rect x="18" y={FY - 2} width="103" height={FH * 5 + 4} rx="8" fill="#FFF8EE" />
      {[0, 1, 2, 3, 4, 5].map((f) => (
        <line key={f} x1={SX(0)} x2={SX(5)} y1={FY + f * FH} y2={FY + f * FH} stroke="#cbb9a8" strokeWidth="2" strokeLinecap="round" />
      ))}
      {start === 1 && <line x1={SX(0) - 2} x2={SX(5) + 2} y1={FY} y2={FY} stroke="#3b2f4f" strokeWidth="5" strokeLinecap="round" />}
      {start > 1 && (
        <text x="8" y={y(start) + 4} fontSize="11" fontWeight="700" fill="#7a6a8c" textAnchor="middle">
          {start}
        </text>
      )}
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <line key={s} x1={SX(s)} x2={SX(s)} y1={FY} y2={FY + FH * 5} stroke="#a8927e" strokeWidth={1.2 + (5 - s) * 0.25} />
      ))}
      {barre && (
        <rect
          x={SX(barre.from) - 8}
          y={y(barre.fret) - 8}
          width={SX(barre.to) - SX(barre.from) + 16}
          height="16"
          rx="8"
          fill={color}
          stroke="#3b2f4f"
          strokeWidth="1.8"
        />
      )}
      {frets.map((f, s) => {
        if (f < 0)
          return (
            <text key={s} x={SX(s)} y={FY - 9} fontSize="12" fontWeight="800" fill="#b48a9c" textAnchor="middle">
              ×
            </text>
          );
        if (f === 0) return <circle key={s} cx={SX(s)} cy={FY - 13} r="4.5" fill="#fff" stroke="#3b2f4f" strokeWidth="1.6" />;
        if (barre && f === barre.fret && s >= barre.from && s <= barre.to) return null;
        return <circle key={s} cx={SX(s)} cy={y(f)} r="7.5" fill={color} stroke="#3b2f4f" strokeWidth="1.8" />;
      })}
      {slash && (
        <text x="70" y="149" fontSize="10" fill="#7a6a8c" textAnchor="middle">
          bass: {pretty(slash)}
        </text>
      )}
    </svg>
  );
}
