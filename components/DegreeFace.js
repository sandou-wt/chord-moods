import { faceSrc, tagLabel } from "@/lib/chords";

/** Crisp degree-face SVG. Use size in px; CSS can override via .deg-face. */
export default function DegreeFace({ tag, size = 20, className = "" }) {
  return (
    <img
      className={`deg-face ${className}`.trim()}
      src={faceSrc(tag)}
      width={size}
      height={size}
      alt=""
      draggable={false}
      aria-hidden="true"
    />
  );
}

export { tagLabel };
