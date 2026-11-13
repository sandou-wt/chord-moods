"use client";

import { useId } from "react";
import { tagLabel } from "@/lib/chords";
import { FACE_INNER, FACE_VIEWBOX } from "@/lib/face-svg";

/** Small quality accessory, drawn in the face's own stroke style so it stays crisp at 8–12px. */
export function QualityBadge({ kind, className = "" }) {
  if (!kind) return null;
  const common = { fill: "none", stroke: "#3b2f4f", strokeWidth: 1.7, strokeLinejoin: "round", strokeLinecap: "round" };
  return (
    <svg className={`q-badge ${className}`.trim()} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      {kind === "glow" && (
        <>
          <circle cx="8" cy="8" r="6" fill="#FFE58A" stroke="#3b2f4f" strokeWidth="1.7" />
          <circle cx="8" cy="8" r="3" fill="#FFF6C2" stroke="#3b2f4f" strokeWidth="1.3" />
        </>
      )}
      {kind === "arrow" && (
        <path d="M3.2 12.2 L12.4 3.8 M7.2 3.6 L12.4 3.8 L12.2 9" fill="none" stroke="#3b2f4f" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      )}
      {kind === "cloud" && (
        <path
          d="M4.6 11.2 H11.2 C12.7 11.2 13.7 10 13.7 8.8 C13.7 7.6 12.8 6.6 11.6 6.6 C11.4 5.2 10.2 4.2 8.6 4.2 C7.2 4.2 6.1 5 5.7 6.2 C4.3 6.4 3.2 7.5 3.2 8.9 C3.2 10.2 4.2 11.2 4.6 11.2 Z"
          fill="#fff"
          stroke="#3b2f4f"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}
      {kind === "dash" && (
        <circle cx="8" cy="8" r="5.4" fill="#fff" stroke="#3b2f4f" strokeWidth="1.7" strokeDasharray="2.4 1.8" />
      )}
      {kind === "spike" && (
        <path d="M8 2.2 L13.2 13.4 L2.8 13.4 Z" fill="#FF8A95" stroke="#3b2f4f" strokeWidth="1.6" strokeLinejoin="round" />
      )}
      {kind === "question" && (
        <>
          <circle cx="8" cy="8" r="6.2" fill="#E0C8F5" stroke="#3b2f4f" strokeWidth="1.6" />
          <path d="M5.7 6.3 C5.7 4.7 6.8 3.8 8 3.8 C9.3 3.8 10.3 4.6 10.3 6 C10.3 7.2 9.4 7.7 8.5 8.3 C8.1 8.6 8 8.9 8 9.5" fill="none" stroke="#3b2f4f" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="8" cy="12" r="0.85" fill="#3b2f4f" />
        </>
      )}
      {kind === "star" && (
        <path d="M8 1.6 L9.3 6.2 L14.2 6.4 L10.4 9.2 L11.6 14 L8 11.3 L4.4 14 L5.6 9.2 L1.8 6.4 L6.7 6.2 Z" fill="#FFD166" stroke="#3b2f4f" strokeWidth="1.5" strokeLinejoin="round" />
      )}
      {kind === "bow" && (
        <path d="M8 8 L3.2 4.8 Q2.2 8 3.2 11.2 Z M8 8 L12.8 4.8 Q13.8 8 12.8 11.2 Z M7.1 8 A0.9 0.9 0 1 0 8.9 8 A0.9 0.9 0 1 0 7.1 8 Z" fill="#F5C4D1" stroke="#3b2f4f" strokeWidth="1.5" strokeLinejoin="round" />
      )}
      {kind === "tear" && (
        <path d="M8 2.4 C8 2.4 12.4 8.2 12.4 10.6 C12.4 13 10.4 14.6 8 14.6 C5.6 14.6 3.6 13 3.6 10.6 C3.6 8.2 8 2.4 8 2.4 Z" fill="#94C6FF" stroke="#3b2f4f" strokeWidth="1.6" strokeLinejoin="round" />
      )}
      {!["glow", "arrow", "cloud", "dash", "spike", "question", "star", "bow", "tear"].includes(kind) && (
        <circle cx="8" cy="8" r="5" {...common} />
      )}
    </svg>
  );
}

/** Prefix gradient/clip IDs so the same face can appear many times on one page. */
function uniquifyIds(markup, uid) {
  return markup
    .replace(/id="([^"]+)"/g, `id="${uid}$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${uid}$1)`);
}

/**
 * Inlined degree-face SVG (not an <img>), so switching chords swaps the
 * drawing immediately — no leftover bitmap while a new file decodes.
 */
export default function DegreeFace({ tag, quality, mod, size = 20, className = "" }) {
  const uid = useId().replace(/:/g, "");
  const badge = mod || null;
  const name = FACE_INNER[tag] ? tag : "home";
  const html = uniquifyIds(FACE_INNER[name], uid);
  const badgeKey = badge?.badge || "";
  return (
    <span
      className={`deg-face-wrap ${className}`.trim()}
      style={{ width: size, height: size }}
      data-face={name}
      data-badge={badgeKey}
    >
      <svg
        key={`${name}-${badgeKey}`}
        className="deg-face"
        viewBox={FACE_VIEWBOX[name] || "0 0 64 64"}
        width={size}
        height={size}
        fill="none"
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {badge ? <QualityBadge kind={badge.badge} /> : null}
    </span>
  );
}

export { tagLabel };
