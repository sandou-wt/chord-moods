/** "Pip", a guitar-pick sprite with a leaf sprout. Pure inline SVG. */
export default function Mascot({ size = 140, mood = "happy", className = "" }) {
  const sad = mood === "sad";
  return (
    <svg className={`mascot ${className}`} width={size} height={size * 1.1} viewBox="0 0 120 132" aria-hidden="true">
      <path d="M60 16 q6 -12 18 -10 q-4 12 -18 10z" fill="#9BE08A" stroke="#3b2f4f" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M60 18 v-6" stroke="#3b2f4f" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M60 18 C96 18 113 31 110 54 C106 84 80 116 60 127 C40 116 14 84 10 54 C7 31 24 18 60 18Z"
        fill={sad ? "#BFDDFF" : "#FFC2D4"}
        stroke="#3b2f4f"
        strokeWidth="3"
      />
      <path d="M26 44 C30 32 44 27 54 27" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".7" />
      <g className="mascot-eyes">
        <ellipse cx="45" cy="60" rx="5.5" ry="7" fill="#3b2f4f" />
        <ellipse cx="75" cy="60" rx="5.5" ry="7" fill="#3b2f4f" />
        <circle cx="47" cy="57" r="2" fill="#fff" />
        <circle cx="77" cy="57" r="2" fill="#fff" />
      </g>
      <ellipse cx="35" cy="73" rx="7" ry="4" fill="#FF8FB1" opacity=".7" />
      <ellipse cx="85" cy="73" rx="7" ry="4" fill="#FF8FB1" opacity=".7" />
      {sad ? (
        <>
          <path d="M53 78 Q60 72 67 78" stroke="#3b2f4f" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M79 68 q3 6 0 9 q-3 -3 0 -9z" fill="#5AA9F0" />
        </>
      ) : (
        <path d="M52 73 Q60 82 68 73" stroke="#3b2f4f" strokeWidth="3" fill="#FF7A9C" strokeLinecap="round" />
      )}
    </svg>
  );
}

export function Sparkle({ size = 18, color = "#FFD166", className = "" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2 C13 9 15 11 22 12 C15 13 13 15 12 22 C11 15 9 13 2 12 C9 11 11 9 12 2Z" fill={color} stroke="#3b2f4f" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

export function Note({ size = 22, color = "#B38CF2", className = "" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 18 V5 l10 -2 v12" stroke="#3b2f4f" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="6.5" cy="18" rx="3.5" ry="2.8" fill={color} stroke="#3b2f4f" strokeWidth="1.5" />
      <ellipse cx="16.5" cy="15" rx="3.5" ry="2.8" fill={color} stroke="#3b2f4f" strokeWidth="1.5" />
    </svg>
  );
}
