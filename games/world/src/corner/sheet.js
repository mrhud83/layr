// Your Territory's only control and its panel, made as engraved dark metal.
//
// Closed, the screen shows the world and one small forged shield boss at the foot of the screen,
// its tower over crossed swords cut into the steel and inlaid with gold. Pressed, it sinks and a
// slab of blackened, brushed steel rises from below: a raised bevelled rim with an engraved
// interlace along the top rail and a gilded crest cartouche, engraved foliate scrolls in the four
// corners, and a calm field inside:
//   - SKY: live (the real local time and weather, when the scene offers it) or set by hand with
//     an hour slider cut into the metal as a milled groove inlaid with gold;
//   - MAP: the real map laid over the ground (mapover.js), off or on, with how strongly;
//   - PLACE: the address field (locate.js makes it and passes it in as `place`);
//   - and at the foot, small, the map data's credits (OpenStreetMap's licence asks for them).
// Moving round is done on the picture itself (gestures.js), so there are no view buttons.
//
// Every engraved line is drawn as a cut: a dark groove, a thin catch-light on the lower right,
// and, where gilded, gold inside the groove. All marks are original. The metal is baked by
// tools/real/ui-metal.mjs; the slider mark, rail pattern and two OFL typefaces (Cinzel, EB
// Garamond) ship beside the scene in art/real/ui. Nothing is fetched from anywhere else. Styles go
// in as a constructed style sheet, which a strict page policy (no inline styles) still allows.

const BASE = (typeof window !== "undefined" && (window.TOWN_REAL_BASE || new URLSearchParams(location.search).get("real"))) || "/art/real/";
const U = (f) => `url("${BASE}ui/${f}")`;

const INK = "#ebe6da", GOLD = "#c9a964", METAL = `${U("metal.webp")} 0 0 / 192px`;
const CREDITS = "Map data © OpenStreetMap contributors · OpenMapTiles · OpenFreeMap · Heights: Mapzen / USGS";
const CUT = "0 -1px 0 rgba(0,0,0,0.95), 0 1px 0 rgba(255,232,190,0.2)";

const CSS = `
@font-face { font-family: "CS Caps"; src: ${U("fonts/cinzel-600.woff2")} format("woff2"); font-weight: 600; font-display: swap; }
@font-face { font-family: "CS Book"; src: ${U("fonts/eb-garamond-500.woff2")} format("woff2"); font-weight: 500; font-display: swap; }

.cs-vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* engraved strokes inside inline SVG */
.eng .e-hi, .eng .e-cut, .eng .e-au { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.eng .e-hi { stroke: rgba(255,232,190,0.26); stroke-width: var(--cw, 2px); transform: translate(0.55px, 0.65px); }
.eng .e-cut { stroke: #030405; stroke-width: var(--cw, 2px); }
.eng .e-au { stroke: currentColor; stroke-width: var(--aw, 0.9px); }
.eng .e-dot { fill: currentColor; stroke: #030405; stroke-width: 0.6px; }

/* the sigil */
.cs-tab { position: fixed; left: 50%; bottom: calc(28px + env(safe-area-inset-bottom)); z-index: 30; width: 60px; height: 68px; margin-left: -30px;
  padding: 0; border: 0; background: none; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; color: ${GOLD};
  filter: drop-shadow(0 3px 4px rgba(0,0,0,0.6)); transition: opacity 0.22s ease-out, transform 0.12s ease-out, filter 0.12s; }
.cs-tab svg { display: block; width: 100%; height: 100%; overflow: visible; }
.cs-tab .cs-rimhi { opacity: 0.5; transition: opacity 0.12s; }
.cs-tab.down { transform: translateY(2px) scale(0.965); filter: drop-shadow(0 1px 1px rgba(0,0,0,0.7)); color: #f0d48e; }
.cs-tab.down .cs-rimhi { opacity: 1; }
.cs-tab:focus-visible { outline: none; filter: drop-shadow(0 0 5px rgba(240,212,142,0.8)); }
.cs-tab.off { opacity: 0; pointer-events: none; transform: translateY(8px); }
.cs-glint { transform: translateX(-80px) skewX(-22deg); animation: cs-glint 11s ease-in-out 3s infinite; }
@keyframes cs-glint { 0%, 88% { transform: translateX(-80px) skewX(-22deg); } 97%, 100% { transform: translateX(90px) skewX(-22deg); } }

/* shade and panel */
.cs-shade { position: fixed; inset: 0; z-index: 31; pointer-events: none; opacity: 0; transition: opacity 0.26s ease-out;
  background: linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.4)); }
.cs-shade.on { opacity: 1; pointer-events: auto; }
.cs-sheet { position: fixed; left: 0; right: 0; bottom: 0; z-index: 32; max-width: 460px; margin: 0 auto; color: ${INK};
  font: 500 17px/1.3 "CS Book", "EB Garamond", Georgia, serif; -webkit-user-select: none; user-select: none;
  opacity: 0; visibility: hidden; transform: translateY(40px);
  transition: transform 0.28s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.24s ease-out, visibility 0s linear 0.28s; }
.cs-sheet.on { opacity: 1; visibility: visible; transform: none; transition: transform 0.28s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.22s ease-out, visibility 0s; }

/* the rim: raised, bevelled, lit from the upper left */
.cs-frame { position: relative; padding: 22px 10px calc(10px + env(safe-area-inset-bottom));
  background: ${U("rail.svg")} 0 6px / 20px 10px repeat-x,
    linear-gradient(180deg, rgba(255,236,205,0.16), rgba(255,236,205,0.03) 3px, rgba(0,0,0,0) 22px),
    linear-gradient(135deg, rgba(255,236,205,0.07), rgba(0,0,0,0.25)), ${METAL}, #1a1d22;
  box-shadow: inset 0 1px 0 rgba(255,240,215,0.42), inset 1px 0 0 rgba(255,240,215,0.16), inset -1px 0 0 rgba(0,0,0,0.7), 0 -6px 22px rgba(0,0,0,0.55); }
.cs-frame::before { content: ""; position: absolute; left: 0; right: 0; top: 20px; height: 1px; background: rgba(0,0,0,0.75); box-shadow: 0 1px 0 rgba(255,236,205,0.12); }
@media (min-width: 461px) { .cs-frame { border-radius: 3px 3px 0 0; } }

/* the field: sunk a step below the rim, with an engraved line round it */
.cs-plate { position: relative; padding: 30px 22px 22px;
  background: radial-gradient(120% 70% at 22% 0%, rgba(255,226,180,0.09), rgba(0,0,0,0) 55%),
    linear-gradient(112deg, rgba(0,0,0,0) 30%, rgba(255,240,220,0.035) 44%, rgba(0,0,0,0) 58%),
    radial-gradient(150% 120% at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.55)), ${METAL}, #121418;
  box-shadow: inset 1px 1px 0 rgba(0,0,0,0.9), inset 2px 3px 6px rgba(0,0,0,0.75), inset -1px -1px 0 rgba(255,236,205,0.14); }
.cs-plate::before { content: ""; position: absolute; inset: 7px; pointer-events: none;
  border: 1px solid rgba(0,0,0,0.85); box-shadow: 1px 1px 0 rgba(255,232,190,0.12), inset 1px 1px 0 rgba(255,232,190,0.08); }
.cs-orn { position: absolute; width: 58px; height: 58px; color: ${GOLD}; pointer-events: none; --cw: 1.7px; --aw: 0.75px; }
.cs-orn.tl { left: 9px; top: 9px; } .cs-orn.tr { right: 9px; top: 9px; transform: scaleX(-1); }
.cs-orn.bl { left: 9px; bottom: 9px; transform: scaleY(-1); } .cs-orn.br { right: 9px; bottom: 9px; transform: scale(-1, -1); }
.cs-crest { position: absolute; left: 50%; top: -6px; width: 64px; height: 70px; margin-left: -32px; color: ${GOLD}; pointer-events: none;
  filter: drop-shadow(0 3px 3px rgba(0,0,0,0.7)); }

.cs-head { position: relative; display: flex; align-items: center; justify-content: center; height: 40px; margin-top: 12px; }
.cs-title { margin: 0; font: 600 15px/1 "CS Caps", Georgia, serif; letter-spacing: 0.38em; text-indent: 0.38em; text-transform: uppercase; color: ${GOLD}; text-shadow: ${CUT}; }
.cs-close { position: absolute; right: 8px; top: -2px; width: 44px; height: 44px; padding: 0; border: 0; background: none; cursor: pointer; color: ${GOLD};
  -webkit-tap-highlight-color: transparent; display: grid; place-items: center; }
.cs-close svg { width: 30px; height: 30px; --cw: 2px; --aw: 0.9px; }
.cs-close:active { color: #f0d48e; }

/* engraved rule with gilded lozenge terminals */
.cs-rule { position: relative; height: 12px; margin: 6px 6px; }
.cs-rule::before { content: ""; position: absolute; left: 10px; right: 10px; top: 5px; height: 1px;
  background: linear-gradient(90deg, rgba(0,0,0,0.2), rgba(0,0,0,0.95) 12%, rgba(0,0,0,0.95) 88%, rgba(0,0,0,0.2));
  box-shadow: 0 1px 0 rgba(255,232,190,0.14); }
.cs-rule i { position: absolute; top: 2px; width: 7px; height: 7px; transform: rotate(45deg); background: linear-gradient(135deg, #e6c983, #8c6a2e);
  box-shadow: inset 1px 1px 0 rgba(0,0,0,0.7), 1px 1px 0 rgba(255,232,190,0.2); }
.cs-rule i:first-child { left: 0; } .cs-rule i:last-child { right: 0; }

/* rows */
.cs-row { padding: 4px 0 2px; }
.cs-rowhead { display: flex; align-items: center; gap: 12px; min-height: 48px; }
.cs-roundel { flex: none; width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; color: ${GOLD};
  background: radial-gradient(circle at 40% 35%, rgba(0,0,0,0.1), rgba(0,0,0,0.55)), ${METAL};
  box-shadow: inset 1px 2px 3px rgba(0,0,0,0.9), 0 1px 0 rgba(255,232,190,0.16), 0 0 0 1px rgba(0,0,0,0.6); --cw: 1.9px; --aw: 0.85px; }
.cs-roundel svg { width: 34px; height: 34px; overflow: visible; }
.cs-txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.cs-name { font: 600 12.5px/1 "CS Caps", Georgia, serif; letter-spacing: 0.24em; text-transform: uppercase; color: ${GOLD}; text-shadow: ${CUT}; }
.cs-val { font-size: 18px; line-height: 1.1; color: ${INK}; text-shadow: 0 -1px 0 rgba(0,0,0,0.85); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cs-val i { font-style: normal; color: #bfb8a8; }
.cs-val b { font: 600 12px/1 "CS Caps", Georgia, serif; letter-spacing: 0.18em; color: #d9bd7a; margin-right: 2px; }

/* LIVE / SET: two small raised plates in a sunk slot */
.cs-seg { flex: none; display: flex; padding: 3px; border-radius: 4px; background: rgba(0,0,0,0.45);
  box-shadow: inset 1px 1px 3px rgba(0,0,0,0.9), 0 1px 0 rgba(255,232,190,0.14); }
.cs-seg[hidden] { display: none; }
.cs-seg button { min-width: 46px; height: 38px; margin: 0; padding: 0 8px; border: 0; border-radius: 3px; cursor: pointer; background: transparent; color: #8d8574;
  font: 600 11.5px/1 "CS Caps", Georgia, serif; letter-spacing: 0.18em; text-indent: 0.18em; text-shadow: ${CUT}; -webkit-tap-highlight-color: transparent; }
.cs-seg button.on { color: #f0d48e; background: linear-gradient(180deg, rgba(255,236,205,0.1), rgba(0,0,0,0.2)), ${METAL};
  box-shadow: inset 1px 1px 0 rgba(255,240,215,0.28), inset -1px -1px 0 rgba(0,0,0,0.8), 0 1px 2px rgba(0,0,0,0.7); }

/* the hour: a milled groove with gilded fill */
.cs-track { display: flex; align-items: center; gap: 4px; margin: 2px -6px 0; }
.cs-track[hidden] { display: none; }
.cs-haze { flex-wrap: wrap; margin-top: 10px; }
.cs-hazelab { width: 100%; padding: 0 8px 2px; font: 600 10px/1.2 "CS Caps", Georgia, serif; letter-spacing: 0.2em; text-transform: uppercase; color: ${GOLD}; opacity: .8; }
.cs-haze .cs-slide { flex: 1; }
.cs-end { flex: none; width: 22px; height: 22px; color: ${GOLD}; --cw: 1.7px; --aw: 0.75px; }
.cs-slide { position: relative; flex: 1; height: 44px; --p: 0.5; }
.cs-groove { position: absolute; left: 22px; right: 22px; top: 50%; height: 8px; margin-top: -4px; border-radius: 4px; background: #07080a;
  box-shadow: inset 0 2px 3px rgba(0,0,0,1), inset 0 -1px 0 rgba(255,232,190,0.1), 0 1px 0 rgba(255,232,190,0.18), 0 -1px 0 rgba(0,0,0,0.6); }
.cs-groove::after { content: ""; position: absolute; left: 0; right: -1px; top: 13px; height: 5px;
  background: linear-gradient(90deg, transparent calc(100% - 3px), rgba(0,0,0,0.95) calc(100% - 3px) calc(100% - 2px), rgba(255,232,190,0.16) calc(100% - 2px) calc(100% - 1px), transparent calc(100% - 1px)),
    repeating-linear-gradient(90deg, rgba(0,0,0,0.95) 0 1px, rgba(255,232,190,0.16) 1px 2px, transparent 2px 12.5%); }
.cs-fill { position: absolute; left: 2px; top: 2px; bottom: 2px; width: calc(var(--p) * (100% - 4px)); border-radius: 2px;
  background: linear-gradient(180deg, #8a6a2c, #e2c47e 45%, #a7843f); box-shadow: inset 0 1px 0 rgba(0,0,0,0.6); }
.cs-range { position: absolute; left: 0; top: 0; width: 100%; height: 44px; margin: 0; padding: 0; background: transparent;
  -webkit-appearance: none; appearance: none; cursor: pointer; touch-action: pan-y; -webkit-tap-highlight-color: transparent; }
.cs-range:focus { outline: none; }
.cs-range::-webkit-slider-runnable-track { height: 44px; background: transparent; border: 0; }
.cs-range::-moz-range-track { height: 44px; background: transparent; border: 0; }
.cs-range::-webkit-slider-thumb { -webkit-appearance: none; width: 44px; height: 44px; border: 0; background: ${U("thumb.svg")} center / 44px 44px no-repeat; transition: transform 0.12s ease-out; }
.cs-range::-moz-range-thumb { width: 44px; height: 44px; border: 0; background: ${U("thumb.svg")} center / 44px 44px no-repeat; }
.cs-range:active::-webkit-slider-thumb, .cs-range:focus-visible::-webkit-slider-thumb { transform: scale(1.18); }

/* the ring: presets, then metal, runes and glow, folded away until asked for */
.cs-ringx { display: flex; flex-direction: column; gap: 8px; margin: 6px 0 4px; }
.cs-ringx[hidden] { display: none; }
.cs-ringx .cs-seg { flex-wrap: wrap; align-self: stretch; }
.cs-ringx .cs-seg button { flex: 1; min-width: 0; padding: 0 4px; letter-spacing: 0.1em; text-indent: 0.1em; font-size: 10.5px; }
.cs-ringlab { padding: 0 8px; font: 600 10px/1.2 "CS Caps", Georgia, serif; letter-spacing: 0.2em; text-transform: uppercase; color: ${GOLD}; opacity: .8; }
.cs-glows { display: flex; gap: 10px; padding: 2px 8px; }
.cs-glows button { width: 34px; height: 34px; border-radius: 50%; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent;
  box-shadow: inset 1px 2px 3px rgba(0,0,0,0.8), 0 0 0 1px rgba(0,0,0,0.7), 0 1px 0 rgba(255,232,190,0.16); }
.cs-glows button.on { box-shadow: inset 1px 2px 3px rgba(0,0,0,0.6), 0 0 0 2px #f0d48e, 0 0 10px var(--g); }
/* credits: the map's sources, small, at the foot of the panel (the licence asks for them) */
.cs-credit { margin: 10px 4px 0; font: 500 12px/1.35 "CS Book", "EB Garamond", Georgia, serif; color: #8d8574; text-align: center; text-shadow: 0 -1px 0 rgba(0,0,0,0.85); }
/* the page's own map-data line at the screen's foot: the panel carries it in Your Territory */
.credit { display: none !important; }
/* the round buttons stand aside while the panel is up (they would sit over its foot) */
.cs-open .ed-btn, .cs-open .ed-round { visibility: hidden; }

.cs-seg button:focus-visible { outline: 1px solid #f0d48e; outline-offset: 1px; }
.cs-place:empty { display: none; }
.cs-row[hidden], .cs-rule[hidden] { display: none; }

@media (prefers-reduced-motion: reduce) {
  .cs-sheet, .cs-sheet.on { transform: none; }
  .cs-sheet { transition: opacity 0.15s, visibility 0s linear 0.15s; } .cs-sheet.on { transition: opacity 0.15s, visibility 0s; }
  .cs-tab, .cs-tab.off { transform: none; }
  .cs-glint { animation: none; }
}
`;

function addStyles() {
  try {
    const s = new CSSStyleSheet();
    s.replaceSync(CSS);
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, s];
  } catch {
    const el = document.createElement("style"); el.textContent = CSS; document.head.appendChild(el);
  }
}

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const svg = (markup) => { const t = document.createElement("template"); t.innerHTML = markup.trim().replace(/>\s+</g, "><"); return t.content.firstChild; };
/// One engraved cut: catch-light, groove, gold inlay.
const cut = (d, cls = "") => `<path class="e-hi ${cls}" d="${d}"/><path class="e-cut ${cls}" d="${d}"/><path class="e-au ${cls}" d="${d}"/>`;
const eng = (inner, box = 24) => `<svg class="eng" viewBox="0 0 ${box} ${box}" aria-hidden="true">${inner}</svg>`;

// ---- marks ----

// Foliate scroll for the top-left corner (mirrored into the others).
const ORN = eng([
  "M5 56C5 35 8 19 19 11C28 5 41 4 56 5",
  "M19 11C25 17 25 26 18.5 27C13.5 28 11.5 23 14.5 20.5C16.5 18.8 19.5 19.8 19.5 22",
  "M8.5 35C14.5 33 19 37 17.5 44C13 42.5 9.8 39.6 8.5 35Z",
  "M35 6.5C34 12.5 38 16.5 44.5 15.5C42.8 11.5 39.6 8.5 35 6.5Z",
  "M5 56C9 50 10 47 9.5 44M56 5C50 9 47 10 44 9.5",
].map((d) => cut(d)).join("") + `<circle class="e-dot" cx="27.5" cy="16" r="1.3"/><circle class="e-dot" cx="13.5" cy="30.5" r="1.3"/>`, 58);

const TOWER = [
  "M15 15L41 45M41 15L15 45", "M37.6 46.6L44.6 39.6M18.4 46.6L11.4 39.6",
  "M22 45V25.5H20V19.5H23.4V22H26.2V19.5H29.8V22H32.6V19.5H36V25.5H34V45Z",
  "M20 25.5H36M25.6 45V40.4A2.4 2.4 0 0 1 30.4 40.4V45M28 29.5V33.5",
];

/// A forged shield boss: chamfered rim lit from the upper left, sunk field, engraved gilded emblem.
const shield = (id, w, h, glint) => {
  const S = "M4 4H52V27C52 45 40 55 28 61C16 55 4 45 4 27Z";
  const I = "M9 9H47V27C47 41.5 37.5 50 28 55.3C18.5 50 9 41.5 9 27Z";
  return `<svg class="eng" viewBox="0 0 56 64" width="${w}" height="${h}" aria-hidden="true"><defs>
  <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8e8f91"/><stop offset="0.35" stop-color="#3a3d43"/><stop offset="1" stop-color="#0e0f12"/></linearGradient>
  <linearGradient id="${id}f" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#23272e"/><stop offset="1" stop-color="#0b0c0f"/></linearGradient>
  <radialGradient id="${id}p" cx="0.5" cy="0.45" r="0.6"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0f06" stop-opacity="0.65"/></radialGradient>
  <pattern id="${id}m" width="96" height="96" patternUnits="userSpaceOnUse"><image href="${BASE}ui/metal.webp" width="96" height="96"/></pattern>
  <clipPath id="${id}c"><path d="${S}"/></clipPath></defs>
  <path d="${S}" fill="url(#${id}r)" stroke="#050607" stroke-width="1"/>
  <path d="${S}" fill="url(#${id}m)" opacity="0.45"/>
  <path class="cs-rimhi" d="M4.6 27V4.6H51.4" fill="none" stroke="#f3e6cc" stroke-width="0.9"/>
  <path d="${I}" fill="url(#${id}f)"/><path d="${I}" fill="url(#${id}m)" opacity="0.6"/>
  <path d="${I}" fill="none" stroke="#000" stroke-width="1.4" stroke-opacity="0.9"/>
  <path d="M47.6 27C47.6 42 38 50.6 28 56" fill="none" stroke="#f3e6cc" stroke-opacity="0.22" stroke-width="0.8"/>
  <g class="cs-em">${TOWER.map((d) => cut(d)).join("")}</g>
  <path d="${I}" fill="url(#${id}p)"/>
  ${glint ? `<g clip-path="url(#${id}c)"><rect class="cs-glint" x="18" y="-6" width="9" height="80" fill="#fff4dc" opacity="0.16"/></g>` : ""}
</svg>`;
};

const CLOSE = eng(`<circle cx="12" cy="12" r="10.5" class="e-cut"/>` + cut("M8 8L16 16M16 8L8 16"));

// Sky roundel: horizon, a dotted arc, the sun on it (moved by the hour), a cloud when it's grey.
const SKY = eng(`${cut("M2 19H22")}<path class="e-cut" d="M4 19A8 8 0 0 1 20 19" stroke-dasharray="0.8 2.2"/>
  <g class="cs-sun">${cut("M0 -2.8A2.8 2.8 0 1 1 0 2.8A2.8 2.8 0 1 1 0 -2.8")}</g>
  <g class="cs-cloud">${cut("M8 16.5H17.5A2.6 2.6 0 0 0 17 11.4A3.6 3.6 0 0 0 10.2 12A2.3 2.3 0 0 0 8 16.5Z")}</g>`);
// Map roundel: a folded sheet with a road across it.
const MAPI = eng(cut("M3.5 6.5L9 4.5L15 6.5L20.5 4.5V17.5L15 19.5L9 17.5L3.5 19.5Z") + cut("M9 4.5V17.5M15 6.5V19.5") + `<path class="e-cut" d="M5 15C9 13 12 11.5 19 9" stroke-dasharray="1.2 1.6"/>`);
// Ring roundel: a band seen a little from above, with cut marks round it.
const RINGI = eng(cut("M12 7.5C17.5 7.5 21 9.6 21 12.2C21 14.8 17.5 16.9 12 16.9C6.5 16.9 3 14.8 3 12.2C3 9.6 6.5 7.5 12 7.5Z") + cut("M12 10C15.4 10 17.4 11 17.4 12.2C17.4 13.4 15.4 14.4 12 14.4C8.6 14.4 6.6 13.4 6.6 12.2C6.6 11 8.6 10 12 10Z") + `<path class="e-cut" d="M5.2 10.4L6 11.4M9 8.4L9.3 9.6M15 8.4L14.7 9.6M18.8 10.4L18 11.4M8.2 15.9L8.6 14.7M15.8 15.9L15.4 14.7"/>`);
const FAINT = eng(cut("M12 5A7 7 0 1 1 12 19A7 7 0 1 1 12 5"));
const FULL = eng(cut("M12 5A7 7 0 1 1 12 19A7 7 0 1 1 12 5") + `<path d="M12 7.5A4.5 4.5 0 1 1 12 16.5A4.5 4.5 0 1 1 12 7.5Z" fill="currentColor" stroke="#030405" stroke-width="0.6"/>`);
const LOW = eng(cut("M3 15H21") + cut("M7 15A5 5 0 0 1 17 15"));
const HIGH = eng(cut("M12 8.5A3.5 3.5 0 1 1 12 15.5A3.5 3.5 0 1 1 12 8.5") + cut("M12 3V5M12 19V21M3 12H5M19 12H21M5.6 5.6L7 7M17 17L18.4 18.4M5.6 18.4L7 17M17 7L18.4 5.6"));

/// Hours shown for a sun height (degrees): a rough late-summer evening, for the label only.
const hourOf = (deg) => {
  const h = 20.5 - (deg / 50) * 6.5, hh = Math.floor(h), mm = Math.round((h - hh) * 4) * 15;
  const H = mm === 60 ? hh + 1 : hh, M = mm === 60 ? 0 : mm;
  const word = deg < 8 ? "near sunset" : deg < 25 ? "evening" : deg < 40 ? "afternoon" : "midday";
  return [`${((H + 11) % 12) + 1}:${String(M).padStart(2, "0")}`, word];
};
const clock = (t) => {
  let h, m;
  if (typeof t === "number") { h = Math.floor(t / 60) % 24; m = Math.floor(t % 60); } else { const d = new Date(t ?? Date.now()); h = d.getHours(); m = d.getMinutes(); }
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};
const weatherWord = (w = {}) => {
  const r = w.rain ?? 0;
  switch (w.state) {
    case "clear": return "clear";
    case "partly": return "partly cloudy";
    case "overcast": return "overcast";
    case "fog": return "fog";
    case "drizzle": return "drizzle";
    case "rain": return r > 0.7 ? "heavy rain" : r < 0.3 ? "light rain" : "rain";
    case "storm": return "thunderstorm";
    case "snow": return "snow";
    default: return "";
  }
};

export function makeSheet({ onSun, onDay = null, dayFrac = null, haze = 1, onHaze = null, sun = 22, place = null, map = null, ring = null }) {
  addStyles();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const api = () => (typeof window !== "undefined" ? window.__corner : null);

  const tab = el("button", "cs-tab");
  tab.setAttribute("aria-haspopup", "dialog"); tab.setAttribute("aria-label", "Your Territory: sky, map and place");
  tab.append(svg(shield("sgA", 60, 68, !still)), el("span", "cs-vh", "Your Territory"));

  const shade = el("div", "cs-shade");
  const sheet = el("div", "cs-sheet");
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "Your Territory");
  const frame = el("div", "cs-frame"), plate = el("div", "cs-plate");
  for (const c of ["tl", "tr"]) { const o = svg(ORN); o.classList.add("cs-orn", c); plate.append(o); }
  const crest = svg(shield("sgB", 64, 70, false)); crest.classList.add("cs-crest");

  const head = el("div", "cs-head");
  const close = el("button", "cs-close"); close.setAttribute("aria-label", "Close"); close.append(svg(CLOSE));
  head.append(el("h2", "cs-title", "Your Territory"), close);
  const rule = () => { const r = el("div", "cs-rule"); r.append(el("i"), el("i")); return r; };

  // ---- sky ----
  const sky = el("div", "cs-row"), sh = el("div", "cs-rowhead"), roundel = el("div", "cs-roundel"), skyIcon = svg(SKY);
  roundel.append(skyIcon);
  const sunG = skyIcon.querySelector(".cs-sun"), cloudG = skyIcon.querySelector(".cs-cloud");
  const txt = el("div", "cs-txt"), val = el("div", "cs-val");
  txt.append(el("span", "cs-name", "Sky"), val);
  const seg = el("div", "cs-seg"), bLive = el("button", "", "Live"), bSet = el("button", "", "Set");
  bLive.setAttribute("aria-label", "Live sky: real local time and weather"); bSet.setAttribute("aria-label", "Set the hour by hand");
  seg.append(bLive, bSet); seg.hidden = true;
  sh.append(roundel, txt, seg);

  const track = el("div", "cs-track"), slide = el("div", "cs-slide"), groove = el("div", "cs-groove"); groove.append(el("div", "cs-fill"));
  // with onDay the slider runs along today's real sun path: 0 just before sunrise, 1000 just after sunset
  const byDay = typeof onDay === "function";
  const input = el("input", "cs-range");
  Object.assign(input, byDay ? { type: "range", min: 0, max: 1000, step: 1, value: Math.round((dayFrac ? dayFrac() : 0.5) * 1000) } : { type: "range", min: 4, max: 50, step: 1, value: sun });
  input.setAttribute("aria-label", byDay ? "Time of day, sunrise to sunset" : "Hour");
  let handT = null, handEl = 20;
  slide.append(groove, input);
  const lo = svg(LOW), hi = svg(HIGH); lo.classList.add("cs-end"); hi.classList.add("cs-end");
  track.append(lo, slide, hi);
  sky.append(sh, track);
  // the air: how much mist and haze, by hand (also with the live sky)
  if (typeof onHaze === "function") {
    const hz = el("div", "cs-track cs-haze"), hs = el("div", "cs-slide"), hg = el("div", "cs-groove"); hg.append(el("div", "cs-fill"));
    const hi2 = el("input", "cs-range"); Object.assign(hi2, { type: "range", min: 0, max: 200, step: 1, value: Math.round(haze * 100) });
    hi2.setAttribute("aria-label", "Mist and haze");
    const lab = el("div", "cs-hazelab");
    const showHaze = () => { const v = +hi2.value; hs.style.setProperty("--p", (v / 200).toFixed(4)); lab.textContent = v < 15 ? "Haze · clear air" : v > 150 ? "Haze · thick mist" : `Haze · ${v}%`; hi2.setAttribute("aria-valuetext", lab.textContent); };
    hi2.addEventListener("input", () => { showHaze(); onHaze(+hi2.value / 100); });
    hs.append(hg, hi2); hz.append(lab, hs); sky.append(hz); showHaze();
  }

  const placeSun = (el) => {
    const a = Math.max(0, Math.min(1, el / 50)) * Math.PI / 2;
    sunG.setAttribute("transform", `translate(${(12 + 8 * Math.cos(a)).toFixed(2)} ${(19 - 8 * Math.sin(a)).toFixed(2)})`);
  };
  let mode = "set"; // "live" when the scene's live sky is on
  const showSet = () => {
    if (byDay) {
      const f = +input.value / 1000;
      const word = f < 0.04 ? "sunrise" : f > 0.96 ? "sunset" : f < 0.3 ? "morning" : f < 0.6 ? "midday" : f < 0.85 ? "afternoon" : "evening";
      const a = handT != null ? clock(handT) : "";
      val.replaceChildren(document.createTextNode(`${a} `), el("i", "", word));
      slide.style.setProperty("--p", f.toFixed(4));
      input.setAttribute("aria-valuetext", `${a} ${word}`);
      placeSun(handEl); cloudG.style.display = "none";
      return;
    }
    const v = +input.value, [a, b] = hourOf(v);
    val.replaceChildren(document.createTextNode(`${a} `), el("i", "", b));
    slide.style.setProperty("--p", ((v - 4) / 46).toFixed(4));
    input.setAttribute("aria-valuetext", `${a} ${b}`);
    placeSun(v); cloudG.style.display = "none";
  };
  const refreshSky = () => {
    const A = api(), has = !!(A && typeof A.live === "function");
    seg.hidden = !has;
    let L = null;
    if (has) { try { L = A.live(); } catch { L = null; } }
    mode = L && L.on ? "live" : "set";
    bLive.classList.toggle("on", mode === "live"); bSet.classList.toggle("on", mode === "set");
    bLive.setAttribute("aria-pressed", mode === "live"); bSet.setAttribute("aria-pressed", mode === "set");
    track.hidden = mode === "live";
    if (mode === "live") {
      const w = weatherWord(L.weather);
      val.replaceChildren(document.createTextNode(clock(L.time)), el("i", "", w ? ` · ${w}` : ""));
      placeSun(L.sun && Number.isFinite(L.sun.el) ? L.sun.el : 20);
      const grey = L.weather && (L.weather.cloud ?? 0) > 0.55;
      cloudG.style.display = grey ? "" : "none";
    } else {
      if (byDay) { if (document.activeElement !== input && dayFrac) input.value = Math.round(dayFrac() * 1000); }
      else if (L && L.sun && Number.isFinite(L.sun.el) && document.activeElement !== input) input.value = Math.max(4, Math.min(50, Math.round(L.sun.el)));
      showSet();
    }
  };
  input.addEventListener("input", () => {
    const A = api();
    if (mode === "live" && A && typeof A.live === "function") { try { A.live(false); } catch {} mode = "set"; bLive.classList.remove("on"); bSet.classList.add("on"); }
    if (byDay) { const r = onDay(+input.value / 1000); if (r) { handT = r.time; handEl = r.el; } showSet(); return; }
    showSet(); onSun && onSun(+input.value);
  });
  bLive.addEventListener("click", () => { const A = api(); if (A && A.live) { try { A.live(true); } catch {} } refreshSky(); });
  bSet.addEventListener("click", () => { const A = api(); if (A && A.live) { try { A.live(false); } catch {} } refreshSky(); });
  showSet();

  // ---- the real map over the ground (mapover.js), when the scene offers it: off/on and how strong ----
  const mapRow = el("div", "cs-row"), mapRule = rule();
  let refreshMap = () => {};
  if (map) {
    const mh = el("div", "cs-rowhead"), mr = el("div", "cs-roundel"), mt = el("div", "cs-txt"), mv = el("div", "cs-val");
    mr.append(svg(MAPI)); mt.append(el("span", "cs-name", "Map"), mv);
    const mseg = el("div", "cs-seg"), mOff = el("button", "", "Off"), mOn = el("button", "", "On");
    mOff.setAttribute("aria-label", "Real map off"); mOn.setAttribute("aria-label", "Lay the real map over the ground");
    mseg.append(mOff, mOn); mh.append(mr, mt, mseg);
    const mtrack = el("div", "cs-track"), mslide = el("div", "cs-slide"), mgroove = el("div", "cs-groove"); mgroove.append(el("div", "cs-fill"));
    const mop = el("input", "cs-range"); Object.assign(mop, { type: "range", min: 15, max: 100, step: 5, value: 70 });
    mop.setAttribute("aria-label", "How strongly the map shows");
    mslide.append(mgroove, mop);
    const f0 = svg(FAINT), f1 = svg(FULL); f0.classList.add("cs-end"); f1.classList.add("cs-end");
    mtrack.append(f0, mslide, f1);
    mapRow.append(mh, mtrack);
    refreshMap = () => {
      const st = map.get();
      mOn.classList.toggle("on", st.on); mOff.classList.toggle("on", !st.on);
      mOn.setAttribute("aria-pressed", st.on); mOff.setAttribute("aria-pressed", !st.on);
      mtrack.hidden = !st.on;
      if (document.activeElement !== mop) mop.value = Math.round(st.opacity * 100);
      mslide.style.setProperty("--p", ((+mop.value - 15) / 85).toFixed(4));
      mop.setAttribute("aria-valuetext", `${mop.value} percent`);
      mv.replaceChildren(document.createTextNode(st.on ? "Real map " : "Hidden"), el("i", "", st.on ? `${mop.value}%` : ""));
    };
    mOn.addEventListener("click", () => { map.set(true); refreshMap(); });
    mOff.addEventListener("click", () => { map.set(false); refreshMap(); });
    mop.addEventListener("input", () => { map.set(true, +mop.value / 100); refreshMap(); });
  }
  mapRow.hidden = mapRule.hidden = !map;

  // ---- your ring (marker.js, ring.js): a preset, or its metal, runes and glow, kept on the device ----
  const ringRow = el("div", "cs-row"), ringRule = rule();
  let refreshRing = () => {};
  if (ring) {
    const rh = el("div", "cs-rowhead"), rr = el("div", "cs-roundel"), rt = el("div", "cs-txt"), rv = el("div", "cs-val");
    rr.append(svg(RINGI)); rt.append(el("span", "cs-name", "Your ring"), rv);
    const rseg = el("div", "cs-seg"), rEdit = el("button", "", "Change");
    rEdit.setAttribute("aria-label", "Change your ring"); rEdit.setAttribute("aria-expanded", "false"); rseg.append(rEdit); rh.append(rr, rt, rseg);
    const box = el("div", "cs-ringx"); box.hidden = true;
    const P = ring.presets || {};
    const MATN = { bronze: "Bronze", iron: "Iron", stone: "Stone", verdigris: "Green" }, RUNN = { stave: "Staves", whorl: "Whorls", knot: "Knots" };
    const GLOWC = { amber: "#ffb04a", ember: "#ff5a2a", moon: "#9fd0ff", spirit: "#7dffc0", violet: "#b98cff" };
    const segOf = (label, opts, key) => {
      const lab = el("div", "cs-ringlab", label), sg = el("div", "cs-seg"), bs = {};
      for (const [k, n] of Object.entries(opts)) { const b = el("button", "", n); b.addEventListener("click", () => { ring.set(key ? { [key]: k } : { ...P[k] }); refreshRing(); }); bs[k] = b; sg.append(b); }
      box.append(lab, sg); return bs;
    };
    const bPre = segOf("Rings", Object.fromEntries(Object.entries(P).map(([k, p]) => [k, p.name])), null);
    const bMat = segOf("Metal", MATN, "mat"), bRun = segOf("Runes", RUNN, "glyph");
    const glab = el("div", "cs-ringlab", "Glow"), gw = el("div", "cs-glows"), bGlow = {};
    for (const [k, c] of Object.entries(GLOWC)) { const b = el("button"); b.style.background = `radial-gradient(circle at 40% 35%, #fff8, ${c} 45%, #000a)`; b.style.setProperty("--g", c); b.setAttribute("aria-label", "Glow " + k); b.addEventListener("click", () => { ring.set({ glow: k }); refreshRing(); }); bGlow[k] = b; gw.append(b); }
    box.append(glab, gw);
    ringRow.append(rh, box);
    rEdit.addEventListener("click", () => { box.hidden = !box.hidden; rEdit.classList.toggle("on", !box.hidden); rEdit.setAttribute("aria-expanded", String(!box.hidden)); });
    refreshRing = () => {
      const r = ring.get(), pk = Object.keys(P).find((k) => { const p = P[k]; return p.mat === r.mat && p.glyph === r.glyph && p.glow === r.glow && p.band === r.band; });
      rv.replaceChildren(document.createTextNode(pk ? P[pk].name + " " : "Your own "), el("i", "", `${MATN[r.mat] || ""} · ${(RUNN[r.glyph] || "").toLowerCase()}`));
      for (const [k, b] of Object.entries(bPre)) { b.classList.toggle("on", k === pk); b.setAttribute("aria-pressed", String(k === pk)); }
      for (const [k, b] of Object.entries(bMat)) { b.classList.toggle("on", k === r.mat); b.setAttribute("aria-pressed", String(k === r.mat)); }
      for (const [k, b] of Object.entries(bRun)) { b.classList.toggle("on", k === r.glyph); b.setAttribute("aria-pressed", String(k === r.glyph)); }
      for (const [k, b] of Object.entries(bGlow)) { b.classList.toggle("on", k === r.glow); b.setAttribute("aria-pressed", String(k === r.glow)); }
    };
  }
  ringRow.hidden = ringRule.hidden = !ring;

  // ---- the place: the address field, when the page gives one ----
  const placeRow = el("div", "cs-row cs-place");
  if (place) placeRow.append(place);
  const placeRule = rule(); placeRule.hidden = !place;

  const credit = el("p", "cs-credit", CREDITS);
  plate.append(head, rule(), sky, mapRule, mapRow, ringRule, ringRow, placeRule, placeRow, credit);
  frame.append(plate, crest);
  sheet.append(frame);
  document.body.append(shade, sheet, tab);

  let isOpen = false, poll = 0;
  function open(on = !isOpen) {
    isOpen = !!on;
    sheet.classList.toggle("on", isOpen); shade.classList.toggle("on", isOpen);
    tab.classList.toggle("off", isOpen);
    document.body.classList.toggle("cs-open", isOpen);
    clearInterval(poll); poll = 0;
    if (isOpen) { refreshSky(); refreshMap(); refreshRing(); poll = setInterval(() => { if (mode === "live") refreshSky(); }, 4000); }
    return isOpen;
  }
  tab.addEventListener("pointerdown", () => tab.classList.add("down"));
  const up = () => tab.classList.remove("down");
  tab.addEventListener("pointerup", up); tab.addEventListener("pointerleave", up); tab.addEventListener("pointercancel", up);
  tab.addEventListener("click", () => { up(); open(true); });
  close.addEventListener("click", () => open(false));
  shade.addEventListener("click", () => open(false));
  const esc = (e) => { if (e.key === "Escape") open(false); };
  addEventListener("keydown", esc);
  /// Remove the tab and panel (a new territory makes its own); the place field is left to its maker.
  function destroy() { clearInterval(poll); document.body.classList.remove("cs-open"); removeEventListener("keydown", esc); place?.remove(); shade.remove(); sheet.remove(); tab.remove(); }
  return { open, destroy };
}
