// The corner's only control: a small ink-lettered tab at the foot of the screen that opens a
// parchment sheet from below. On it: the hour (the sun's height), the wind, the way back to the
// first view, a look straight down, and the whole town. Type is the device's book serif; colours
// are parchment, iron-gall ink, iron and one touch of sealing wax.
//
// Styles go in as a constructed style sheet, which a strict page policy (no inline styles)
// still allows; older engines get a <style> element instead.

const CSS = `
.cs-tab { position: fixed; left: 50%; bottom: calc(30px + env(safe-area-inset-bottom)); transform: translateX(-50%);
  z-index: 30; font: 600 13px/1 "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  letter-spacing: 0.18em; text-transform: uppercase; color: #2a1d12; padding: 9px 16px 8px;
  background: #e8dcc0; background-image: linear-gradient(180deg, rgba(255,250,235,0.55), rgba(120,90,50,0.12));
  border: 1px solid #3b2b1c; border-radius: 2px; box-shadow: 0 1px 0 rgba(255,255,255,0.35) inset, 0 2px 6px rgba(20,12,4,0.35);
  -webkit-tap-highlight-color: transparent; cursor: pointer; }
.cs-tab:active { transform: translateX(-50%) translateY(1px); }
.cs-shade { position: fixed; inset: 0; z-index: 31; background: rgba(20,14,8,0.0); pointer-events: none; transition: background 0.25s; }
.cs-shade.on { background: rgba(20,14,8,0.28); pointer-events: auto; }
.cs-sheet { position: fixed; left: 0; right: 0; bottom: 0; z-index: 32; max-width: 520px; margin: 0 auto;
  transform: translateY(105%); transition: transform 0.32s cubic-bezier(0.2, 0.8, 0.2, 1);
  color: #24180e; font: 16px/1.35 "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  background: #eadfc4;
  background-image: radial-gradient(120% 80% at 50% 0%, rgba(255,251,238,0.7), rgba(255,251,238,0) 60%),
    radial-gradient(90% 60% at 10% 100%, rgba(140,100,50,0.18), rgba(140,100,50,0) 70%),
    radial-gradient(90% 60% at 95% 90%, rgba(120,80,40,0.16), rgba(120,80,40,0) 70%);
  border-top: 2px solid #3b2b1c; box-shadow: 0 -6px 24px rgba(20,12,4,0.35);
  padding: 14px 22px calc(18px + env(safe-area-inset-bottom)); }
.cs-sheet.on { transform: translateY(0); }
.cs-rule { height: 0; border: 0; border-top: 1px solid rgba(59,43,28,0.55); margin: 12px 0; }
.cs-head { display: flex; align-items: baseline; justify-content: space-between; }
.cs-title { font-variant: small-caps; letter-spacing: 0.08em; font-size: 21px; margin: 2px 0 0; font-weight: 600; }
.cs-close { appearance: none; background: none; border: 0; font: inherit; font-size: 14px; color: #6b1e14; letter-spacing: 0.08em;
  font-variant: small-caps; padding: 6px 0 6px 12px; cursor: pointer; }
.cs-row { margin: 10px 0 4px; }
.cs-label { display: flex; justify-content: space-between; font-size: 14px; font-style: italic; color: #4a3826; }
.cs-label b { font-style: normal; font-weight: 600; color: #24180e; }
.cs-range { -webkit-appearance: none; appearance: none; width: 100%; height: 28px; background: transparent; margin: 2px 0 0; }
.cs-range::-webkit-slider-runnable-track { height: 2px; background: #3b2b1c; }
.cs-range::-moz-range-track { height: 2px; background: #3b2b1c; }
.cs-range::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; margin-top: -8px; border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #8a8580, #3e3a36 60%, #23201d); border: 1px solid #1a1714; }
.cs-range::-moz-range-thumb { width: 18px; height: 18px; border-radius: 50%; background: #3e3a36; border: 1px solid #1a1714; }
.cs-ends { display: flex; justify-content: space-between; font-size: 12px; color: #6a5640; letter-spacing: 0.04em; }
.cs-acts { list-style: none; margin: 4px 0 0; padding: 0; }
.cs-acts button { appearance: none; display: block; width: 100%; text-align: left; background: none; border: 0;
  border-bottom: 1px dotted rgba(59,43,28,0.45); font: inherit; color: #24180e; padding: 11px 0; cursor: pointer; }
.cs-acts button:last-child { border-bottom: 0; }
.cs-acts button span { float: right; color: #6a5640; font-style: italic; font-size: 14px; }
.cs-seal { display: inline-block; width: 9px; height: 9px; border-radius: 50%; background: #8c2418; margin-right: 8px; vertical-align: 1px;
  box-shadow: 0 0 0 2px rgba(140,36,24,0.25); }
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

/// Hours shown for a sun height (degrees): a rough late-summer evening, for the label only.
const hourOf = (deg) => {
  const h = 20.5 - (deg / 50) * 6.5, hh = Math.floor(h), mm = Math.round((h - hh) * 4) * 15;
  const H = mm === 60 ? hh + 1 : hh, M = mm === 60 ? 0 : mm;
  const word = deg < 8 ? "near sunset" : deg < 25 ? "evening" : deg < 40 ? "afternoon" : "midday";
  return `${((H + 11) % 12) + 1}:${String(M).padStart(2, "0")}, ${word}`;
};

export function makeSheet({ onHome, onTop, onTown, onWind, onSun, sun = 22, wind = 1 }) {
  addStyles();
  const tab = el("button", "cs-tab", "The Corner");
  tab.setAttribute("aria-haspopup", "dialog");
  const shade = el("div", "cs-shade");
  const sheet = el("div", "cs-sheet");
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "The corner");

  const head = el("div", "cs-head");
  const title = el("h2", "cs-title"); title.append(el("span", "cs-seal"), document.createTextNode("The Corner"));
  const close = el("button", "cs-close", "close");
  head.append(title, close);

  const range = (label, min, max, step, value, ends, fmt, on) => {
    const row = el("div", "cs-row"), lab = el("div", "cs-label"), name = el("span", "", label), val = el("b");
    const input = el("input", "cs-range"); Object.assign(input, { type: "range", min, max, step, value });
    input.setAttribute("aria-label", label);
    const show = () => { val.textContent = fmt(+input.value); };
    input.addEventListener("input", () => { show(); on(+input.value); });
    show(); lab.append(name, val);
    const e = el("div", "cs-ends"); e.append(el("span", "", ends[0]), el("span", "", ends[1]));
    row.append(lab, input, e); return row;
  };
  const sunRow = range("The hour", 4, 50, 1, sun, ["sundown", "midday"], hourOf, (v) => onSun && onSun(v));
  const windRow = range("The wind", 0, 2.5, 0.05, wind, ["still", "a gale"], (v) => (v < 0.2 ? "still" : v < 0.8 ? "a breath" : v < 1.4 ? "a breeze" : v < 2 ? "fresh" : "strong"), (v) => onWind && onWind(v));

  const acts = el("ul", "cs-acts");
  const act = (text, note, fn) => { const li = el("li"), b = el("button", "", text); b.append(el("span", "", note)); b.addEventListener("click", () => { open(false); fn && fn(); }); li.append(b); acts.append(li); };
  act("Return to the first view", "home", onHome);
  act("Look straight down", "plan", onTop);
  act("Open the whole town", "the map", onTown);

  sheet.append(head, el("hr", "cs-rule"), sunRow, windRow, el("hr", "cs-rule"), acts);
  document.body.append(shade, sheet, tab);

  let isOpen = false;
  function open(on = !isOpen) {
    isOpen = !!on;
    sheet.classList.toggle("on", isOpen); shade.classList.toggle("on", isOpen);
    tab.style.visibility = isOpen ? "hidden" : "visible";
    return isOpen;
  }
  tab.addEventListener("click", () => open(true));
  close.addEventListener("click", () => open(false));
  shade.addEventListener("click", () => open(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
  return { open };
}
