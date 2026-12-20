// The corner's only control and its settings panel.
//
// Closed, the screen shows the world and one small dark shield at the foot of the screen, a tower
// over crossed swords engraved in a single gold line. Pressed, its edge glows and a near-black
// panel rises from below: the hour and the wind as quiet rows (gold caps label, off-white value, a
// hairline slider with a small steel diamond), then three plain rows: back to the first view, a
// look straight down, the whole town. The little line icons move with their setting: the sun
// sits on its arc at the chosen hour, the pennant sways with the wind.
//
// All marks are original and drawn here as SVG; the slider mark and two OFL typefaces (Cinzel for
// inscriptions, EB Garamond for reading) ship beside the scene in art/real/ui. Nothing is fetched
// from anywhere else. Styles go in as a constructed style sheet, which a strict page policy (no
// inline styles) still allows; older engines get a <style> element instead.

const BASE = (typeof window !== "undefined" && (window.TOWN_REAL_BASE || new URLSearchParams(location.search).get("real"))) || "/art/real/";
const U = (f) => `url("${BASE}ui/${f}")`;

const GOLD = "#b0925a", HAIR = "rgba(168,137,79,0.5)", INK = "#e8e4da";

const corner = (x, y) => `linear-gradient(${GOLD}, ${GOLD}) ${x} ${y} / 10px 1px no-repeat, linear-gradient(${GOLD}, ${GOLD}) ${x} ${y} / 1px 10px no-repeat`;

const CSS = `
@font-face { font-family: "CS Caps"; src: ${U("fonts/cinzel-600.woff2")} format("woff2"); font-weight: 600; font-display: swap; }
@font-face { font-family: "CS Book"; src: ${U("fonts/eb-garamond-500.woff2")} format("woff2"); font-weight: 500; font-display: swap; }

.cs-vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* the sigil */
.cs-tab { position: fixed; left: 50%; bottom: calc(30px + env(safe-area-inset-bottom)); z-index: 30; width: 56px; height: 64px; margin-left: -28px;
  padding: 0; border: 0; background: none; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation;
  filter: drop-shadow(0 2px 6px rgba(0,0,0,0.55)); transition: opacity 0.22s ease-out, transform 0.22s ease-out, filter 0.15s; }
.cs-tab svg { display: block; width: 100%; height: 100%; overflow: visible; }
.cs-tab .cs-edge { transition: stroke 0.15s; }
.cs-tab.down { transform: scale(0.96); filter: drop-shadow(0 0 7px rgba(214,178,106,0.75)) drop-shadow(0 2px 6px rgba(0,0,0,0.55)); }
.cs-tab.down .cs-edge { stroke: #e2c27e; }
.cs-tab:focus-visible { outline: none; filter: drop-shadow(0 0 6px rgba(214,178,106,0.8)); }
.cs-tab.off { opacity: 0; pointer-events: none; transform: translateY(8px); }

/* shade and panel */
.cs-shade { position: fixed; inset: 0; z-index: 31; pointer-events: none; opacity: 0; transition: opacity 0.26s ease-out;
  background: linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.38)); }
.cs-shade.on { opacity: 1; pointer-events: auto; }
.cs-sheet { position: fixed; left: 0; right: 0; bottom: 0; z-index: 32; max-width: 440px; margin: 0 auto; color: ${INK};
  font: 500 17px/1.3 "CS Book", "EB Garamond", "Iowan Old Style", Palatino, Georgia, serif; -webkit-user-select: none; user-select: none;
  opacity: 0; visibility: hidden; transform: translateY(36px);
  transition: transform 0.26s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.26s ease-out, visibility 0s linear 0.26s; }
.cs-sheet.on { opacity: 1; visibility: visible; transform: none; transition: transform 0.26s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.22s ease-out, visibility 0s; }
.cs-frame { position: relative; padding: 6px 26px calc(16px + env(safe-area-inset-bottom));
  background: radial-gradient(130% 90% at 50% 0%, rgba(40,46,56,0.35), rgba(0,0,0,0) 60%), linear-gradient(180deg, rgba(20,23,28,0.93), rgba(11,13,16,0.96));
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  border-top: 1px solid ${HAIR}; }
.cs-frame::before { content: ""; position: absolute; left: 50%; top: -4px; width: 7px; height: 7px; margin-left: -3.5px; transform: rotate(45deg);
  background: #0e1014; border: 1px solid ${GOLD}; }
.cs-frame::after { content: ""; position: absolute; inset: 9px 9px calc(9px + env(safe-area-inset-bottom)); pointer-events: none;
  border: 1px solid rgba(168,137,79,0.16);
  background: ${corner("0", "0")}, ${corner("100%", "0")}, ${corner("0", "100%")}, ${corner("100%", "100%")}; }
@media (min-width: 441px) { .cs-frame { border: 1px solid ${HAIR}; border-bottom: 0; } }

.cs-head { position: relative; height: 54px; display: flex; align-items: center; justify-content: center; }
.cs-title { margin: 0; font: 600 14px/1 "CS Caps", "Trajan Pro", Georgia, serif; letter-spacing: 0.36em; text-indent: 0.36em; text-transform: uppercase; color: ${INK}; }
.cs-close { position: absolute; right: -14px; top: 5px; width: 44px; height: 44px; padding: 0; border: 0; background: none; cursor: pointer; color: ${GOLD};
  -webkit-tap-highlight-color: transparent; display: grid; place-items: center; }
.cs-close svg { width: 16px; height: 16px; }
.cs-close:active { color: #e2c27e; }
.cs-rule { height: 1px; border: 0; margin: 0 0 6px; background: linear-gradient(90deg, rgba(168,137,79,0), ${HAIR} 20%, ${HAIR} 80%, rgba(168,137,79,0)); }

/* a setting */
.cs-row { padding: 14px 0 0; }
.cs-label { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 24px; }
.cs-name { display: flex; align-items: center; gap: 10px; font: 600 12.5px/1 "CS Caps", Georgia, serif; letter-spacing: 0.2em; text-transform: uppercase; color: ${GOLD}; }
.cs-name svg { width: 22px; height: 22px; flex: none; overflow: visible; }
.cs-val { font-size: 18px; color: ${INK}; white-space: nowrap; }
.cs-val i { font-style: normal; color: #c3bdb0; margin-left: 6px; }
.cs-val i:empty { display: none; }
.cs-slide { position: relative; height: 44px; margin: 0 -22px; --p: 0.5; }
.cs-groove { position: absolute; left: 22px; right: 22px; top: 50%; height: 2px; margin-top: -1px; background: rgba(232,228,218,0.16); }
.cs-groove::after { content: ""; position: absolute; left: 0; right: -1px; top: 6px; height: 4px;
  background: repeating-linear-gradient(90deg, rgba(232,228,218,0.22) 0 1px, transparent 1px 25%); }
.cs-fill { position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--p) * 100%); background: linear-gradient(90deg, #7d6638, ${GOLD}); }
.cs-range { position: absolute; left: 0; top: 0; width: 100%; height: 44px; margin: 0; padding: 0; background: transparent;
  -webkit-appearance: none; appearance: none; cursor: pointer; touch-action: pan-y; -webkit-tap-highlight-color: transparent; }
.cs-range:focus { outline: none; }
.cs-range::-webkit-slider-runnable-track { height: 44px; background: transparent; border: 0; }
.cs-range::-moz-range-track { height: 44px; background: transparent; border: 0; }
.cs-range::-webkit-slider-thumb { -webkit-appearance: none; width: 44px; height: 44px; border: 0; background: ${U("thumb.svg")} center / 44px 44px no-repeat; transition: transform 0.12s ease-out; }
.cs-range::-moz-range-thumb { width: 44px; height: 44px; border: 0; background: ${U("thumb.svg")} center / 44px 44px no-repeat; }
.cs-range:active::-webkit-slider-thumb { transform: scale(1.3); }
.cs-range:focus-visible::-webkit-slider-thumb { transform: scale(1.3); }

/* the orders */
.cs-acts { list-style: none; margin: 14px 0 2px; padding: 0; border-top: 1px solid rgba(168,137,79,0.22); }
.cs-acts li + li { border-top: 1px solid rgba(168,137,79,0.22); }
.cs-acts button { display: flex; align-items: center; gap: 14px; width: 100%; min-height: 50px; padding: 0 6px 0 2px; border: 0; background: transparent;
  color: ${INK}; cursor: pointer; text-align: left; -webkit-tap-highlight-color: transparent; transition: background 0.12s, box-shadow 0.12s;
  font: 600 13px/1.2 "CS Caps", Georgia, serif; letter-spacing: 0.16em; text-transform: uppercase; }
.cs-acts button svg { width: 20px; height: 20px; flex: none; color: ${GOLD}; }
.cs-acts button span { flex: 1; }
.cs-acts button .cs-chev { width: 10px; height: 10px; color: rgba(176,146,90,0.7); }
.cs-acts button:active, .cs-acts button.down { background: rgba(0,0,0,0.45); box-shadow: inset 2px 0 0 #e2c27e; }
.cs-acts button:active svg, .cs-acts button.down svg { color: #e2c27e; }
.cs-acts button:focus-visible { outline: 1px solid #e2c27e; outline-offset: -1px; }

@media (prefers-reduced-motion: reduce) {
  .cs-sheet, .cs-sheet.on { transform: none; transition: opacity 0.15s, visibility 0s linear 0.15s; }
  .cs-sheet.on { transition: opacity 0.15s, visibility 0s; }
  .cs-tab, .cs-tab.off { transform: none; }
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
const line = (inner, box = 24) => `<svg viewBox="0 0 ${box} ${box}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

// ---- marks ----

// The sigil: a dark heater shield, a tower over crossed swords in one engraved gold line.
const SIGIL = `<svg viewBox="0 0 56 64" aria-hidden="true"><defs>
  <linearGradient id="sgF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1f26"/><stop offset="1" stop-color="#0a0c0f"/></linearGradient></defs>
  <path class="cs-edge" d="M4 4H52V27C52 45 40 55 28 61C16 55 4 45 4 27Z" fill="url(#sgF)" stroke="#a8894f" stroke-width="1.2"/>
  <path d="M8.5 8.5H47.5V27C47.5 42 37.5 50.5 28 55.6C18.5 50.5 8.5 42 8.5 27Z" fill="none" stroke="#a8894f" stroke-opacity="0.4" stroke-width="0.7"/>
  <g fill="none" stroke="#c4a669" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M15 15L41 45M41 15L15 45"/><path d="M37.6 46.6L44.6 39.6M18.4 46.6L11.4 39.6"/>
    <path d="M22 45V25.5H20V19.5H23.4V22H26.2V19.5H29.8V22H32.6V19.5H36V25.5H34V45Z" fill="#12151a"/>
    <path d="M20 25.5H36M25.6 45V40.4A2.4 2.4 0 0 1 30.4 40.4V45M28 29.5V33.5"/>
  </g>
  <path d="M8 6.2H48" stroke="#fff" stroke-opacity="0.08" stroke-width="1"/>
</svg>`;

const CLOSE = line(`<path d="M5 5L19 19M19 5L5 19"/>`);
const CHEV = line(`<path d="M8 4L16 12L8 20"/>`);

const SUN = line(`<path d="M1.5 18.5H22.5"/><path d="M3.5 18.5A8.5 8.5 0 0 1 20.5 18.5" stroke-opacity="0.35" stroke-dasharray="1 2.2"/>
  <circle class="cs-sun" cx="12" cy="10" r="2.6"/>`);
const WIND = line(`<path d="M5 2.5V21.5"/><path class="cs-pen" d=""/>`);

const ICONS = {
  home: line(`<circle cx="12" cy="12" r="9"/><path d="M12 5.5L14.2 12L12 18.5L9.8 12Z"/><path d="M12 1.5V3M12 21V22.5M1.5 12H3M21 12H22.5" stroke-opacity="0.6"/>`),
  top: line(`<path d="M2.5 8C5.5 3.8 18.5 3.8 21.5 8C18.5 12.2 5.5 12.2 2.5 8Z"/><circle cx="12" cy="8" r="2"/><path d="M4 17.5L12 14L20 17.5L12 21Z"/><path d="M12 11.5V13" stroke-opacity="0.6"/>`),
  town: line(`<path d="M3 6L9 4L15 6L21 4V18L15 20L9 18L3 20Z"/><path d="M9 4V18M15 6V20"/>`),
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
  tab.append(svg(SIGIL), el("span", "cs-vh", "The Corner"));

  const shade = el("div", "cs-shade");
  const sheet = el("div", "cs-sheet");
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "The corner");
  const frame = el("div", "cs-frame");
  const head = el("div", "cs-head");
  const close = el("button", "cs-close"); close.setAttribute("aria-label", "Close"); close.append(svg(CLOSE));
  head.append(el("h2", "cs-title", "The Corner"), close);

  const control = (label, icon, min, max, step, value, read, on) => {
    const row = el("div", "cs-row"), lab = el("div", "cs-label"), name = el("span", "cs-name"), val = el("span", "cs-val");
    name.append(icon, document.createTextNode(label));
    const big = document.createTextNode(""), small = el("i"); val.append(big, small);
    const slide = el("div", "cs-slide"), groove = el("div", "cs-groove"); groove.append(el("div", "cs-fill"));
    const input = el("input", "cs-range"); Object.assign(input, { type: "range", min, max, step, value });
    input.setAttribute("aria-label", label);
    const show = () => {
      const v = +input.value, [a, b] = read(v);
      big.textContent = a; small.textContent = b || "";
      slide.style.setProperty("--p", ((v - min) / (max - min)).toFixed(4));
      input.setAttribute("aria-valuetext", b ? `${a} ${b}` : a);
    };
    input.addEventListener("input", () => { show(); on(+input.value); });
    show();
    slide.append(groove, input); lab.append(name, val); row.append(lab, slide);
    return { row, input };
  };

  const sunIcon = svg(SUN), sunDot = sunIcon.querySelector(".cs-sun");
  const placeSun = (v) => { const a = Math.min(1, v / 50) * Math.PI / 2; sunDot.setAttribute("cx", (12 + 8.5 * Math.cos(a)).toFixed(2)); sunDot.setAttribute("cy", (18.5 - 8.5 * Math.sin(a)).toFixed(2)); };
  const hour = control("Hour", sunIcon, 4, 50, 1, sun, hourOf, (v) => { placeSun(v); onSun && onSun(v); });
  placeSun(+hour.input.value);

  const windIcon = svg(WIND), pen = windIcon.querySelector(".cs-pen");
  let windNow = +wind;
  const windCtl = control("Wind", windIcon, 0, 2.5, 0.05, wind, (v) => [windWord(v)], (v) => { windNow = v; drawPen(); onWind && onWind(v); });

  /// The pennant: hangs along the staff in still air, lifts and sways as the wind rises.
  function drawPen(t = performance.now() / 1000) {
    const w = Math.min(windNow, 2.5), droop = (72 * Math.pow(Math.max(0, 1 - w / 1.2), 1.3) + 4) * Math.PI / 180;
    const amp = 0.25 + w * 0.55, L = 14 - Math.max(0, 1 - w) * 3, c = Math.cos(droop), s = Math.sin(droop), ox = 5, oy = 4;
    const P = (x, y) => `${(ox + x * c - y * s).toFixed(2)} ${(oy + x * s + y * c).toFixed(2)}`;
    const top = [], bot = [];
    for (let i = 0; i <= 6; i++) {
      const u = i / 6, x = u * L, wave = still ? 0 : amp * u * Math.sin(u * 6 - t * (2 + w * 4)), half = 3 * (1 - u);
      top.push(P(x, wave - half + 3)); bot.push(P(x, wave + half + 3));
    }
    pen.setAttribute("d", `M${top.join(" L")} L${bot.reverse().slice(1).join(" L")}`);
  }
  drawPen(0);
  let raf = 0;
  const loop = () => { drawPen(); raf = requestAnimationFrame(loop); };

  const acts = el("ul", "cs-acts");
  const act = (text, icon, fn) => {
    const li = el("li"), b = el("button");
    const chev = svg(CHEV); chev.classList.add("cs-chev");
    b.append(svg(ICONS[icon]), el("span", "", text), chev);
    b.addEventListener("click", () => { open(false); fn && fn(); });
    li.append(b); acts.append(li);
  };
  act("Return to the first view", "home", onHome);
  act("Look straight down", "top", onTop);
  act("Open the whole town", "town", onTown);

  frame.append(head, el("hr", "cs-rule"), hour.row, windCtl.row, acts);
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
  tab.addEventListener("pointerdown", () => tab.classList.add("down"));
  const up = () => tab.classList.remove("down");
  tab.addEventListener("pointerup", up); tab.addEventListener("pointerleave", up); tab.addEventListener("pointercancel", up);
  tab.addEventListener("click", () => { up(); open(true); });
  close.addEventListener("click", () => open(false));
  shade.addEventListener("click", () => open(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
  return { open };
}
