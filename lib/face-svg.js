/** Inlined degree-face SVG markup (generated from public/faces). */
export const FACE_VIEWBOX = {
  ache: "0 0 64 64",
  bold: "0 0 64 64",
  dusk: "0 0 64 64",
  edge: "0 0 64 64",
  eerie: "0 0 64 64",
  gaze: "0 0 64 64",
  glimmer: "0 0 64 64",
  hazy: "0 0 64 64",
  home: "0 0 64 64",
  lift: "0 0 64 64",
  longing: "0 0 64 64",
  mystery: "0 0 64 64",
  open: "0 0 64 64",
  pull: "0 0 64 64",
  rebel: "0 0 64 64",
  tension: "0 0 64 64",
  wander: "0 0 64 64",
  wistful: "0 0 64 64",
};

export const FACE_INNER = {
  ache: `
    <circle cx="30" cy="34" r="24" fill="#B9CC9A" stroke="#3b2f4f" stroke-width="3"/>
    <path d="M16 24 C21 17 32 16 40 21" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".6"/>
    <ellipse cx="17" cy="38" rx="6.2" ry="3.6" fill="#FF8FB1" opacity=".7"/>
    <ellipse cx="43" cy="38" rx="6.2" ry="3.6" fill="#FF8FB1" opacity=".7"/>
    <!-- sad/wincing eyes: outer corners down -->
    <path d="M16 30 Q23 35.5 29 31" stroke="#3b2f4f" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M33 31 Q39 35.5 46 30" stroke="#3b2f4f" stroke-width="3.2" stroke-linecap="round"/>
    <!-- forced small UP smile — conflict with the eyes -->
    <path d="M24 43 Q30 48 36 43" stroke="#3b2f4f" stroke-width="3.2" stroke-linecap="round"/>
    <!-- huge held tear on the left, still hanging -->
    <path d="M10 28 Q3 40 11 46 Q18 40 10 28Z" fill="#5AA9F0" stroke="#3b2f4f" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M8.6 34 Q10.4 36 10.8 39" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>`,
  bold: `
    <path d="M32 6.9 C45.800000000000004 7.2 55.300000000000004 16.8 56.4 31 C56.9 43.2 49.300000000000004 55.199999999999996 32 56.9 C14.5 55.4 7.1000000000000005 43 7.4 30.8 C8.4 16.6 18.2 7.3 32 6.9Z" fill="#F38FD6" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="36.5" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".65"/><ellipse cx="47.8" cy="36.5" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".65"/>
    <path d="M17.2 20.8 L28.8 24.4" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <path d="M46.8 20.8 L35.2 24.4" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="23.8" cy="29.6" rx="4.4" ry="5.2" fill="#3b2f4f"/>
    <ellipse cx="40.2" cy="29.6" rx="4.4" ry="5.2" fill="#3b2f4f"/>
    <circle cx="25.2" cy="27.5" r="1.5" fill="#fff"/>
    <circle cx="41.6" cy="27.5" r="1.5" fill="#fff"/>
    <path d="M21 39.2 Q32 51.5 43 39.2" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round" fill="#fff" stroke-linejoin="round"/>
    <path d="M25.5 43.4 H38.5" stroke="#3b2f4f" stroke-width="1.5" stroke-linecap="round"/>`,
  dusk: `
    <defs>
    <linearGradient id="daFace" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#FFD166"/>
    <stop offset="48%" stop-color="#E4B7C8"/>
    <stop offset="100%" stop-color="#B9A7F0"/>
    </linearGradient>
    </defs>
    <!-- huge setting sun, lower half hidden by horizon -->
    <circle cx="32" cy="54" r="18" fill="#FFD166" stroke="#3b2f4f" stroke-width="2.8"/>
    <path d="M0 54 H64" stroke="#3b2f4f" stroke-width="3.2" stroke-linecap="round"/>
    <rect x="0" y="55.5" width="64" height="10" fill="#6B5A8A"/>
    <!-- face above the sun -->
    <circle cx="32" cy="28" r="20.5" fill="url(#daFace)" stroke="#3b2f4f" stroke-width="3"/>
    <path d="M20 20 C24 15 33 14 40 18" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="21" cy="33" rx="5.2" ry="3.1" fill="#FF8FB1" opacity=".7"/>
    <ellipse cx="43" cy="33" rx="5.2" ry="3.1" fill="#FF8FB1" opacity=".7"/>
    <!-- wistful half-closed eyes looking down at the sun -->
    <ellipse cx="24.2" cy="27.8" rx="4.6" ry="3.2" fill="#3b2f4f"/>
    <ellipse cx="39.8" cy="27.8" rx="4.6" ry="3.2" fill="#3b2f4f"/>
    <circle cx="23.4" cy="28.6" r="1.35" fill="#fff"/>
    <circle cx="39" cy="28.6" r="1.35" fill="#fff"/>
    <path d="M26.5 36.8 Q32 38.6 37.5 36.8" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>`,
  edge: `
    <!-- void suggestion -->
    <rect x="2" y="2" width="60" height="60" rx="8" fill="#EDE4F5" stroke="#3b2f4f" stroke-width="3"/>
    <!-- big cliff, left and bottom-left, sharp drop -->
    <path d="M2 2 L2 62 L38 62 L38 40 L28 36 L28 2 Z" fill="#6B5A4A" stroke="#3b2f4f" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- cliff top grass/edge highlight -->
    <path d="M2 2 H28 V36 L38 40" fill="none" stroke="#3b2f4f" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M2 8 H26" stroke="#8C7A68" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <!-- teetering face, rotated, center on the edge so right half hangs in the void -->
    <g transform="rotate(-18 36 28)">
    <circle cx="36" cy="26" r="16.5" fill="#FF8A95" stroke="#3b2f4f" stroke-width="3"/>
    <path d="M26 20 C29 16 35 15 41 18" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".65"/>
    <ellipse cx="29" cy="29" rx="4" ry="2.4" fill="#FF8FB1" opacity=".7"/>
    <ellipse cx="43" cy="29" rx="4" ry="2.4" fill="#FF8FB1" opacity=".7"/>
    <!-- eyes looking DOWN -->
    <ellipse cx="30.5" cy="25.5" rx="3.8" ry="4.6" fill="#3b2f4f"/>
    <ellipse cx="41.5" cy="25.5" rx="3.8" ry="4.6" fill="#3b2f4f"/>
    <circle cx="30.8" cy="27.4" r="1.25" fill="#fff"/>
    <circle cx="41.8" cy="27.4" r="1.25" fill="#fff"/>
    <!-- shocked mouth -->
    <ellipse cx="36" cy="34.6" rx="3.4" ry="4.0" fill="#3b2f4f"/>
    </g>
    <!-- wobbly motion lines -->
    <path d="M48 10 Q52 14 48 18" stroke="#3b2f4f" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M53 14 Q57 18 53 23" stroke="#3b2f4f" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <!-- falling pebbles -->
    <circle cx="46" cy="46" r="3.2" fill="#8A7560" stroke="#3b2f4f" stroke-width="1.8"/>
    <circle cx="52" cy="53" r="2.4" fill="#8A7560" stroke="#3b2f4f" stroke-width="1.6"/>
    <circle cx="44" cy="56" r="1.8" fill="#8A7560" stroke="#3b2f4f" stroke-width="1.5"/>`,
  eerie: `
    <path d="M32 7.05 C46.400000000000006 7.300000000000001 55.45 16.8 56.7 31 C57.0 43.2 49.75 55.3 32 56.9 C14.049999999999999 55.4 7.0 43 7.4 30.8 C8.4 16.6 17.6 7.3 32 7.05Z" fill="#76839F" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <path d="M17.2 21.2 Q22.5 18.4 28.5 22.6" stroke="#3b2f4f" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M35 19 Q41.5 16.2 47.2 22" stroke="#3b2f4f" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="23.2" cy="30.2" rx="3.8" ry="4.6" fill="#3b2f4f"/>
    <ellipse cx="41.6" cy="27.6" rx="5.2" ry="6.4" fill="#3b2f4f"/>
    <circle cx="24.2" cy="29.6" r="1.2" fill="#fff"/>
    <circle cx="43.6" cy="24.8" r="1.7" fill="#fff"/>
    <path d="M20.5 43.2 Q26 48.8 33 44.5 T46.5 41.5" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>`,
  gaze: `
    <!-- three simple stars, clearly in the sky above -->
    <path d="M18 8 L19.6 13.2 L25 14.2 L19.6 15.2 L18 20.4 L16.4 15.2 L11 14.2 L16.4 13.2 Z" fill="#FFD166" stroke="#3b2f4f" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M40 3 L42 9.4 L48.6 11 L42 12.6 L40 19 L38 12.6 L31.4 11 L38 9.4 Z" fill="#FFD166" stroke="#3b2f4f" stroke-width="2" stroke-linejoin="round"/>
    <path d="M54 14 L55.3 18 L59.5 18.8 L55.3 19.6 L54 23.6 L52.7 19.6 L48.5 18.8 L52.7 18 Z" fill="#FFD166" stroke="#3b2f4f" stroke-width="1.7" stroke-linejoin="round"/>
    <!-- face lower, tilted back a little, looking up -->
    <g transform="rotate(-8 32 42)">
    <circle cx="32" cy="42" r="19.5" fill="#8C7CF0" stroke="#3b2f4f" stroke-width="3"/>
    <path d="M20 34 C24 29 32 28 40 32" stroke="#fff" stroke-width="2.8" stroke-linecap="round" opacity=".65"/>
    <ellipse cx="22.5" cy="46" rx="5" ry="3" fill="#FF8FB1" opacity=".65"/>
    <ellipse cx="41.5" cy="46" rx="5" ry="3" fill="#FF8FB1" opacity=".65"/>
    <!-- eyes gazing up -->
    <ellipse cx="25.2" cy="38.5" rx="4.4" ry="5.2" fill="#3b2f4f"/>
    <ellipse cx="38.8" cy="38.5" rx="4.4" ry="5.2" fill="#3b2f4f"/>
    <circle cx="25.6" cy="36.2" r="1.55" fill="#fff"/>
    <circle cx="39.2" cy="36.2" r="1.55" fill="#fff"/>
    <!-- small soft wonder mouth, not a huge gasp -->
    <path d="M27.5 50 Q32 53.5 36.5 50" stroke="#3b2f4f" stroke-width="2.8" stroke-linecap="round"/>
    </g>`,
  glimmer: `
    <defs>
    <radialGradient id="gaGlow" cx="38%" cy="48%" r="58%">
    <stop offset="0%" stop-color="#FFF6B0" stop-opacity=".95"/>
    <stop offset="55%" stop-color="#C9B8FF" stop-opacity=".35"/>
    <stop offset="100%" stop-color="#C9B8FF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="gaBug" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#FFFDE8"/>
    <stop offset="40%" stop-color="#FFE56A"/>
    <stop offset="100%" stop-color="#FFE56A" stop-opacity="0"/>
    </radialGradient>
    </defs>
    <circle cx="24" cy="34" r="30" fill="url(#gaGlow)"/>
    <!-- firefly glow + body, large -->
    <circle cx="52" cy="24" r="11" fill="url(#gaBug)"/>
    <ellipse cx="52" cy="24" rx="5.2" ry="6.4" fill="#FFF4A0" stroke="#3b2f4f" stroke-width="2.2"/>
    <path d="M47.6 21.5 Q44 18.5 45.2 23.5" fill="#E8F2C4" stroke="#3b2f4f" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M56.4 21.5 Q60 18.5 58.8 23.5" fill="#E8F2C4" stroke="#3b2f4f" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="52" cy="22.4" r="1.1" fill="#3b2f4f"/>
    <!-- face, looking right at the bug -->
    <circle cx="24" cy="36" r="20.5" fill="#C9B8FF" stroke="#3b2f4f" stroke-width="3"/>
    <path d="M13 28 C17 23 25 22 31 25" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".65"/>
    <ellipse cx="14" cy="40" rx="5.2" ry="3.1" fill="#FF8FB1" opacity=".75"/>
    <ellipse cx="33.5" cy="40" rx="5.2" ry="3.1" fill="#FF8FB1" opacity=".75"/>
    <!-- hopeful eyes looking up-right -->
    <ellipse cx="18.5" cy="33.5" rx="4.6" ry="5.5" fill="#3b2f4f"/>
    <ellipse cx="30.2" cy="33.5" rx="4.6" ry="5.5" fill="#3b2f4f"/>
    <circle cx="20.4" cy="31.2" r="1.6" fill="#fff"/>
    <circle cx="32.1" cy="31.2" r="1.6" fill="#fff"/>
    <!-- soft smile -->
    <path d="M19.5 43.5 Q24.5 47.8 29.5 43.5" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>`,
  hazy: `
    <path d="M32 7.3500000000000005 C46.6 7.5 55.75 16.8 56.800000000000004 31 C57.2 43.2 49.9 55.5 32 56.9 C13.899999999999999 55.4 6.800000000000001 43 7.4 30.8 C8.4 16.6 17.400000000000002 7.3 32 7.3500000000000005Z" fill="#F5CBA7" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="38" rx="5.0" ry="3.3" fill="#FF8FB1" opacity=".55"/><ellipse cx="47.8" cy="38" rx="5.0" ry="3.3" fill="#FF8FB1" opacity=".55"/>
    <ellipse cx="23.8" cy="31.2" rx="5.0" ry="2.6" fill="#3b2f4f"/>
    <ellipse cx="40.2" cy="31.2" rx="5.0" ry="2.6" fill="#3b2f4f"/>
    <circle cx="25.4" cy="31.0" r="1.15" fill="#fff"/>
    <circle cx="41.8" cy="31.0" r="1.15" fill="#fff"/>
    <path d="M28.5 43 Q32 45.4 35.5 43" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>`,
  home: `
    <path d="M32 6.9 C45.800000000000004 7.2 55.300000000000004 16.8 56.4 31 C56.9 43.2 49.300000000000004 55.199999999999996 32 56.9 C14.5 55.4 7.1000000000000005 43 7.4 30.8 C8.4 16.6 18.2 7.3 32 6.9Z" fill="#FFD166" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="37" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".7"/><ellipse cx="47.8" cy="37" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".7"/>
    <path d="M19 30.2 Q24 27.0 29 30.2" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/><path d="M35 30.2 Q40 27.0 45 30.2" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <path d="M26.4 41.8 Q32 45.199999999999996 37.6 41.8" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>`,
  lift: `
    <path d="M32 7.3500000000000005 C46.6 7.5 55.75 16.8 56.800000000000004 31 C57.2 43.2 49.9 55.5 32 56.9 C13.899999999999999 55.4 6.800000000000001 43 7.4 30.8 C8.4 16.6 17.400000000000002 7.3 32 7.3500000000000005Z" fill="#7FD4F5" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="35.5" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".7"/><ellipse cx="47.8" cy="35.5" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".7"/>
    <ellipse cx="24" cy="26.8" rx="4.4" ry="5.4" fill="#3b2f4f"/><ellipse cx="40" cy="26.8" rx="4.4" ry="5.4" fill="#3b2f4f"/><circle cx="25.5" cy="24.6" r="1.55" fill="#fff"/><circle cx="41.5" cy="24.6" r="1.55" fill="#fff"/>
    <path d="M22.5 37.5 Q32 49.5 41.5 37.5" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round" fill="#FF7A9C"/>`,
  longing: `
    <path d="M32 7.05 C46.400000000000006 7.300000000000001 55.45 16.8 56.7 31 C57.0 43.2 49.75 55.3 32 56.9 C14.049999999999999 55.4 7.0 43 7.4 30.8 C8.4 16.6 17.6 7.3 32 7.05Z" fill="#94C6FF" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="37.2" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".6"/><ellipse cx="47.8" cy="37.2" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".6"/>
    <ellipse cx="23.5" cy="28.2" rx="4.4" ry="5.3" fill="#3b2f4f"/>
    <ellipse cx="40.2" cy="28.2" rx="4.4" ry="5.3" fill="#3b2f4f"/>
    <circle cx="25.6" cy="25.6" r="1.55" fill="#fff"/>
    <circle cx="42.3" cy="25.6" r="1.55" fill="#fff"/>
    <path d="M27 43.2 Q32 41.6 37 43.2" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <path d="M46.8 34.2 Q48.8 37.4 46.6 39.6 Q44.8 37.4 46.8 34.2Z" fill="#5AA9F0" stroke="#3b2f4f" stroke-width="1.5" stroke-linejoin="round"/>`,
  mystery: `
    <!-- face, slightly left to make room for the ? -->
    <circle cx="26" cy="34" r="21" fill="#FF6F6F" stroke="#3b2f4f" stroke-width="3"/>
    <path d="M14 26 C18 21 26 20 33 24" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <ellipse cx="16" cy="38.5" rx="5.4" ry="3.2" fill="#FF8FB1" opacity=".85"/>
    <ellipse cx="35.5" cy="38.5" rx="5.4" ry="3.2" fill="#FF8FB1" opacity=".85"/>
    <!-- sly wink: left eye closed, right eye open and looking aside -->
    <path d="M15 32.5 Q20.5 28.5 26 32.5" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="33.2" cy="32.2" rx="4.0" ry="4.8" fill="#3b2f4f"/>
    <circle cx="34.8" cy="30.4" r="1.4" fill="#fff"/>
    <path d="M22 43 Q28 47 34 42" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <!-- big, simple question mark -->
    <path d="M47 10 C56 10 60 18 56 23 C53 27 50 28 50 34" stroke="#3b2f4f" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M47 10 C56 10 60 18 56 23 C53 27 50 28 50 34" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <circle cx="50" cy="42" r="3.2" fill="#3b2f4f"/>
    <circle cx="50" cy="42" r="1.4" fill="#fff"/>`,
  open: `
    <path d="M32 7.3500000000000005 C46.6 7.5 55.75 16.8 56.800000000000004 31 C57.2 43.2 49.9 55.5 32 56.9 C13.899999999999999 55.4 6.800000000000001 43 7.4 30.8 C8.4 16.6 17.400000000000002 7.3 32 7.3500000000000005Z" fill="#A4E38E" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="36.5" rx="6.2" ry="3.3" fill="#FF8FB1" opacity=".85"/><ellipse cx="47.8" cy="36.5" rx="6.2" ry="3.3" fill="#FF8FB1" opacity=".85"/>
    <path d="M19 30.0 Q24 25.0 29 30.0" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/><path d="M35 30.0 Q40 25.0 45 30.0" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <path d="M24.6 41.2 Q32 46.2 39.4 41.2" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>`,
  pull: `
    <path d="M32 7.05 C46.400000000000006 7.300000000000001 55.45 16.8 56.7 31 C57.0 43.2 49.75 55.3 32 56.9 C14.049999999999999 55.4 7.0 43 7.4 30.8 C8.4 16.6 17.6 7.3 32 7.05Z" fill="#FF9A76" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="37" rx="5.2" ry="3.3" fill="#FF8FB1" opacity=".7"/><ellipse cx="47.8" cy="37" rx="5.2" ry="3.3" fill="#FF8FB1" opacity=".7"/>
    <path d="M20.5 20.6 Q26 17.8 31.2 21.2" stroke="#3b2f4f" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M35.5 21.2 Q41 17.8 47 20.6" stroke="#3b2f4f" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="26.5" cy="29" rx="4.3" ry="5.2" fill="#3b2f4f"/>
    <ellipse cx="42.2" cy="29" rx="4.3" ry="5.2" fill="#3b2f4f"/>
    <circle cx="28.7" cy="27.2" r="1.5" fill="#fff"/>
    <circle cx="44.4" cy="27.2" r="1.5" fill="#fff"/>
    <ellipse cx="35" cy="43.2" rx="3.3" ry="3.6" fill="#3b2f4f"/>
    <path d="M56.8 24 C61 26.5 61 30.5 56.8 33" stroke="#3b2f4f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M57.2 34.5 C62.2 37 62 41.2 57.2 44" stroke="#3b2f4f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M56.6 18.5 C60.4 20.2 60.2 23.2 56.6 25" stroke="#3b2f4f" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  rebel: `
    <path d="M32 7.2 C46.0 7.4 55.6 16.8 56.5 31 C57.1 43.2 49.45 55.4 32 56.9 C14.35 55.4 6.9 43 7.4 30.8 C8.4 16.6 18.0 7.3 32 7.2Z" fill="#B38CF2" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="37.5" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".45"/><ellipse cx="47.8" cy="37.5" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".45"/>
    <path d="M16.8 19.6 Q23 15.8 29.2 21.5" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <path d="M35.8 23.6 L46.2 22.4" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="24" cy="29.6" rx="4.6" ry="3.6" fill="#3b2f4f"/>
    <ellipse cx="40.6" cy="29.6" rx="4.6" ry="3.6" fill="#3b2f4f"/>
    <circle cx="26.2" cy="28.6" r="1.3" fill="#fff"/>
    <circle cx="42.8" cy="28.6" r="1.3" fill="#fff"/>
    <path d="M25 42.8 Q33 48.6 44 39.6" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 44.6 L35.2 43.4" stroke="#3b2f4f" stroke-width="1.6" stroke-linecap="round"/>`,
  tension: `
    <path d="M32 7.2 C46.0 7.4 55.6 16.8 56.5 31 C57.1 43.2 49.45 55.4 32 56.9 C14.35 55.4 6.9 43 7.4 30.8 C8.4 16.6 18.0 7.3 32 7.2Z" fill="#FFB04D" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="37.8" rx="4.6" ry="3.3" fill="#FF8FB1" opacity=".45"/><ellipse cx="47.8" cy="37.8" rx="4.6" ry="3.3" fill="#FF8FB1" opacity=".45"/>
    <path d="M17.5 23.2 L28.5 20.4" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <path d="M46.5 23.2 L35.5 20.4" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="23.6" cy="29.6" rx="4.4" ry="5.2" fill="#3b2f4f"/>
    <ellipse cx="40.4" cy="29.6" rx="4.4" ry="5.2" fill="#3b2f4f"/>
    <circle cx="24.8" cy="27.8" r="1.45" fill="#fff"/>
    <circle cx="41.6" cy="27.8" r="1.45" fill="#fff"/>
    <path d="M26.5 43.5 H37.5" stroke="#3b2f4f" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M50 13.5 Q53.8 19.2 50 23.2 Q46.8 19.8 50 13.5Z" fill="#fff" stroke="#3b2f4f" stroke-width="2" stroke-linejoin="round"/>`,
  wander: `
    <path d="M32 7.5 C46.2 7.6000000000000005 55.9 16.8 56.6 31 C57.300000000000004 43.2 49.6 55.6 32 56.9 C14.2 55.4 6.7 43 7.4 30.8 C8.4 16.6 17.8 7.3 32 7.5Z" fill="#F9A8C9" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="37" rx="5.2" ry="3.3" fill="#FF8FB1" opacity=".65"/><ellipse cx="47.8" cy="37" rx="5.2" ry="3.3" fill="#FF8FB1" opacity=".65"/>
    <ellipse cx="27.5" cy="28.5" rx="4.1" ry="5.1" fill="#3b2f4f"/><ellipse cx="42.7" cy="28.5" rx="4.1" ry="5.1" fill="#3b2f4f"/><circle cx="29.9" cy="26.9" r="1.55" fill="#fff"/><circle cx="45.1" cy="26.9" r="1.55" fill="#fff"/>
    <path d="M26.8 42 Q32 45.0 37.2 42" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>`,
  wistful: `
    <path d="M32 7.2 C46.0 7.4 55.6 16.8 56.5 31 C57.1 43.2 49.45 55.4 32 56.9 C14.35 55.4 6.9 43 7.4 30.8 C8.4 16.6 18.0 7.3 32 7.2Z" fill="#8FDCC2" stroke="#3b2f4f" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19 24 C23 16.5 35 14.5 43 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".62"/>
    <ellipse cx="16.2" cy="37.2" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".8"/><ellipse cx="47.8" cy="37.2" rx="5.6" ry="3.3" fill="#FF8FB1" opacity=".8"/>
    <ellipse cx="23.8" cy="28.2" rx="4.6" ry="5.5" fill="#3b2f4f"/><ellipse cx="40.2" cy="28.2" rx="4.6" ry="5.5" fill="#3b2f4f"/><circle cx="25.2" cy="26.2" r="1.55" fill="#fff"/><circle cx="41.6" cy="26.2" r="1.55" fill="#fff"/>
    <circle cx="22.6" cy="30.4" r="0.9" fill="#fff" opacity=".9"/>
    <circle cx="39" cy="30.4" r="0.9" fill="#fff" opacity=".9"/>
    <path d="M46.6 34.2 Q48.8 37.2 46.4 39.4 Q44.6 37.4 46.6 34.2Z" fill="#5AA9F0" stroke="#3b2f4f" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M27.0 42.6 Q32 45.0 37.0 42.6" stroke="#3b2f4f" stroke-width="3" stroke-linecap="round"/>`,
};

export function faceInner(tag) {
  return FACE_INNER[tag] || FACE_INNER.home;
}

