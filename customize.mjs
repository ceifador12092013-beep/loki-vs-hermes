// Custom detail injections on top of the cartoonCharacter() bases.
// All coordinates are the characters' local space (head centre ~ (12,-465),
// eye anchor (27,-460), mouth (23,-430), torso -398..-240, feet y=0).
// Hair-line frame (from the v4 customizations): hairline around
// y -540..-500, x -48..50 — horns and the winged hat are drawn in hairFront.
import { readFileSync, writeFileSync } from "node:fs";

const INK = "#2b2238";
const GOLD = "#c9a227";
const GOLD_DARK = "#8a6d1a";
const WHITE = "#f5f2ea";
const LOKI_GREEN = "#1d5c2e";
const LOKI_GREEN_BRIGHT = "#39d353";

// ---- LOKI ----
// Twin golden horns curving up from the sides of the head (classic Loki).
const HORNS = `
<path d="M-44 -512 C-78 -530 -96 -566 -88 -606 C-84 -620 -70 -624 -62 -612 C-52 -594 -52 -556 -34 -534 C-28 -526 -34 -508 -44 -512 Z"
  fill="${GOLD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M44 -512 C78 -530 96 -566 88 -606 C84 -620 70 -624 62 -612 C52 -594 52 -556 34 -534 C28 -526 34 -508 44 -512 Z"
  fill="${GOLD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-72 -560 C-76 -576 -76 -592 -70 -604" stroke="${GOLD_DARK}" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M72 -560 C76 -576 76 -592 70 -604" stroke="${GOLD_DARK}" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="-62" cy="-540" r="4" fill="${GOLD_DARK}"/>
<circle cx="62" cy="-540" r="4" fill="${GOLD_DARK}"/>`;
// Gold belt + green sash diagonal across the chest + green trim on the cape.
const LOKI_TRIM = `
<rect x="-33" y="-260" width="68" height="15" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>
<rect x="-4" y="-260" width="10" height="15" fill="${GOLD_DARK}" stroke="${INK}" stroke-width="2"/>
<path d="M-28 -388 L34 -252" stroke="${LOKI_GREEN_BRIGHT}" stroke-width="12" fill="none" opacity="0.85"/>
<path d="M-34 -180 L34 -180" stroke="${LOKI_GREEN_BRIGHT}" stroke-width="4" fill="none"/>
<path d="M-30 -120 L-28 -60 M0 -120 L0 -55 M30 -120 L28 -60" stroke="#0d2b16" stroke-width="3" fill="none" opacity="0.7"/>`;

const loki = JSON.parse(readFileSync("loki.toon.json", "utf8"));
loki.art.hairFront = (loki.art.hairFront || "") + HORNS;
loki.art.over = (loki.art.over || "") + LOKI_TRIM;
writeFileSync("loki.toon.json", JSON.stringify(loki, null, 2));

// ---- HERMES ----
// Winged petasos: wide-brim traveller's hat with small white wings on the sides.
const WINGED_HAT = `
<ellipse cx="0" cy="-512" rx="74" ry="13" fill="#c9a227" stroke="${INK}" stroke-width="3"/>
<ellipse cx="0" cy="-514" rx="74" ry="9" fill="#e8c84a"/>
<path d="M-38 -512 C-40 -542 -20 -556 0 -556 C20 -556 40 -542 38 -512 C20 -520 -20 -520 -38 -512 Z"
  fill="#e8c84a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-62 -516 C-88 -534 -100 -524 -104 -500 C-88 -506 -72 -502 -60 -496 Z"
  fill="${WHITE}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M-70 -508 C-84 -518 -94 -514 -98 -502" stroke="#cfc8b8" stroke-width="2" fill="none"/>
<path d="M62 -516 C88 -534 100 -524 104 -500 C88 -506 72 -502 60 -496 Z"
  fill="${WHITE}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M70 -508 C84 -518 94 -514 98 -502" stroke="#cfc8b8" stroke-width="2" fill="none"/>`;
// Winged sandals: small white wings at the ankles (feet y=0).
const WINGED_SANDALS = `
<path d="M-38 -34 C-62 -48 -72 -40 -74 -22 C-60 -28 -48 -24 -38 -18 Z"
  fill="${WHITE}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M38 -34 C62 -48 72 -40 74 -22 C60 -28 48 -24 38 -18 Z"
  fill="${WHITE}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M-46 -30 C-56 -38 -64 -36 -68 -26" stroke="#cfc8b8" stroke-width="2" fill="none"/>
<path d="M46 -30 C56 -38 64 -36 68 -26" stroke="#cfc8b8" stroke-width="2" fill="none"/>`;
// Gold sash diagonal across the chest + waist band (tunic trim).
const HERMES_SASH = `
<path d="M-28 -388 L34 -252" stroke="${GOLD}" stroke-width="15" fill="none"/>
<path d="M-28 -388 L34 -252" stroke="${GOLD_DARK}" stroke-width="15" fill="none" opacity="0.25"/>
<rect x="-34" y="-262" width="70" height="13" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/>`;

const hermes = JSON.parse(readFileSync("hermes.toon.json", "utf8"));
hermes.art.hairFront = (hermes.art.hairFront || "") + WINGED_HAT;
hermes.art.over = (hermes.art.over || "") + WINGED_SANDALS + HERMES_SASH;
writeFileSync("hermes.toon.json", JSON.stringify(hermes, null, 2));
console.log("customized loki + hermes");
