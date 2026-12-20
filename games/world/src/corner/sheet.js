// The corner's only control and its war table.
//
// Closed, the screen shows the world and one forged iron shield at the foot of the screen: the
// two teams' colours parted down the middle, a gold tower over crossed swords. Pressed, it sinks
// with a burst of sparks and an iron-bound oak board slams up from below. On the board: the hour
// (a sun-and-moon dial turning behind an iron horizon, and an iron groove with a sword-pommel
// knob), the wind (a pennant that hangs limp in still air and streams and snaps in a gale), and
// three iron-and-leather buttons: back to the first view, a look straight down, the whole town.
//
// All art is drawn here (inline SVG and CSS) or ships beside the scene in art/real/ui: hammered
// iron, parchment and leather drawn from noise, oak boards from a CC0 photograph, the pommel, and
// two OFL typefaces (Pirata One for inscriptions, EB Garamond for reading). Nothing is fetched
// from anywhere else. Styles go in as a constructed style sheet, which a strict page policy (no
// inline styles) still allows; older engines get a <style> element instead.

const BASE = (typeof window !== "undefined" && (window.TOWN_REAL_BASE || new URLSearchParams(location.search).get("real"))) || "/art/real/";
const U = (f) => `url("${BASE}ui/${f}")`;

const RIVET = "radial-gradient(circle, #efe6d2 0 0.8px, #a39d93 1.4px, #4a4743 2.6px, rgba(0,0,0,0.75) 3.3px, transparent 3.9px)";

const CSS = `
@font-face { font-family: "CS Inscription"; src: ${U("fonts/pirata-one.woff2")} format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "CS Book"; src: ${U("fonts/eb-garamond-500.woff2")} format("woff2"); font-weight: 500; font-display: swap; }

.cs-vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* the crest */
.cs-tab { position: fixed; left: 50%; bottom: calc(32px + env(safe-area-inset-bottom)); z-index: 30; width: 74px; height: 86px;
  margin-left: -37px; padding: 0; border: 0; background: none; cursor: pointer; -webkit-tap-highlight-color: transparent;
  filter: drop-shadow(0 7px 7px rgba(8,5,2,0.6)) drop-shadow(0 0 1px rgba(0,0,0,0.8));
  transition: transform 0.09s ease-out, filter 0.09s ease-out, opacity 0.2s; touch-action: manipulation; }
.cs-tab svg { display: block; width: 100%; height: 100%; overflow: visible; }
.cs-tab.down { transform: translateY(4px) scale(0.94); filter: drop-shadow(0 2px 2px rgba(8,5,2,0.7)) brightness(0.82); }
.cs-tab.off { opacity: 0; pointer-events: none; transform: translateY(20px) scale(0.9); }
.cs-tab:focus-visible { outline: none; filter: drop-shadow(0 0 6px rgba(255,190,80,0.9)) drop-shadow(0 7px 7px rgba(8,5,2,0.6)); }
.cs-sheen { transform: translateX(-90px) skewX(-20deg); animation: cs-sheen 7s ease-in-out 2s infinite; }
@keyframes cs-sheen { 0%, 82% { transform: translateX(-90px) skewX(-20deg); } 96%, 100% { transform: translateX(110px) skewX(-20deg); } }
.cs-sparks { position: absolute; left: 50%; top: 42%; width: 0; height: 0; pointer-events: none; }
.cs-sparks i { position: absolute; left: -3px; top: -3px; width: 6px; height: 6px; border-radius: 50%; opacity: 0;
  background: radial-gradient(circle, #fffbe0 0 30%, #ffb43a 55%, rgba(255,110,20,0) 72%); }
.cs-tab.clank .cs-sparks i { animation: cs-spark 0.5s cubic-bezier(0.1, 0.7, 0.3, 1) forwards; }
.cs-sparks i:nth-child(1) { --dx: -44px; --dy: -30px; } .cs-sparks i:nth-child(2) { --dx: 46px; --dy: -24px; }
.cs-sparks i:nth-child(3) { --dx: -36px; --dy: 18px; animation-delay: 0.02s; } .cs-sparks i:nth-child(4) { --dx: 40px; --dy: 22px; animation-delay: 0.03s; }
.cs-sparks i:nth-child(5) { --dx: -10px; --dy: -52px; } .cs-sparks i:nth-child(6) { --dx: 16px; --dy: -48px; animation-delay: 0.04s; }
.cs-sparks i:nth-child(7) { --dx: -54px; --dy: -6px; animation-delay: 0.01s; } .cs-sparks i:nth-child(8) { --dx: 56px; --dy: -2px; animation-delay: 0.02s; }
@keyframes cs-spark { 0% { opacity: 1; transform: translate(0,0) scale(1.4); } 70% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--dx), calc(var(--dy) + 14px)) scale(0.4); } }

/* the shade behind the board */
.cs-shade { position: fixed; inset: 0; z-index: 31; pointer-events: none; opacity: 0; transition: opacity 0.25s;
  background: radial-gradient(120% 80% at 50% 100%, rgba(30,14,4,0.55), rgba(10,6,3,0.2) 70%); }
.cs-shade.on { opacity: 1; pointer-events: auto; }

/* the board: an iron frame round oak boards */
.cs-sheet { position: fixed; left: 0; right: 0; bottom: 0; z-index: 32; max-width: 460px; margin: 0 auto;
  transform: translateY(calc(100% + 40px)); transition: transform 0.24s cubic-bezier(0.5, 0, 0.9, 0.5);
  filter: drop-shadow(0 -8px 18px rgba(0,0,0,0.6)); color: #2a1a0c;
  font: 500 16px/1.25 "CS Book", "EB Garamond", "Iowan Old Style", Palatino, Georgia, serif; -webkit-user-select: none; user-select: none; }
.cs-sheet.on { transform: translateY(0); animation: cs-slam 0.46s cubic-bezier(0.55, 0, 1, 0.6) both; }
@keyframes cs-slam {
  0% { transform: translateY(calc(100% + 40px)); }
  64% { transform: translateY(0); animation-timing-function: cubic-bezier(0.2, 0.8, 0.3, 1); }
  74% { transform: translateY(5px) scaleY(0.985); }
  86% { transform: translateY(-2px); }
  100% { transform: translateY(0); } }
.cs-frame { position: relative; padding: 0 9px calc(10px + env(safe-area-inset-bottom));
  clip-path: polygon(0 16px, 16px 0, 31% 0, calc(31% + 5px) 2px, calc(31% + 11px) 0, 72% 0, calc(72% + 3px) 2.5px, calc(72% + 7px) 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%);
  background: ${RIVET} 22px 4px / 46px 10px repeat-x,
    linear-gradient(180deg, rgba(255,214,160,0.28) 0, rgba(255,214,160,0.06) 3px, rgba(0,0,0,0) 40px, rgba(0,0,0,0.38) 100%),
    ${U("iron.webp")} 0 0 / 128px, #2f3135;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.7), inset 0 2px 0 rgba(255,232,196,0.35); }
.cs-head { position: relative; height: 54px; display: flex; align-items: center; justify-content: center; }
.cs-title { margin: 0; font: 400 31px/1 "CS Inscription", "UnifrakturCook", "Old English Text MT", Georgia, serif; letter-spacing: 0.02em;
  background: linear-gradient(180deg, #fff3c4 10%, #f0c35a 48%, #b07a22 58%, #f7d98a 90%); -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 1.5px 0 #120a03) drop-shadow(0 0 5px rgba(0,0,0,0.65)); padding: 2px 4px; display: flex; align-items: center; gap: 10px; }
.cs-title::before, .cs-title::after { content: ""; width: 34px; height: 8px;
  background: radial-gradient(circle, #f0c35a 0 2.4px, transparent 3px) center / 8px 8px no-repeat, linear-gradient(#f0c35a, #a06c1c) center / 100% 1.6px no-repeat; }
.cs-close { position: absolute; right: -2px; top: 5px; width: 46px; height: 46px; padding: 0; border: 0; background: none; cursor: pointer;
  -webkit-tap-highlight-color: transparent; filter: drop-shadow(0 2px 2px rgba(0,0,0,0.7)); transition: transform 0.08s; }
.cs-close svg { width: 100%; height: 100%; display: block; }
.cs-close:active { transform: scale(0.9) rotate(12deg); }
.cs-board { position: relative; border-radius: 5px; padding: 16px 14px 14px;
  background: radial-gradient(110% 70% at 50% -5%, rgba(255,166,72,0.26), rgba(255,140,60,0) 62%),
    radial-gradient(140% 120% at 50% 40%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5)),
    ${U("oak.webp")} 0 0 / 256px, #4a2c14;
  box-shadow: inset 0 0 0 2px rgba(10,6,2,0.75), inset 0 10px 18px rgba(0,0,0,0.65), inset 0 -6px 14px rgba(0,0,0,0.5), 0 1px 0 rgba(255,230,190,0.18); }
.cs-board::before, .cs-board::after { content: ""; position: absolute; top: -1px; width: 38px; height: 38px; pointer-events: none;
  clip-path: polygon(0 0, 100% 0, 100% 11px, 11px 11px, 11px 100%, 0 100%);
  background: ${RIVET} 1.5px 1.5px / 8px 8px no-repeat, ${RIVET} 28px 1.5px / 8px 8px no-repeat, ${RIVET} 1.5px 28px / 8px 8px no-repeat,
    linear-gradient(135deg, rgba(255,230,190,0.35), rgba(0,0,0,0.4)), ${U("iron.webp")} 0 0 / 96px, #34363a; }
.cs-board::before { left: -1px; } .cs-board::after { right: -1px; transform: scaleX(-1); }

/* cloth banners: a straight panel with gold hems, swallow-tailed ends folded behind */
.cs-sec + .cs-sec { margin-top: 12px; }
.cs-bwrap { position: relative; filter: drop-shadow(0 3px 2px rgba(0,0,0,0.65)); margin: 0 auto 8px; width: 56%; min-width: 176px; height: 36px; }
.cs-bwrap.red { --cloth: #8e1d17; --tail: #5c100c; } .cs-bwrap.blue { --cloth: #1d3b86; --tail: #0f2156; }
.cs-bwrap::before, .cs-bwrap::after { content: ""; position: absolute; top: 8px; width: 40px; height: 28px;
  background: linear-gradient(#d9a645, #8a5a16) top / 100% 2.5px no-repeat, linear-gradient(#d9a645, #8a5a16) bottom / 100% 2.5px no-repeat,
    linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.45)), var(--tail); }
.cs-bwrap::before { left: -26px; clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 11px 50%); }
.cs-bwrap::after { right: -26px; clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 11px 50%); transform: scaleX(-1); }
.cs-fold { position: absolute; bottom: 0; width: 8px; height: 6px; z-index: 1; background: #1a0705; }
.cs-fold.l { left: 0; clip-path: polygon(0 0, 100% 0, 100% 100%); } .cs-fold.r { right: 0; clip-path: polygon(0 0, 100% 0, 0 100%); }
.cs-banner { position: relative; z-index: 2; height: 30px; display: grid; place-items: center;
  background: linear-gradient(180deg, #fbe39a, #c8912e 55%, #7c4f12); }
.cs-banner::before { content: ""; position: absolute; inset: 2.5px 0;
  background: repeating-linear-gradient(90deg, rgba(0,0,0,0.2) 0, rgba(255,255,255,0.07) 14px, rgba(0,0,0,0.22) 30px),
    linear-gradient(180deg, rgba(255,255,255,0.16), rgba(0,0,0,0) 40%, rgba(0,0,0,0.3)), var(--cloth); }
.cs-banner span { position: relative; font: 400 20px/1 "CS Inscription", Georgia, serif; letter-spacing: 0.05em; color: #f8dc8c;
  text-shadow: 0 1.5px 0 #1a0804, 0 0 6px rgba(0,0,0,0.55); }

/* a control: emblem on the left, reading and slider on the right */
.cs-ctl { display: flex; align-items: center; gap: 10px; }
.cs-emb { flex: 0 0 76px; height: 76px; }
.cs-emb svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px rgba(0,0,0,0.6)); }
.cs-slot { flex: 1; min-width: 0; }
.cs-read { display: inline-flex; align-items: baseline; gap: 7px; padding: 3px 11px 2px; border-radius: 2px 5px 3px 6px; margin-left: 8px;
  background: radial-gradient(120% 140% at 50% 50%, rgba(0,0,0,0) 55%, rgba(110,62,18,0.42)), ${U("parch.webp")} 0 0 / 128px, #e3cf9f;
  box-shadow: 0 2px 3px rgba(0,0,0,0.6), 0 0 0 1px rgba(60,32,8,0.55); color: #2a1709; font-size: 15px; }
.cs-read b { font: 400 21px/1 "CS Inscription", Georgia, serif; color: #6a140e; letter-spacing: 0.02em; }
.cs-slide { position: relative; height: 46px; margin-top: 2px; --p: 0.5; }
.cs-groove { position: absolute; left: 14px; right: 14px; top: 50%; height: 14px; margin-top: -7px; border-radius: 7px;
  background: linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0.1)), ${U("iron.webp")} 0 0 / 96px, #1a1b1e;
  box-shadow: inset 0 3px 5px rgba(0,0,0,0.95), inset 0 -1px 0 rgba(255,240,210,0.14), 0 1px 0 rgba(255,214,160,0.22), 0 -1px 0 rgba(0,0,0,0.6); }
.cs-groove::before { content: ""; position: absolute; left: 6px; right: 6px; top: 50%; height: 2px; margin-top: -1px; opacity: 0.45;
  background: repeating-linear-gradient(90deg, rgba(255,226,170,0.55) 0 1px, transparent 1px calc(10% - 0.1px)); }
.cs-fill { position: absolute; left: 3px; top: 3px; bottom: 3px; width: calc(6px + var(--p) * (100% - 12px)); border-radius: 4px;
  background: linear-gradient(180deg, #fff1b8, #f0b445 40%, #a35d10 100%); box-shadow: 0 0 7px rgba(255,160,50,0.55), inset 0 -1px 0 rgba(90,40,0,0.6); }
.cs-range { position: absolute; left: 0; top: 0; width: 100%; height: 46px; margin: 0; padding: 0; background: transparent;
  -webkit-appearance: none; appearance: none; cursor: grab; touch-action: pan-y; -webkit-tap-highlight-color: transparent; }
.cs-range:focus { outline: none; }
.cs-range::-webkit-slider-runnable-track { height: 46px; background: transparent; border: 0; }
.cs-range::-moz-range-track { height: 46px; background: transparent; border: 0; }
.cs-range::-webkit-slider-thumb { -webkit-appearance: none; width: 44px; height: 44px; margin-top: 1px; border: 0; border-radius: 50%;
  background: ${U("pommel.svg")} center / 100% 100% no-repeat; transition: transform 0.1s; }
.cs-range::-moz-range-thumb { width: 44px; height: 44px; border: 0; border-radius: 50%; background: ${U("pommel.svg")} center / 100% 100% no-repeat; }
.cs-range:active { cursor: grabbing; }
.cs-range:active::-webkit-slider-thumb { transform: scale(1.12) rotate(30deg); }
.cs-range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 3px rgba(255,190,80,0.8); }

/* the three orders */
.cs-acts { list-style: none; margin: 16px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.cs-acts button { position: relative; width: 100%; min-height: 92px; padding: 10px 4px 9px; border: 0; border-radius: 7px; cursor: pointer;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; color: #f2cf76; -webkit-tap-highlight-color: transparent;
  background: ${RIVET} 3px 3px / 8px 8px no-repeat, ${RIVET} calc(100% - 3px) 3px / 8px 8px no-repeat,
    ${RIVET} 3px calc(100% - 3px) / 8px 8px no-repeat, ${RIVET} calc(100% - 3px) calc(100% - 3px) / 8px 8px no-repeat,
    linear-gradient(180deg, rgba(255,226,180,0.3), rgba(255,255,255,0) 30%, rgba(0,0,0,0.4)), ${U("iron.webp")} 0 0 / 128px, #393b40;
  box-shadow: inset 0 1px 0 rgba(255,238,206,0.5), inset 0 -2px 0 rgba(0,0,0,0.6), inset 0 0 0 1px rgba(0,0,0,0.8), 0 5px 0 #121316, 0 7px 8px rgba(0,0,0,0.6);
  transition: transform 0.06s, box-shadow 0.06s; font: inherit; }
.cs-acts button::before { content: ""; position: absolute; inset: 8px; border-radius: 3px;
  background: radial-gradient(100% 90% at 50% 25%, rgba(255,190,120,0.16), rgba(0,0,0,0) 60%), ${U("leather.webp")} 0 0 / 128px, #5a2216;
  box-shadow: inset 0 2px 5px rgba(0,0,0,0.85), 0 1px 0 rgba(255,230,190,0.28); outline: 1px dashed rgba(236,196,120,0.38); outline-offset: -4px; }
.cs-acts button > * { position: relative; }
.cs-acts svg { width: 36px; height: 36px; filter: drop-shadow(0 -1px 0 rgba(0,0,0,0.9)) drop-shadow(0 1px 0 rgba(255,228,160,0.35)); transition: filter 0.1s; }
.cs-acts small { font: 500 11.5px/1 "CS Book", Georgia, serif; color: #e6cfa0; letter-spacing: 0.04em; margin-top: 3px; text-shadow: 0 1px 0 #000; }
.cs-acts strong { font: 400 18px/1 "CS Inscription", Georgia, serif; font-weight: 400; color: #f6d27c; letter-spacing: 0.03em; text-transform: capitalize; text-shadow: 0 1.5px 0 #120804, 0 0 5px rgba(0,0,0,0.6); }
.cs-acts button:active, .cs-acts button.down { transform: translateY(4px);
  box-shadow: inset 0 1px 0 rgba(255,238,206,0.3), inset 0 0 0 1px rgba(0,0,0,0.8), inset 0 3px 8px rgba(0,0,0,0.7), 0 1px 0 #121316, 0 2px 3px rgba(0,0,0,0.6); }
.cs-acts button:active svg, .cs-acts button.down svg { filter: drop-shadow(0 0 4px rgba(255,150,40,0.95)) drop-shadow(0 0 9px rgba(255,110,20,0.6)); color: #ffe7a0; }
.cs-acts button:focus-visible { outline: 2px solid rgba(255,190,80,0.85); outline-offset: 2px; }

@media (min-width: 700px) { .cs-tab { bottom: 34px; } }
@media (prefers-reduced-motion: reduce) {
  .cs-sheet { transition: opacity 0.2s; transform: none; opacity: 0; pointer-events: none; }
  .cs-sheet.on { animation: none; opacity: 1; pointer-events: auto; }
  .cs-sheen { animation: none; }
  .cs-tab.clank .cs-sparks i { animation: none; }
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

// ---- art ----

const IRON = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#a9abb0"/><stop offset="0.25" stop-color="#5d6066"/><stop offset="0.7" stop-color="#2c2e33"/><stop offset="1" stop-color="#16171a"/></linearGradient>`;
const GOLD = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#fff1b6"/><stop offset="0.4" stop-color="#e2ad45"/><stop offset="0.75" stop-color="#a86d1a"/><stop offset="1" stop-color="#f3cf78"/></linearGradient>`;
const rivets = (pts, r = 2.1) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#crR)" stroke="#0e0f11" stroke-width="0.6"/>`).join("");

// The crest: a heater shield, iron rim, field parted red and blue, a gold tower over crossed swords.
const CREST = `<svg viewBox="0 0 74 86" aria-hidden="true"><defs>
  ${IRON("crI")}${GOLD("crG")}
  <radialGradient id="crR" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#f2ece0"/><stop offset="0.45" stop-color="#8b8c90"/><stop offset="1" stop-color="#26272b"/></radialGradient>
  <linearGradient id="crRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0362b"/><stop offset="1" stop-color="#5e0f0b"/></linearGradient>
  <linearGradient id="crBlu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a63c4"/><stop offset="1" stop-color="#0f2259"/></linearGradient>
  <linearGradient id="crS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d7076"/><stop offset="0.5" stop-color="#eef0f2"/><stop offset="1" stop-color="#7c7f85"/></linearGradient>
  <radialGradient id="crL" cx="0.3" cy="0.15" r="0.9"><stop offset="0" stop-color="#fff2d0" stop-opacity="0.35"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.35"/></radialGradient>
  <pattern id="crT" width="64" height="64" patternUnits="userSpaceOnUse"><image href="${BASE}ui/iron.webp" width="64" height="64" opacity="0.55"/></pattern>
  <clipPath id="crC"><path d="M13 13H61V37C61 57 48 69 37 76C26 69 13 57 13 37Z"/></clipPath>
  <clipPath id="crO"><path d="M5 5H69V37C69 62 52 76 37 84C22 76 5 62 5 37Z"/></clipPath>
  <filter id="crE" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.4" stdDeviation="0.7" flood-color="#000" flood-opacity="0.8"/></filter>
</defs>
<path d="M5 5H69V37C69 62 52 76 37 84C22 76 5 62 5 37Z" fill="url(#crI)" stroke="#0b0c0e" stroke-width="1.5"/>
<path d="M5 5H69V37C69 62 52 76 37 84C22 76 5 62 5 37Z" fill="url(#crT)"/>
<path d="M6.5 6.5H67.5" stroke="#fff3dc" stroke-opacity="0.55" stroke-width="1.2"/>
<path d="M5 5L9 9M69 5L65 9M61 18L69 15M5 50L11 49" stroke="#000" stroke-opacity="0.35" stroke-width="0.8"/>
<g clip-path="url(#crC)"><rect x="0" y="0" width="37" height="86" fill="url(#crRed)"/><rect x="37" y="0" width="37" height="86" fill="url(#crBlu)"/>
  <path d="M10 22 L64 18 M10 40 L64 44 M12 58 L62 55" stroke="#000" stroke-opacity="0.12" stroke-width="5"/></g>
<path d="M13 13H61V37C61 57 48 69 37 76C26 69 13 57 13 37Z" fill="none" stroke="url(#crG)" stroke-width="2.2"/>
<path d="M13 13H61V37C61 57 48 69 37 76C26 69 13 57 13 37Z" fill="none" stroke="#2b1704" stroke-width="0.6" transform="translate(0 0.4)" opacity="0.6"/>
<g filter="url(#crE)">
  <g transform="rotate(-40 37 44)"><path d="M35.4 10 L37 6 L38.6 10 V53 H35.4Z" fill="url(#crS)" stroke="#1d1e21" stroke-width="0.5"/><path d="M37 9 V52" stroke="#55585e" stroke-width="0.5"/><path d="M27.5 53.2 Q37 51.5 46.5 53.2 V55.8 Q37 54.6 27.5 55.8Z" fill="url(#crG)" stroke="#3a2205" stroke-width="0.5"/><rect x="35.6" y="55.6" width="2.8" height="6.4" fill="#4a2a12" stroke="#1e0f04" stroke-width="0.4"/><circle cx="37" cy="63.6" r="2.6" fill="url(#crG)" stroke="#3a2205" stroke-width="0.5"/></g>
  <g transform="rotate(40 37 44)"><path d="M35.4 10 L37 6 L38.6 10 V53 H35.4Z" fill="url(#crS)" stroke="#1d1e21" stroke-width="0.5"/><path d="M37 9 V52" stroke="#55585e" stroke-width="0.5"/><path d="M27.5 53.2 Q37 51.5 46.5 53.2 V55.8 Q37 54.6 27.5 55.8Z" fill="url(#crG)" stroke="#3a2205" stroke-width="0.5"/><rect x="35.6" y="55.6" width="2.8" height="6.4" fill="#4a2a12" stroke="#1e0f04" stroke-width="0.4"/><circle cx="37" cy="63.6" r="2.6" fill="url(#crG)" stroke="#3a2205" stroke-width="0.5"/></g>
  <path d="M29.5 26H33V29H35.3V26H38.7V29H41V26H44.5V34H43V58H31V34H29.5Z" fill="url(#crG)" stroke="#3a2205" stroke-width="0.8" stroke-linejoin="round"/>
  <path d="M31 34H43" stroke="#6b4210" stroke-width="0.8"/>
  <path d="M34.6 58V52.6A2.4 2.4 0 0 1 39.4 52.6V58Z" fill="#2a1504"/>
  <rect x="36" y="39" width="2" height="4.6" rx="1" fill="#2a1504"/>
  <path d="M31 46.5H43M31 52H34M40 52H43M37 34V39M37 43.6V46.5" stroke="#8a5a16" stroke-width="0.55" opacity="0.8"/>
  <path d="M28 58.4H46" stroke="url(#crG)" stroke-width="1.6" stroke-linecap="round"/>
</g>
<g clip-path="url(#crO)"><rect class="cs-sheen" x="20" y="-10" width="14" height="110" fill="#fff6dc" opacity="0.22"/></g>
<path d="M5 5H69V37C69 62 52 76 37 84C22 76 5 62 5 37Z" fill="url(#crL)"/>
${rivets([[9, 9], [37, 9], [65, 9], [9, 36], [65, 36], [15, 61], [59, 61], [37, 80]])}
</svg>`;

const CLASP = `<svg viewBox="0 0 46 46" aria-hidden="true"><defs>${IRON("clI")}
  <radialGradient id="clR" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#f2ece0"/><stop offset="0.45" stop-color="#9a9b9f"/><stop offset="1" stop-color="#26272b"/></radialGradient></defs>
  <circle cx="23" cy="23" r="17" fill="#141518" stroke="url(#clI)" stroke-width="5"/>
  <circle cx="23" cy="23" r="19.6" fill="none" stroke="#000" stroke-opacity="0.6" stroke-width="0.8"/>
  <g stroke="#0b0c0e" stroke-width="0.8"><rect x="20.6" y="9" width="4.8" height="28" rx="1.2" fill="url(#clI)" transform="rotate(45 23 23)"/><rect x="20.6" y="9" width="4.8" height="28" rx="1.2" fill="url(#clI)" transform="rotate(-45 23 23)"/></g>
  <circle cx="23" cy="23" r="3.6" fill="url(#clR)" stroke="#0b0c0e" stroke-width="0.7"/>
  <path d="M11 13A16 16 0 0 1 33 9" fill="none" stroke="#fff3dc" stroke-opacity="0.45" stroke-width="1.2"/></svg>`;

// The hour: a sky disc (day above, night below) turning behind an iron horizon, in a bronze ring.
const DIAL = `<svg viewBox="-38 -38 76 76" aria-hidden="true"><defs>
  <linearGradient id="dlS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb6e2"/><stop offset="0.36" stop-color="#cfe0d8"/><stop offset="0.46" stop-color="#f4bf6a"/><stop offset="0.5" stop-color="#d9622e"/><stop offset="0.56" stop-color="#3b2d58"/><stop offset="1" stop-color="#0b1230"/></linearGradient>
  <radialGradient id="dlSun"><stop offset="0" stop-color="#fffbe6"/><stop offset="0.45" stop-color="#ffd25a"/><stop offset="0.7" stop-color="#ff9e2c" stop-opacity="0.6"/><stop offset="1" stop-color="#ff9e2c" stop-opacity="0"/></radialGradient>
  <linearGradient id="dlB" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#f7d98e"/><stop offset="0.35" stop-color="#b4802e"/><stop offset="0.7" stop-color="#6b4314"/><stop offset="1" stop-color="#d6a654"/></linearGradient>
  ${IRON("dlI")}
  <clipPath id="dlW"><circle r="26"/></clipPath>
</defs>
<circle r="35" fill="#1a1006"/>
<circle r="31" fill="none" stroke="url(#dlB)" stroke-width="8"/>
<g stroke="#3b2406" stroke-width="1.2">${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="-27.6" x2="0" y2="${i % 3 ? -30 : -33.5}" transform="rotate(${i * 30})"/>`).join("")}</g>
<g clip-path="url(#dlW)"><g class="cs-sky">
  <circle r="26" fill="url(#dlS)"/>
  <circle cy="-15" r="11" fill="url(#dlSun)"/><circle cy="-15" r="4.6" fill="#fff4c4"/>
  <g transform="translate(0 15)"><circle r="5" fill="#f1ead2"/><circle cx="2.4" cy="-1.4" r="4.4" fill="#16193a"/></g>
  <g fill="#fff8e0">${[[-12, 8], [11, 9], [-7, 21], [8, 22], [-17, 15], [16, 16], [-2, 6], [3, 13]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 0.6 : 0.9}"/>`).join("")}</g>
</g></g>
<path d="M-26.5 3 Q-19 -5 -11 1 Q-4 -7 4 0 Q11 -6 17 -1 Q22 -4 26.5 3 L26 4 A26 26 0 0 1 -26 4 Z" fill="url(#dlI)" stroke="#0c0d0f" stroke-width="0.8"/>
<path d="M-26 4 Q-19 -4 -11 2 Q-4 -6 4 1 Q11 -5 17 0 Q22 -3 26 4" fill="none" stroke="#e7b75c" stroke-width="0.9" opacity="0.8"/>
<path d="M-3 12 h6 v4 h-6z M-4.4 11 h1.6 v-1.6 h1.4 v1.6 h1.2 v-1.6 h1.4 v1.6 h1.2 v-1.6 h1.4 v1.6 h1.6 v1.4 h-9.8z" fill="#c8963c" opacity="0.85"/>
<circle r="35" fill="none" stroke="#000" stroke-opacity="0.65" stroke-width="1"/>
<path d="M-30 -14 A33 33 0 0 1 14 -30" fill="none" stroke="#fff3d0" stroke-opacity="0.5" stroke-width="1.2"/>
<path d="M0 -38.5 L3.4 -33 H-3.4Z" fill="#f2c867" stroke="#3a2205" stroke-width="0.6"/>
</svg>`;

// The wind: a blue pennant on an iron staff; its shape is drawn each frame from the wind.
const PENNANT = `<svg viewBox="0 0 76 76" aria-hidden="true"><defs>${GOLD("pnG")}
  <linearGradient id="pnB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f69c9"/><stop offset="1" stop-color="#132a6a"/></linearGradient>
  <linearGradient id="pnP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b1c20"/><stop offset="0.45" stop-color="#9a9ca2"/><stop offset="1" stop-color="#2a2c31"/></linearGradient></defs>
  <ellipse cx="13" cy="72" rx="9" ry="2.4" fill="#000" opacity="0.45"/>
  <path d="M7 72 H19 L16.5 67 H9.5Z" fill="url(#pnG)" stroke="#3a2205" stroke-width="0.6"/>
  <rect x="11.6" y="8" width="2.8" height="60" fill="url(#pnP)"/>
  <path class="cs-flag" d="" fill="url(#pnB)" stroke="url(#pnG)" stroke-width="1.3" stroke-linejoin="round"/>
  <path class="cs-flag-shade" d="" fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="2"/>
  <circle cx="13" cy="6.5" r="3.4" fill="url(#pnG)" stroke="#3a2205" stroke-width="0.6"/>
</svg>`;

const ICONS = {
  home: `<svg viewBox="0 0 40 40" aria-hidden="true"><defs>${GOLD("icA")}</defs>
    <circle cx="20" cy="20" r="14.5" fill="none" stroke="url(#icA)" stroke-width="1.8"/>
    <circle cx="20" cy="20" r="11" fill="none" stroke="url(#icA)" stroke-width="0.7" stroke-dasharray="1.2 2.2"/>
    <path d="M20 20 L25 15 L22 20 L25 25 L20 20 L15 25 L18 20 L15 15Z" fill="url(#icA)" opacity="0.85"/>
    <path d="M20 2.5 L23 17 L37.5 20 L23 23 L20 37.5 L17 23 L2.5 20 L17 17Z" fill="url(#icA)" stroke="#3a2205" stroke-width="0.6" stroke-linejoin="round"/>
    <path d="M20 2.5 L20 20 L23 17Z M37.5 20 L20 20 L23 23Z M20 37.5 L20 20 L17 23Z M2.5 20 L20 20 L17 17Z" fill="#3a2205" opacity="0.45"/>
    <circle cx="20" cy="20" r="2" fill="#7a1a10" stroke="#3a2205" stroke-width="0.5"/></svg>`,
  top: `<svg viewBox="0 0 40 40" aria-hidden="true"><defs>${GOLD("icB")}</defs>
    <path d="M4 29 L20 22 L36 29 L20 36Z" fill="url(#icB)" fill-opacity="0.35" stroke="url(#icB)" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M12 25.5 L28 32.5 M28 25.5 L12 32.5 M20 22 V36" stroke="url(#icB)" stroke-width="0.8" opacity="0.9"/>
    <rect x="17.5" y="26.5" width="5" height="5" transform="rotate(45 20 29)" fill="#7a1a10"/>
    <path d="M20 17 V24" stroke="url(#icB)" stroke-width="1" stroke-dasharray="1.4 1.6"/>
    <path d="M6 11 Q20 0 34 11 Q20 22 6 11Z" fill="#2a1406" fill-opacity="0.5" stroke="url(#icB)" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="20" cy="11" r="4.6" fill="url(#icB)"/><circle cx="20" cy="11" r="2" fill="#1d0e04"/><circle cx="18.6" cy="9.6" r="0.9" fill="#fff6d8"/></svg>`,
  town: `<svg viewBox="0 0 40 40" aria-hidden="true"><defs>${GOLD("icC")}</defs>
    <path d="M9 9 H31 V31 H9Z" fill="#e8cf96" fill-opacity="0.22" stroke="url(#icC)" stroke-width="1.4"/>
    <rect x="6" y="5" width="28" height="6" rx="3" fill="url(#icC)" stroke="#3a2205" stroke-width="0.6"/>
    <rect x="6" y="29" width="28" height="6" rx="3" fill="url(#icC)" stroke="#3a2205" stroke-width="0.6"/>
    <path d="M8 8 H32 M8 32 H32" stroke="#3a2205" stroke-width="0.6" opacity="0.6"/>
    <path d="M12 27 Q15 19 20 22 T28 14" fill="none" stroke="url(#icC)" stroke-width="1.3" stroke-dasharray="2 1.6"/>
    <path d="M26 12 L30 16 M30 12 L26 16" stroke="#b02218" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M12.5 17 h3 v-2 l1.5 -1.2 l1.5 1.2 v2 h0 v3 h-6z" fill="url(#icC)" opacity="0.9"/></svg>`,
};

/// Hours shown for a sun height (degrees): a rough late-summer evening, for the label only.
const hourOf = (deg) => {
  const h = 20.5 - (deg / 50) * 6.5, hh = Math.floor(h), mm = Math.round((h - hh) * 4) * 15;
  const H = mm === 60 ? hh + 1 : hh, M = mm === 60 ? 0 : mm;
  const word = deg < 8 ? "near sunset" : deg < 25 ? "evening" : deg < 40 ? "afternoon" : "midday";
  return [`${((H + 11) % 12) + 1}:${String(M).padStart(2, "0")}`, word];
};
const windWord = (v) => (v < 0.2 ? "still" : v < 0.8 ? "a breath" : v < 1.4 ? "a breeze" : v < 2 ? "fresh" : "a gale");

export function makeSheet({ onHome, onTop, onTown, onWind, onSun, sun = 22, wind = 1 }) {
  addStyles();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const tab = el("button", "cs-tab");
  tab.setAttribute("aria-haspopup", "dialog"); tab.setAttribute("aria-label", "The Corner: hour, wind and views");
  const sparks = el("span", "cs-sparks"); for (let i = 0; i < 8; i++) sparks.append(el("i"));
  tab.append(svg(CREST), el("span", "cs-vh", "The Corner"), sparks);

  const shade = el("div", "cs-shade");
  const sheet = el("div", "cs-sheet");
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "The corner");
  const frame = el("div", "cs-frame");
  const head = el("div", "cs-head");
  const title = el("h2", "cs-title", "The Corner");
  const close = el("button", "cs-close"); close.setAttribute("aria-label", "Close"); close.append(svg(CLASP));
  head.append(title, close);
  const board = el("div", "cs-board");

  const banner = (text, colour) => { const w = el("div", `cs-bwrap ${colour}`), b = el("div", "cs-banner"); b.append(el("span", "", text)); w.append(el("i", "cs-fold l"), el("i", "cs-fold r"), b); return w; };
  const control = (label, colour, art, min, max, step, value, read, on) => {
    const sec = el("section", "cs-sec"), ctl = el("div", "cs-ctl"), emb = el("div", "cs-emb"), slot = el("div", "cs-slot");
    emb.append(art);
    const r = el("div", "cs-read"), big = el("b"), word = el("span");
    r.append(big, word);
    const slide = el("div", "cs-slide"), groove = el("div", "cs-groove"); groove.append(el("div", "cs-fill"));
    const input = el("input", "cs-range"); Object.assign(input, { type: "range", min, max, step, value });
    input.setAttribute("aria-label", label);
    const show = () => {
      const v = +input.value, [a, b] = read(v);
      big.textContent = a; word.textContent = b || "";
      slide.style.setProperty("--p", ((v - min) / (max - min)).toFixed(4));
      input.setAttribute("aria-valuetext", b ? `${a}, ${b}` : a);
    };
    input.addEventListener("input", () => { show(); on(+input.value); });
    show();
    slide.append(groove, input); slot.append(r, slide); ctl.append(emb, slot);
    sec.append(banner(label, colour), ctl);
    return { sec, input };
  };

  const dial = svg(DIAL), sky = dial.querySelector(".cs-sky");
  const turn = (v) => sky.setAttribute("transform", `rotate(${((50 - v) / 46) * 84})`);
  const hour = control("The Hour", "red", dial, 4, 50, 1, sun, hourOf, (v) => { turn(v); onSun && onSun(v); });
  turn(+hour.input.value);

  const pen = svg(PENNANT), flag = pen.querySelector(".cs-flag"), flagShade = pen.querySelector(".cs-flag-shade");
  let windNow = +wind;
  const windCtl = control("The Wind", "blue", pen, 0, 2.5, 0.05, wind, (v) => [windWord(v)], (v) => { windNow = v; drawFlag(); onWind && onWind(v); });

  /// The pennant's outline: tapering from the staff, drooping when still, waving harder with wind.
  function drawFlag(t = performance.now() / 1000) {
    const w = windNow, droop = (78 * Math.pow(Math.max(0, 1 - w / 1.1), 1.4) + 6 - Math.min(w, 2.5) * 2) * Math.PI / 180;
    const amp = 0.5 + w * 2.1, speed = 2 + w * 5.5, L = 56 - Math.max(0, 1 - w) * 8, N = 14;
    const c = Math.cos(droop), s = Math.sin(droop), ox = 14.4, oy = 18;
    const P = (x, y) => `${(ox + x * c - y * s).toFixed(2)} ${(oy + x * s + y * c).toFixed(2)}`;
    const top = [], bot = [], mid = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, x = u * L, wave = amp * u * Math.sin(u * 7.5 - t * speed) + (still ? 0 : 0.4 * Math.sin(t * 1.3) * u);
      const half = 8 * (1 - u) + 0.4;
      top.push(P(x, wave - half)); bot.push(P(x, wave + half)); mid.push(P(x, wave));
    }
    flag.setAttribute("d", `M${top.join(" L")} L${bot.reverse().join(" L")} Z`);
    flagShade.setAttribute("d", `M${mid.slice(1, -2).join(" L")}`);
  }
  drawFlag(0);
  let raf = 0;
  const loop = () => { drawFlag(); raf = requestAnimationFrame(loop); };

  const acts = el("ul", "cs-acts");
  const act = (lead, name, icon, fn) => {
    const li = el("li"), b = el("button");
    b.append(svg(ICONS[icon]), el("small", "", lead), el("strong", "", name));
    b.addEventListener("click", () => { open(false); fn && fn(); });
    li.append(b); acts.append(li);
  };
  act("Return to the ", "first view", "home", onHome);
  act("Look ", "straight down", "top", onTop);
  act("Open the ", "whole town", "town", onTown);

  board.append(hour.sec, windCtl.sec, acts);
  frame.append(head, board);
  sheet.append(frame);
  document.body.append(shade, sheet, tab);

  let isOpen = false;
  function open(on = !isOpen) {
    isOpen = !!on;
    sheet.classList.toggle("on", isOpen); shade.classList.toggle("on", isOpen);
    tab.classList.toggle("off", isOpen);
    cancelAnimationFrame(raf); raf = 0;
    if (isOpen && !still) raf = requestAnimationFrame(loop);
    return isOpen;
  }
  let clankT = 0;
  tab.addEventListener("pointerdown", () => {
    tab.classList.add("down"); tab.classList.remove("clank"); void tab.offsetWidth; tab.classList.add("clank");
    clearTimeout(clankT); clankT = setTimeout(() => tab.classList.remove("clank"), 600);
  });
  const up = () => tab.classList.remove("down");
  tab.addEventListener("pointerup", up); tab.addEventListener("pointerleave", up); tab.addEventListener("pointercancel", up);
  tab.addEventListener("click", () => { up(); setTimeout(() => open(true), still ? 0 : 90); });
  close.addEventListener("click", () => open(false));
  shade.addEventListener("click", () => open(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
  return { open };
}
