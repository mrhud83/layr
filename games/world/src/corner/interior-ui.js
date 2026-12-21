// Your home: the button that takes you inside, and the controls in there.
//
// Outside, one iron button with a small house cut into it (over the find-me button, on the right)
// walks the view up to the home's front door, the picture fades, and the inside (interior.js,
// loaded and built the first time) fades in. Inside the same button, now a door with an arrow,
// takes you back out to the view you left.
//
// Inside: two plates at the top choose the floor (Ground, Upper); the figure button at the lower
// right walks round at eye height (and back to the dollhouse view); the chest button at the lower
// left opens the drawer of things to add, by group. Tap a thing to choose it; drag it to move it
// (green where it may stand, red where not); a second finger twists it, or drag the gold handle,
// in 15 degree steps. With a thing chosen a row of buttons shows: turn, wood, cloth, copy, take
// away. Undo and redo at the upper left. Tap a tile in the drawer to set the thing down near the
// middle of the view, or drag the tile into the room.
import * as THREE from "three";
import { attachGestures } from "./gestures.js";
import { CATS, RECIPES } from "./furniture.js";
import { HOME_KEY } from "./interior.js";
import { storeKey } from "./edit-store.js";

const CSS = (U) => `
.hm-btn, .hm-round { position: fixed; z-index: 34; width: 52px; height: 52px; padding: 0; border: 0; border-radius: 50%; cursor: pointer; color: #c9a964;
  display: grid; place-items: center; -webkit-tap-highlight-color: transparent; touch-action: manipulation;
  background: radial-gradient(circle at 38% 32%, rgba(255,236,205,0.16), rgba(0,0,0,0.35) 70%), ${U("metal.webp")} 0 0 / 192px, #1a1d22;
  box-shadow: inset 1px 1px 0 rgba(255,240,215,0.3), inset -1px -1px 0 rgba(0,0,0,0.85), 0 0 0 1px rgba(0,0,0,0.6), 0 3px 6px rgba(0,0,0,0.55);
  transition: transform 0.12s ease-out, opacity 0.2s; }
.hm-btn:active, .hm-round:active { transform: scale(0.92); box-shadow: inset 1px 2px 5px rgba(0,0,0,0.95), 0 0 0 1px rgba(0,0,0,0.6); color: #f0d48e; }
.hm-btn svg, .hm-round svg { width: 28px; height: 28px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 -1px 0 rgba(0,0,0,0.9)); }
.hm-btn { right: calc(18px + env(safe-area-inset-right)); bottom: calc(168px + env(safe-area-inset-bottom)); }
.hm-btn.on, .hm-round.on { color: #f3d891; box-shadow: inset 0 0 0 1.5px rgba(201,169,100,0.95), inset 1px 2px 4px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,0,0,0.6); }
.hm-btn[hidden], .hm-round[hidden], .hm-floors[hidden], .hm-tray[hidden], .hm-acts[hidden], .hm-knob[hidden], .hm-line[hidden] { display: none; }
.hm-round:disabled { opacity: 0.35; }
.hm-walk { right: calc(18px + env(safe-area-inset-right)); bottom: calc(36px + env(safe-area-inset-bottom)); }
.hm-deco { left: calc(18px + env(safe-area-inset-left)); bottom: calc(36px + env(safe-area-inset-bottom)); }
.hm-open .hm-deco { bottom: calc(196px + env(safe-area-inset-bottom)); }
.hm-open .hm-walk { display: none; }
.hm-undo { left: calc(14px + env(safe-area-inset-left)); top: calc(14px + env(safe-area-inset-top)); width: 46px; height: 46px; }
.hm-redo { left: calc(68px + env(safe-area-inset-left)); top: calc(14px + env(safe-area-inset-top)); width: 46px; height: 46px; }
.hm-in .ed-btn, .hm-in .ed-undo, .hm-in .ed-redo, .hm-in .ed-reset, .hm-in .ed-tray, .hm-in .ed-acts, .hm-in .ed-knob, .hm-in .ed-hint, .hm-in .st-go, .hm-in .st-tilt, .hm-in .st-line,
.hm-in .st-stick:not(.hm-stick), .hm-in .mk-find, .hm-in .cs-tab, .hm-in .cs-sheet { display: none !important; }
.hm-fade { position: fixed; inset: 0; z-index: 33; background: #0d0a07; opacity: 0; pointer-events: none; transition: opacity 0.38s ease-in-out; }
.hm-fade.on { opacity: 1; }
.hm-vig { position: fixed; inset: 0; z-index: 1; pointer-events: none; background: radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 55%, rgba(12,8,4,0.42) 100%); opacity: 0; transition: opacity 0.4s; }
.hm-in .hm-vig { opacity: 1; }
.hm-floors { position: fixed; z-index: 34; left: 50%; top: calc(14px + env(safe-area-inset-top)); transform: translateX(-50%); display: flex; gap: 2px; padding: 3px; border-radius: 4px;
  background: ${U("metal.webp")} 0 0 / 192px, #15171b; box-shadow: inset 0 1px 0 rgba(255,240,215,0.3), 0 0 0 1px rgba(0,0,0,0.7), 0 3px 8px rgba(0,0,0,0.5); }
.hm-floors button { border: 0; padding: 9px 14px 8px; border-radius: 3px; cursor: pointer; color: #b9ab90; font: 600 11px/1 "CS Caps", Georgia, serif; letter-spacing: 0.16em; text-transform: uppercase;
  background: rgba(0,0,0,0.35); box-shadow: inset 1px 1px 0 rgba(0,0,0,0.9), inset -1px -1px 0 rgba(255,236,205,0.1); -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
.hm-floors button.on { color: #f3d891; background: rgba(0,0,0,0.12); box-shadow: inset 0 0 0 1.5px rgba(201,169,100,0.85), inset 1px 2px 4px rgba(0,0,0,0.6); }
.hm-tray { position: fixed; left: 0; right: 0; bottom: 0; z-index: 33; max-width: 560px; margin: 0 auto; padding: 8px 8px calc(12px + env(safe-area-inset-bottom));
  color: #ebe6da; font: 600 10.5px/1 "CS Caps", Georgia, serif; letter-spacing: 0.14em; text-transform: uppercase; -webkit-user-select: none; user-select: none;
  background: linear-gradient(180deg, rgba(255,236,205,0.12), rgba(0,0,0,0) 3px), ${U("metal.webp")} 0 0 / 192px, #15171b;
  box-shadow: inset 0 1px 0 rgba(255,240,215,0.35), 0 -6px 20px rgba(0,0,0,0.55); transition: transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1.2); }
.hm-tray.hide { transform: translateY(110%); }
.hm-cats { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; padding: 0 4px 7px; }
.hm-cats::-webkit-scrollbar, .hm-row::-webkit-scrollbar { display: none; }
.hm-cats button { flex: none; border: 0; padding: 7px 10px 6px; border-radius: 3px; cursor: pointer; color: #b9ab90; font: inherit; letter-spacing: inherit; text-transform: inherit; background: rgba(0,0,0,0.3);
  box-shadow: inset 1px 1px 0 rgba(0,0,0,0.9); -webkit-tap-highlight-color: transparent; }
.hm-cats button.on { color: #f3d891; box-shadow: inset 0 0 0 1.5px rgba(201,169,100,0.8); }
.hm-row { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 2px 4px 4px; touch-action: pan-x; }
.hm-tile { flex: none; width: 66px; height: 84px; padding: 6px 0 0; border: 0; border-radius: 4px; cursor: grab; color: #c9a964; display: flex; flex-direction: column; align-items: center; gap: 6px;
  font: inherit; letter-spacing: 0.08em; text-transform: inherit; -webkit-tap-highlight-color: transparent; touch-action: pan-x;
  background: radial-gradient(circle at 50% 30%, rgba(0,0,0,0.05), rgba(0,0,0,0.5)), ${U("metal.webp")} 0 0 / 192px, #101215;
  box-shadow: inset 1px 1px 0 rgba(0,0,0,0.9), inset 2px 3px 5px rgba(0,0,0,0.7), inset -1px -1px 0 rgba(255,236,205,0.12); }
.hm-tile span { color: #d8d0bf; text-shadow: 0 -1px 0 rgba(0,0,0,0.9); max-width: 64px; line-height: 1.15; text-align: center; font-size: 9.5px; }
.hm-tile svg { width: 38px; height: 38px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 -1px 0 rgba(0,0,0,0.95)); }
.hm-tile:active { transform: scale(0.94); }
.hm-acts { position: fixed; left: 50%; bottom: calc(100px + env(safe-area-inset-bottom)); z-index: 34; display: flex; gap: 10px; transform: translateX(-50%); }
.hm-open .hm-acts { bottom: calc(196px + env(safe-area-inset-bottom)); }
.hm-acts .hm-round { position: static; width: 46px; height: 46px; }
.hm-acts .hm-del { color: #e88a5c; }
.hm-knob { position: fixed; z-index: 34; width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%; border: 0; padding: 0; cursor: grab; touch-action: none; color: #1a1408;
  display: grid; place-items: center; background: radial-gradient(circle at 38% 32%, #ffe7a8, #c9a964 55%, #7c5f28); box-shadow: 0 0 0 1px rgba(0,0,0,0.7), 0 2px 5px rgba(0,0,0,0.6); }
.hm-knob svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.hm-line { position: fixed; left: 50%; top: calc(64px + env(safe-area-inset-top)); z-index: 34; transform: translateX(-50%); padding: 6px 12px; border-radius: 3px; max-width: 80vw; text-align: center;
  color: #ebe6da; font: 500 14px/1.2 "CS Book", "EB Garamond", Georgia, serif; background: rgba(10,11,13,0.72); box-shadow: inset 0 0 0 1px rgba(201,169,100,0.3); pointer-events: none; transition: opacity 0.3s; }
.hm-line:empty { opacity: 0; }
`;
const S = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
const ICO = {
  home: S(`<path d="M8 24L24 10l16 14"/><path d="M12 21v17h24V21"/><path d="M20 38v-9a4 4 0 018 0v9"/><path d="M31 15v-4h4v8"/>`),
  out: S(`<path d="M14 40V8h18v32"/><path d="M14 40h22"/><circle cx="27" cy="25" r="1.4"/><path d="M38 24h-14M33 19l5 5-5 5" transform="translate(4 0)"/>`),
  walk: S(`<circle cx="24" cy="9" r="3.5"/><path d="M24 13v12M24 25l-5 11M24 25l5 11M17 19l7-3 7 3"/><path d="M10 42h28"/>`),
  doll: S(`<path d="M6 20l18-10 18 10-18 10z"/><path d="M6 20v12l18 10 18-10V20"/><path d="M24 30v12"/>`),
  chest: S(`<path d="M8 20h32v18H8z"/><path d="M8 20c0-7 4-10 16-10s16 3 16 10"/><path d="M8 27h32M22 25h4v5h-4z"/>`),
  done: S(`<path d="M11 25l9 9 17-19"/>`),
  undo: S(`<path d="M16 18H29a9 9 0 010 18H18"/><path d="M21 12l-6 6 6 6"/>`),
  redo: S(`<path d="M32 18H19a9 9 0 000 18H30"/><path d="M27 12l6 6-6 6"/>`),
  copy: S(`<rect x="15" y="15" width="20" height="20" rx="2"/><path d="M12 30V13a1 1 0 011-1h17"/>`),
  del: S(`<path d="M12 15h24M19 15v-4h10v4M15 15l2 23h14l2-23"/><path d="M21 21v12M27 21v12"/>`),
  rot: S(`<path d="M34 20a11 11 0 10 1 9"/><path d="M35 11v9h-9"/>`),
  wood: S(`<path d="M10 14h28v20H10z"/><path d="M10 21c8-2 12 3 20 0 3-1 6-1 8 0M10 28c6-2 12 2 18 0 4-1 7-1 10 0"/>`),
  cloth: S(`<path d="M12 10h24l-2 28H14z"/><path d="M15 18h18M14 26h20M18 10v28M30 10v28"/>`),
};
// a few lines for each thing in the drawer
const ICON = {
  table: `<path d="M6 18h36M10 18l-3 20M38 18l3 20M14 18l4 12h12l4-12"/>`, bench: `<path d="M6 24h36M10 24v12M38 24v12M12 30h24"/>`, stool: `<ellipse cx="24" cy="18" rx="10" ry="3"/><path d="M17 20l-4 18M31 20l4 18M24 21v17"/>`,
  chair: `<path d="M15 8v32M33 8v32M15 24h18M15 14h18M15 19h18M14 40v-8"/>`, smalltable: `<path d="M10 18h28M13 18v20M35 18v20M13 31h22"/>`, settle: `<path d="M8 8v32M40 8v32M8 24h32M8 32h32M14 10h20"/>`,
  cupboard: `<rect x="12" y="6" width="24" height="36"/><path d="M24 6v36M20 22v4M28 22v4"/>`, dresser: `<path d="M8 26h32v14H8zM10 26V6h28v20M10 13h28M10 20h28"/><circle cx="17" cy="9.5" r="2"/><circle cx="31" cy="16.5" r="2"/>`,
  chest: `<path d="M8 20h32v18H8z"/><path d="M8 20c0-7 4-10 16-10s16 3 16 10"/><path d="M8 27h32"/>`, shelf: `<path d="M6 20h36M12 20l4 8M36 20l-4 8"/><path d="M14 20v-8h5v8M24 20v-6h4v6"/>`,
  barrel: `<path d="M15 8h18c4 10 4 22 0 32H15c-4-10-4-22 0-32z"/><path d="M12 17h24M12 31h24"/>`, sack: `<path d="M18 12c-6 6-9 16-6 24 3 4 21 4 24 0 3-8 0-18-6-24z"/><path d="M18 12l3-4h6l3 4"/>`,
  crate: `<rect x="10" y="12" width="28" height="26"/><path d="M10 12l28 26M38 12L10 38"/>`, basket: `<path d="M9 22h30l-4 16H13z"/><path d="M14 22c0-10 20-10 20 0M12 28h24"/>`,
  cauldron: `<path d="M10 20h28c0 12-6 16-14 16s-14-4-14-16z"/><path d="M14 36l-2 5M34 36l2 5M14 20c0-8 20-8 20 0"/>`, pan: `<ellipse cx="18" cy="26" rx="11" ry="4"/><path d="M29 25l14-3"/>`,
  pot: `<path d="M16 14h16M14 18c-4 6-2 18 10 18s14-12 10-18z"/>`, jug: `<path d="M18 10h10l-2 6c6 4 6 14 2 22h-10c-4-8-4-18 2-22z"/><path d="M30 18c5 0 5 8 0 9"/>`,
  plates: `<ellipse cx="24" cy="30" rx="14" ry="4"/><ellipse cx="24" cy="25" rx="14" ry="4"/><ellipse cx="24" cy="20" rx="14" ry="4"/>`, bowl: `<path d="M8 22h32c-2 10-8 14-16 14s-14-4-16-14z"/>`,
  loaf: `<path d="M8 30c0-10 8-14 16-14s16 4 16 14z"/><path d="M16 22l2 4M24 20v5M32 22l-2 4"/>`, logbasket: `<path d="M10 24h28l-3 14H13z"/><path d="M14 24l4-12M22 24l2-14M30 24l-2-12"/>`,
  hanging: `<path d="M6 10h36"/><path d="M12 10v6M12 16l-3 12h6zM24 10v8"/><ellipse cx="24" cy="24" rx="5" ry="6"/><path d="M36 10v6M36 16c-4 4-4 10 0 14 4-4 4-10 0-14z"/>`,
  bed: `<path d="M6 36V16M42 36V24M6 28h36M6 24h36M10 24v-4h8v4"/>`, cot: `<path d="M8 36V18M40 36V26M8 30h32M8 26h32"/>`, washstand: `<path d="M10 22h28M13 22v18M35 22v18"/><path d="M16 22c0-6 16-6 16 0"/>`,
  clothes: `<path d="M8 10h32M14 10v4M24 10v4M34 10v4"/><path d="M14 14l-5 22h10zM34 14c-4 2-6 8-4 14h8c2-6 0-12-4-14z"/>`, rug: `<path d="M6 16h36v16H6z"/><path d="M10 20h28v8H10z"/><path d="M6 16l-2-2M6 32l-2 2M42 16l2-2M42 32l2 2"/>`,
  painting: `<rect x="10" y="10" width="28" height="24"/><circle cx="20" cy="20" r="4"/><path d="M12 32l9-8 6 5 4-3 5 6"/>`, banner: `<path d="M10 8h28M14 8v28l5-4 5 4 5-4 5 4V8"/><circle cx="24" cy="20" r="4"/>`,
  herbs: `<path d="M16 28h16l-2 12H18z"/><path d="M24 28V14M24 20c-4-6-10-4-10-4s2 6 10 6M24 18c4-6 10-4 10-4s-2 6-10 6"/>`, books: `<path d="M10 34h28M12 34V22h24v12M14 22v-6h20v6"/>`,
  bucket: `<path d="M13 18h22l-3 20H16z"/><path d="M13 18c0-8 22-8 22 0"/>`, candlestand: `<path d="M24 14v24M16 42l8-4 8 4M18 14h12"/><path d="M22 14V8h4v6"/><path d="M24 2c-2 2-2 4 0 4s2-2 0-4z"/>`,
  candle: `<path d="M18 38h12M20 38V20h8v18"/><path d="M24 10c-3 3-3 6 0 6s3-3 0-6z"/>`, lantern: `<path d="M8 8v6h10"/><path d="M18 14v4M12 18h12v16H12zM14 34l4 4 4-4"/><path d="M18 22c-2 3-2 6 0 6s2-3 0-6z"/>`,
  lamp: `<path d="M16 16h16v20H16zM14 36h20M20 16l4-6 4 6"/><path d="M24 22c-2 3-2 6 0 6s2-3 0-6z"/>`,
};

function addStyles(css) { try { const s = new CSSStyleSheet(); s.replaceSync(css); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; } catch { const e = document.createElement("style"); e.textContent = css; document.head.appendChild(e); } }
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

export function attachHome({ canvas, renderer, world, scene, base = "/art/real/", shot = false, phone = true, want, now, draw, sky, street, closeBuild = () => {}, place }) {
  const homeRec = world.parts.houses.home;
  if (!homeRec) return null;
  const U = (f) => `url("${base}ui/${f}")`;
  addStyles(CSS(U));
  const key = storeKey(scene).replace("corner-edits:", HOME_KEY) + ":u" + homeRec.unit;
  let inside = false, busy = false, I = null, saved = null, deco = false, cat = CATS[0][0], line = "";

  // ---- the elements ----
  const btn = el("button", "hm-btn", I_HOME()); btn.setAttribute("aria-label", "Home");
  function I_HOME() { return ICO.home; }
  const fade = el("div", "hm-fade"), vig = el("div", "hm-vig");
  const floors = el("div", "hm-floors"); floors.hidden = true;
  const fBtns = [["Ground", 0], ["Upper", 1]].map(([n, f]) => { const b = el("button", ""); b.textContent = n; b.onclick = () => { if (I) { I.setFloor(f); if (I.mode() === "walk") I.setMode("doll"); Object.assign(I.want, I.homeView()); if (shot) Object.assign(I.now, I.want); update(); redraw(); } }; floors.append(b); return b; });
  const walkB = el("button", "hm-round hm-walk", ICO.walk); walkB.setAttribute("aria-label", "Walk");
  const decoB = el("button", "hm-round hm-deco", ICO.chest); decoB.setAttribute("aria-label", "Things");
  const undoB = el("button", "hm-round hm-undo", ICO.undo), redoB = el("button", "hm-round hm-redo", ICO.redo);
  undoB.setAttribute("aria-label", "Undo"); redoB.setAttribute("aria-label", "Redo");
  const tray = el("div", "hm-tray hide"), cats = el("div", "hm-cats"), row = el("div", "hm-row"); tray.append(cats, row); tray.hidden = true;
  const acts = el("div", "hm-acts");
  const aRot = el("button", "hm-round hm-rot", ICO.rot), aWood = el("button", "hm-round hm-wood", ICO.wood), aCloth = el("button", "hm-round hm-cloth", ICO.cloth), aCopy = el("button", "hm-round hm-copy", ICO.copy), aDel = el("button", "hm-round hm-del", ICO.del);
  for (const [b, n] of [[aRot, "Turn"], [aWood, "Wood"], [aCloth, "Cloth"], [aCopy, "Copy"], [aDel, "Take away"]]) b.setAttribute("aria-label", n);
  acts.append(aRot, aWood, aCloth, aCopy, aDel);
  const knob = el("button", "hm-knob", ICO.rot); knob.setAttribute("aria-label", "Turn");
  const msg = el("div", "hm-line"); msg.setAttribute("role", "status");
  const stickEl = el("div", "st-stick hm-stick"); stickEl.append(el("div", "st-knob")); stickEl.hidden = true;
  for (const e of [walkB, decoB, undoB, redoB, acts, knob, msg]) e.hidden = true;
  document.body.append(vig, btn, fade, floors, walkB, decoB, undoB, redoB, tray, acts, knob, msg, stickEl);

  const say = (t) => { line = t || ""; msg.textContent = line; };
  const redraw = () => { if (!shot) return; if (inside && I) { I.render(renderer); knobPlace(); } else draw(); };
  function update() {
    const st = street && street.active && street.active();
    btn.hidden = !!st && !inside;
    btn.innerHTML = inside ? ICO.out : ICO.home; btn.setAttribute("aria-label", inside ? "Go outside" : "Home"); btn.classList.toggle("on", inside);
    floors.hidden = !inside;
    const walking = inside && I && I.mode() === "walk";
    fBtns.forEach((b, f) => b.classList.toggle("on", inside && I && !walking && I.floor() === f));
    walkB.hidden = !inside; walkB.innerHTML = walking ? ICO.doll : ICO.walk; walkB.setAttribute("aria-label", walking ? "Dollhouse view" : "Walk"); walkB.classList.toggle("on", !!walking);
    decoB.hidden = !inside || walking; decoB.innerHTML = deco ? ICO.done : ICO.chest; decoB.classList.toggle("on", deco);
    undoB.hidden = redoB.hidden = !inside || walking;
    if (I) { undoB.disabled = !I.canUndo(); redoB.disabled = !I.canRedo(); }
    const sel = inside && I && I.selected(), info = sel && I.pieceInfo(sel);
    acts.hidden = !info;
    if (info) { aRot.hidden = info.mount === "wall"; aWood.hidden = !info.paint.includes("wood"); aCloth.hidden = !info.paint.includes("cloth"); }
    document.body.classList.toggle("hm-open", inside && deco);
    msg.hidden = !inside;
    if (!inside || walking) { tray.classList.add("hide"); }
    stickEl.hidden = !walking || !matchMedia("(pointer: coarse)").matches && stick.id == null;
    knobPlace();
  }
  // ---- the drawer ----
  function fill() {
    cats.textContent = ""; row.textContent = "";
    for (const [id, name] of CATS) { const b = el("button", id === cat ? "on" : ""); b.textContent = name; b.dataset.cat = id; b.onclick = () => { cat = id; fill(); }; cats.append(b); }
    for (const [kind, r] of Object.entries(RECIPES)) {
      if (r.cat !== cat) continue;
      const t = el("button", "hm-tile", `<svg viewBox="0 0 48 48" aria-hidden="true">${ICON[kind] || ICON.crate}</svg><span>${r.name}</span>`); t.dataset.k = kind;
      tileDrag(t, kind);
      row.append(t);
    }
  }
  function openDeco(on) {
    deco = on; tray.hidden = false;
    requestAnimationFrame(() => tray.classList.toggle("hide", !on));
    if (!on) setTimeout(() => { if (!deco) tray.hidden = true; }, 260);
    fill(); update();
  }
  // a tile: tap sets the thing down near the middle of the view; drag carries it into the room
  function tileDrag(t, kind) {
    let st = null;
    t.addEventListener("pointerdown", (e) => { st = { x: e.clientX, y: e.clientY, id: e.pointerId, out: false }; });
    const mv = (e) => {
      if (!st || e.pointerId !== st.id) return;
      if (!st.out && e.clientY < tray.getBoundingClientRect().top - 6) {
        st.out = true; const p = planAt(e.clientX, e.clientY); I.dragTo("start", p ? p[0] : 0, p ? p[1] : 0, kind);
      }
      if (st.out) { const p = planAt(e.clientX, e.clientY - 30); if (p) { const r = I.dragTo("move", p[0], p[1]); say(r && r.ok ? "" : "Not there"); } redraw(); }
    };
    const end = (e) => {
      if (!st || e.pointerId !== st.id) return;
      const was = st; st = null;
      if (was.out) { const r = I.dragTo("end"); say(r && r.ok ? "" : I.refused() || "No room there"); }
      else if (Math.hypot(e.clientX - was.x, e.clientY - was.y) < 10) { const id = I.addPiece(kind); say(id ? "" : I.refused() || "No room for it here"); }
      update(); redraw();
    };
    addEventListener("pointermove", mv); addEventListener("pointerup", end); addEventListener("pointercancel", end);
    cleanups.push(() => { removeEventListener("pointermove", mv); removeEventListener("pointerup", end); removeEventListener("pointercancel", end); });
  }
  const cleanups = [];

  // ---- the picture: a ray from a screen point ----
  const rc = new THREE.Raycaster();
  function rayAt(px, py) { const r = canvas.getBoundingClientRect(); rc.setFromCamera(new THREE.Vector2(((px - r.left) / r.width) * 2 - 1, -((py - r.top) / r.height) * 2 + 1), I.camera); return rc.ray; }
  const planAt = (px, py) => (I ? I.groundAt(rayAt(px, py)) : null);
  function screenOf(x, y, z) { const v = new THREE.Vector3(x, z, -y).project(I.camera), r = canvas.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height, v.z]; }
  function knobPlace() {
    const sel = inside && I && I.mode() !== "walk" && I.selected(), info = sel && I.pieceInfo(sel);
    if (!info || info.mount === "wall") { knob.hidden = true; return; }
    const r = Math.max(info.w, info.d) / 2 + 0.35, h = info.rot + Math.PI / 4;
    const [sx, sy, sz] = screenOf(info.x + Math.cos(h) * r, info.y + Math.sin(h) * r, info.fz + info.z);
    knob.hidden = sz > 1; knob.style.left = sx.toFixed(1) + "px"; knob.style.top = sy.toFixed(1) + "px";
  }

  // ---- touches inside: pieces first, then the dollhouse gestures (or walking) ----
  let touch = null;   // { id, x0, y0, t0, pick, moved, grab, twist }
  const pts = new Map();
  function down(e) {
    if (!inside || !I) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (I.mode() === "walk") { walkDown(e); e.stopImmediatePropagation(); return; }
    if (touch && pts.size === 2 && touch.dragging) {   // a second finger twists the dragged piece
      const [a, b] = [...pts.values()]; touch.twist = { a0: Math.atan2(b.y - a.y, b.x - a.x), rot0: I.pieceInfo(I.selected())?.rot ?? 0 };
      e.stopImmediatePropagation(); return;
    }
    if (pts.size > 1) return;
    const hit = I.pick(rayAt(e.clientX, e.clientY));
    touch = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), pick: hit && hit.id, moved: false, dragging: false };
    if (hit) {
      const g = planAt(e.clientX, e.clientY); touch.grab = g ? [hit.x - g[0], hit.y - g[1]] : [0, 0];
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      e.stopImmediatePropagation();
    }
  }
  function move(e) {
    if (!inside || !I) return;
    const p = pts.get(e.pointerId); if (p) { p.x = e.clientX; p.y = e.clientY; }
    if (I.mode() === "walk") { walkMove(e); e.stopImmediatePropagation(); return; }
    if (!touch) return;
    if (touch.twist && pts.size === 2) {
      const [a, b] = [...pts.values()], ang = Math.atan2(b.y - a.y, b.x - a.x), d = -(ang - touch.twist.a0);
      const step = Math.PI / 12, rot = Math.round((touch.twist.rot0 + d) / step) * step;
      const r = I.dragTurn(rot); say(r && r.ok ? "" : "Not there"); redraw(); e.stopImmediatePropagation(); return;
    }
    if (e.pointerId !== touch.id) return;
    if (!touch.pick) { if (Math.hypot(e.clientX - touch.x0, e.clientY - touch.y0) > 10) touch.moved = true; return; }
    e.stopImmediatePropagation();
    if (!touch.moved && Math.hypot(e.clientX - touch.x0, e.clientY - touch.y0) < 8) return;
    if (!touch.moved) { touch.moved = true; if (I.selected() !== touch.pick) I.select(touch.pick); I.dragTo("start"); touch.dragging = true; }
    const g = planAt(e.clientX, e.clientY);
    if (g) { const r = I.dragTo("move", g[0] + touch.grab[0], g[1] + touch.grab[1]); say(r && r.ok ? "" : "Not there"); }
    redraw();
  }
  function up(e) {
    if (!inside || !I) return;
    pts.delete(e.pointerId);
    if (I.mode() === "walk") { walkUp(e); e.stopImmediatePropagation(); return; }
    if (!touch) return;
    if (touch.twist && e.pointerId !== touch.id) { touch.twist = null; e.stopImmediatePropagation(); return; }
    if (e.pointerId !== touch.id) return;
    const T = touch; touch = null;
    if (T.pick) {
      e.stopImmediatePropagation();
      if (T.dragging) { const r = I.dragTo("end"); say(r && r.ok ? "" : I.refused() || "It went back: no room there"); }
      else { I.select(I.selected() === T.pick ? null : T.pick); const inf = I.pieceInfo(I.selected()); say(inf ? inf.name : ""); }
    } else if (!T.moved && performance.now() - T.t0 < 350) { I.select(null); say(""); }
    update(); redraw();
  }
  canvas.addEventListener("pointerdown", down, { capture: true });
  canvas.addEventListener("pointermove", move, { capture: true });
  canvas.addEventListener("pointerup", up, { capture: true });
  canvas.addEventListener("pointercancel", up, { capture: true });

  // the knob: drag round the piece to turn it, in 15 degree steps
  knob.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); knob.setPointerCapture(e.pointerId); knob.dataset.on = "1"; });
  knob.addEventListener("pointermove", (e) => {
    if (!knob.dataset.on || !I) return;
    const info = I.pieceInfo(I.selected()); if (!info) return;
    const g = planAt(e.clientX, e.clientY); if (!g) return;
    const rot = Math.atan2(g[1] - info.y, g[0] - info.x) - Math.PI / 4;
    if (I.rotateSel(0, rot)) say(""); else say("No room to turn");
    update(); redraw();
  });
  const kEnd = () => { delete knob.dataset.on; };
  knob.addEventListener("pointerup", kEnd); knob.addEventListener("pointercancel", kEnd);

  // ---- walking: a stick in the lower left, drag elsewhere to look ----
  const stick = { id: null, x0: 0, y0: 0 }, look = { id: null, x: 0, y: 0 };
  const STICK_R = 52;
  function stickShow() {
    if (stick.id == null) { stickEl.classList.remove("on"); stickEl.classList.add("rest"); const r = canvas.getBoundingClientRect(); stickEl.style.transform = `translate(${r.left + 96}px, ${r.bottom - 150}px)`; stickEl.firstChild.style.transform = ""; return; }
    stickEl.classList.add("on"); stickEl.classList.remove("rest");
    stickEl.style.transform = `translate(${stick.x0}px, ${stick.y0}px)`;
  }
  function walkDown(e) {
    const r = canvas.getBoundingClientRect();
    if (e.pointerType !== "mouse" && stick.id == null && e.clientX < r.left + r.width * 0.5 && e.clientY > r.top + r.height * 0.52) { stick.id = e.pointerId; stick.x0 = e.clientX; stick.y0 = e.clientY; stickEl.hidden = false; stickShow(); return; }
    look.id = e.pointerId; look.x = e.clientX; look.y = e.clientY;
  }
  function walkMove(e) {
    if (e.pointerId === stick.id) {
      const dx = e.clientX - stick.x0, dy = e.clientY - stick.y0, m = Math.hypot(dx, dy), k = m > STICK_R ? STICK_R / m : 1;
      stickEl.firstChild.style.transform = `translate(${dx * k}px, ${dy * k}px)`;
      const g = Math.min(1, m / STICK_R), a = Math.atan2(dx, -dy);
      Object.assign(I.stickIn, { on: g > 0.12, f: Math.cos(a) * g, r: Math.sin(a) * g });
      return;
    }
    if (e.pointerId === look.id) { const dx = e.clientX - look.x, dy = e.clientY - look.y; look.x = e.clientX; look.y = e.clientY; I.walker.hd += dx * 0.25; I.walker.look = Math.max(-60, Math.min(50, I.walker.look + dy * 0.2)); }
  }
  function walkUp(e) { if (e.pointerId === stick.id) { stick.id = null; Object.assign(I.stickIn, { on: false, f: 0, r: 0 }); stickShow(); update(); } if (e.pointerId === look.id) look.id = null; }
  const kd = (e) => { if (inside && I && I.mode() === "walk") { I.keys.add(e.key.toLowerCase()); } };
  const ku = (e) => { if (I) I.keys.delete(e.key.toLowerCase()); };
  addEventListener("keydown", kd); addEventListener("keyup", ku);

  // the dollhouse view moves with the map's own gestures
  let nav = null;
  const limits = { dist: [2.5, 26], pitch: [16, 88] };
  const H = () => (shot ? canvas.clientHeight : innerHeight);

  // ---- going in and out ----
  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const door = (() => {
    const d = homeRec.ops.find((o) => o.door);
    if (!d) return null;
    const x = (d.p0[0] + d.p1[0]) / 2, y = (d.p0[1] + d.p1[1]) / 2, ex = d.p1[0] - d.p0[0], ey = d.p1[1] - d.p0[1], L = Math.hypot(ex, ey) || 1;
    let nx = ey / L, ny = -ex / L; if ((x + nx - homeRec.c[0]) ** 2 + (y + ny - homeRec.c[1]) ** 2 < (x - homeRec.c[0]) ** 2 + (y - homeRec.c[1]) ** 2) { nx = -nx; ny = -ny; }
    return { x, y, nx, ny };
  })();
  /// The walk up to the door: the view at fraction k (0 = as left, 1 = at the door).
  function dollyTo(k) {
    if (!door || !saved) return;
    const to = { x: door.x, y: door.y, heading: Math.atan2(-door.nx, -door.ny) * 180 / Math.PI, pitch: 32, dist: 13 };
    let dh = ((to.heading - saved.heading + 540) % 360) - 180;
    const e = k * k * (3 - 2 * k);
    Object.assign(want, { x: saved.x + (to.x - saved.x) * e, y: saved.y + (to.y - saved.y) * e, heading: saved.heading + dh * e, pitch: saved.pitch + (to.pitch - saved.pitch) * e, dist: saved.dist * Math.pow(to.dist / saved.dist, e) });
  }
  async function build() {
    if (I) return I;
    const { buildInterior } = await import("./interior.js");
    I = await buildInterior({ home: homeRec, art: world.parts.art, phone, key, sky });
    nav = attachGestures({ canvas, want: I.want, limits, bound: 40, keepIn: (c) => I.keepIn(c), groundAt: (px, py) => planAt(px, py), height: H, enabled: () => inside && I.mode() === "doll" && !touch?.pick && !touch?.twist });
    return I;
  }
  async function enter(on, { quick = shot } = {}) {
    if (busy || on === inside) return inside;
    busy = true;
    try {
      if (on) {
        if (street && street.active && street.active()) { busy = false; return false; }
        closeBuild();
        saved = { x: want.x, y: want.y, heading: want.heading, pitch: want.pitch, dist: want.dist };
        if (!quick) { for (let i = 1; i <= 24; i++) { dollyTo(i / 24); await wait(30); if (i === 14) fade.classList.add("on"); } await wait(200); }
        else fade.classList.add("on");
        await build();
        I.camera.aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
        I.setSky(); I.setFloor(0); I.setMode("doll"); const hv = I.homeView(); Object.assign(I.want, hv); Object.assign(I.now, hv);
        limits.dist[1] = Math.max(26, hv.dist * 1.5);
        inside = true; document.body.classList.add("hm-in");
        update(); I.render(renderer);
        if (!quick) await wait(60);
        fade.classList.remove("on");
        say("");
      } else {
        fade.classList.add("on");
        if (!quick) await wait(380);
        inside = false; document.body.classList.remove("hm-in", "hm-open"); if (deco) openDeco(false);
        if (saved) { Object.assign(want, saved); Object.assign(now, saved); }
        I.select(null);
        update(); draw();
        if (!quick) await wait(60);
        fade.classList.remove("on");
      }
    } finally { busy = false; }
    return inside;
  }
  btn.onclick = () => enter(!inside);
  walkB.onclick = () => { if (!I) return; const w = I.mode() !== "walk"; if (w && deco) openDeco(false); I.setMode(w ? "walk" : "doll"); if (!w) { Object.assign(I.want, I.homeView()); if (shot) Object.assign(I.now, I.want); } stickShow(); update(); redraw(); };
  decoB.onclick = () => openDeco(!deco);
  undoB.onclick = () => { I.undo(); update(); redraw(); }; redoB.onclick = () => { I.redo(); update(); redraw(); };
  aRot.onclick = () => { if (!I.rotateSel(Math.PI / 12)) say(I.refused() || "No room to turn"); else say(""); update(); redraw(); };
  aWood.onclick = () => { say(I.paintSel("wood") || ""); update(); redraw(); };
  aCloth.onclick = () => { say(I.paintSel("cloth") || ""); update(); redraw(); };
  aCopy.onclick = () => { say(I.duplicateSel() ? "" : "No room for a copy"); update(); redraw(); };
  aDel.onclick = () => { I.removeSel(); say(""); update(); redraw(); };
  update();

  return {
    inside: () => inside,
    frame() { if (I && inside) { nav && nav.step(1 / 60); I.frame(renderer); knobPlace(); } },
    render() { if (I) { I.render(renderer); knobPlace(); } },
    update,
    enter,
    /// For checks: show the walk up to the door at fraction k (0..1), with the fade at f (0..1).
    transition(k, f = 0) { saved = saved || { x: want.x, y: want.y, heading: want.heading, pitch: want.pitch, dist: want.dist }; dollyTo(k); Object.assign(now, want); fade.style.transition = "none"; fade.style.opacity = String(f); draw(); return true; },
    clearTransition() { fade.style.opacity = ""; fade.style.transition = ""; if (saved && !inside) { Object.assign(want, saved); Object.assign(now, saved); saved = null; } draw(); },
    home() { const h = homeRec; return { id: "u" + h.unit, unit: h.unit, storeys: h.storeys, kind: h.kind, roof: h.roofK, footprint: { c: h.c.map((v) => +v.toFixed(2)), u: h.u.map((v) => +v.toFixed(3)), a: +h.a.toFixed(2), b: +h.b.toFixed(2), width: +(2 * h.a).toFixed(2), depth: +(2 * h.b).toFixed(2) }, frontSide: h.frontSide, openings: h.ops.length, doors: h.ops.filter((o) => o.door).length, chimney: !!h.chimney, key }; },
    api: () => I,
    record: () => homeRec,
    deco: (on) => { if (on != null) openDeco(on); return deco; },
    cat: (c) => { if (c) { cat = c; fill(); } return cat; },
    say,
    detach() { canvas.removeEventListener("pointerdown", down, { capture: true }); canvas.removeEventListener("pointermove", move, { capture: true }); canvas.removeEventListener("pointerup", up, { capture: true }); canvas.removeEventListener("pointercancel", up, { capture: true }); removeEventListener("keydown", kd); removeEventListener("keyup", ku); for (const c of cleanups) c(); if (nav) nav.detach(); for (const e of [vig, btn, fade, floors, walkB, decoB, undoB, redoB, tray, acts, knob, msg, stickEl]) e.remove(); document.body.classList.remove("hm-in", "hm-open"); if (I) I.dispose(); },
  };
}
