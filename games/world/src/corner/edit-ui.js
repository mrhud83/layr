// The build controls: one iron button (a hammer) at the lower left opens the tray; the tray shows
// five categories, each opening to its pieces. Picking a piece drops it into the middle of the
// view, chosen, ready to drag; walls, lanes and streams are drawn by dragging a finger. While a
// piece is chosen a gold ring lies round it on the ground with two handles (turn, size) and two
// buttons above the tray (copy, tear down). Undo and redo sit at the upper left while building.
// Few words: icons, one short name each.
import { CATALOG } from "./edit.js";

const CSS = (U) => `
.ed-btn, .ed-round { position: fixed; z-index: 33; width: 52px; height: 52px; padding: 0; border: 0; border-radius: 50%; cursor: pointer; color: #c9a964;
  display: grid; place-items: center; -webkit-tap-highlight-color: transparent; touch-action: manipulation;
  background: radial-gradient(circle at 38% 32%, rgba(255,236,205,0.16), rgba(0,0,0,0.35) 70%), ${U("metal.webp")} 0 0 / 192px, #1a1d22;
  box-shadow: inset 1px 1px 0 rgba(255,240,215,0.3), inset -1px -1px 0 rgba(0,0,0,0.85), 0 0 0 1px rgba(0,0,0,0.6), 0 3px 6px rgba(0,0,0,0.55);
  transition: transform 0.12s ease-out, opacity 0.2s; }
.ed-btn:active, .ed-round:active { transform: scale(0.92); box-shadow: inset 1px 2px 5px rgba(0,0,0,0.95), 0 0 0 1px rgba(0,0,0,0.6); color: #f0d48e; }
.ed-btn svg, .ed-round svg { width: 28px; height: 28px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 -1px 0 rgba(0,0,0,0.9)); }
.ed-btn { left: calc(18px + env(safe-area-inset-left)); bottom: calc(36px + env(safe-area-inset-bottom)); }
.ed-btn.on { color: #f3d891; box-shadow: inset 0 0 0 1.5px rgba(201,169,100,0.95), inset 1px 2px 4px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,0,0,0.6); }
.ed-btn[hidden], .ed-round[hidden], .ed-tray[hidden], .ed-acts[hidden], .ed-knob[hidden], .ed-hint[hidden] { display: none; }
.ed-on .ed-btn { bottom: calc(168px + env(safe-area-inset-bottom)); }
.ed-on .cs-tab, .ed-on .st-go { opacity: 0; pointer-events: none; }
.ed-undo { left: calc(14px + env(safe-area-inset-left)); top: calc(14px + env(safe-area-inset-top)); width: 46px; height: 46px; }
.ed-redo { left: calc(68px + env(safe-area-inset-left)); top: calc(14px + env(safe-area-inset-top)); width: 46px; height: 46px; }
.ed-round:disabled { opacity: 0.35; }
.ed-reset { right: calc(14px + env(safe-area-inset-right)); top: calc(14px + env(safe-area-inset-top)); width: 46px; height: 46px; color: #b8a58a; }
.ed-reset.sure { color: #ff9a6a; box-shadow: inset 0 0 0 1.5px rgba(255,140,90,0.9), 0 0 12px rgba(255,120,60,0.5); animation: ed-shake 0.3s; }
@keyframes ed-shake { 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } }

.ed-tray { position: fixed; left: 0; right: 0; bottom: 0; z-index: 32; max-width: 560px; margin: 0 auto; padding: 10px 8px calc(12px + env(safe-area-inset-bottom));
  color: #ebe6da; font: 600 10.5px/1 "CS Caps", Georgia, serif; letter-spacing: 0.14em; text-transform: uppercase; -webkit-user-select: none; user-select: none;
  background: linear-gradient(180deg, rgba(255,236,205,0.12), rgba(0,0,0,0) 3px), ${U("metal.webp")} 0 0 / 192px, #15171b;
  box-shadow: inset 0 1px 0 rgba(255,240,215,0.35), 0 -6px 20px rgba(0,0,0,0.55); transform: translateY(0); transition: transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1.2); }
.ed-tray.hide { transform: translateY(110%); }
@media (min-width: 561px) { .ed-tray { border-radius: 3px 3px 0 0; } }
.ed-row { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 2px 4px 4px; }
.ed-row::-webkit-scrollbar { display: none; }
.ed-tile { flex: none; width: 60px; height: 82px; padding: 6px 0 0; border: 0; border-radius: 4px; cursor: pointer; color: #c9a964; display: flex; flex-direction: column; align-items: center; gap: 7px;
  font: inherit; letter-spacing: inherit; text-transform: inherit; -webkit-tap-highlight-color: transparent; touch-action: manipulation;
  background: radial-gradient(circle at 50% 30%, rgba(0,0,0,0.05), rgba(0,0,0,0.5)), ${U("metal.webp")} 0 0 / 192px, #101215;
  box-shadow: inset 1px 1px 0 rgba(0,0,0,0.9), inset 2px 3px 5px rgba(0,0,0,0.7), inset -1px -1px 0 rgba(255,236,205,0.12); transition: transform 0.1s; }
.ed-tile span { color: #d8d0bf; text-shadow: 0 -1px 0 rgba(0,0,0,0.9); max-width: 62px; line-height: 1.15; text-align: center; }
.ed-tile svg { width: 40px; height: 40px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 -1px 0 rgba(0,0,0,0.95)); }
.ed-tile:active { transform: scale(0.93); }
.ed-tile.on { color: #f3d891; box-shadow: inset 0 0 0 1.5px rgba(201,169,100,0.9), inset 2px 3px 5px rgba(0,0,0,0.7); }
.ed-tile.back { width: 44px; }

.ed-acts { position: fixed; left: 50%; bottom: calc(160px + env(safe-area-inset-bottom)); z-index: 33; display: flex; gap: 14px; transform: translateX(-50%); }
.ed-acts .ed-round { position: static; }
.ed-acts .ed-del { color: #e88a5c; }
.ed-knob { position: fixed; z-index: 33; width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%; border: 0; padding: 0; cursor: grab; touch-action: none; color: #1a1408;
  display: grid; place-items: center; background: radial-gradient(circle at 38% 32%, #ffe7a8, #c9a964 55%, #7c5f28); box-shadow: 0 0 0 1px rgba(0,0,0,0.7), 0 2px 5px rgba(0,0,0,0.6); }
.ed-knob svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ed-hint { position: fixed; left: 50%; bottom: calc(160px + env(safe-area-inset-bottom)); z-index: 33; transform: translateX(-50%); padding: 7px 14px; border-radius: 3px;
  color: #ebe6da; font: 500 15px/1.2 "CS Book", "EB Garamond", Georgia, serif; background: rgba(10,11,13,0.82); box-shadow: inset 0 0 0 1px rgba(201,169,100,0.35); pointer-events: none; }
`;

const S = (d, extra = "") => `<svg viewBox="0 0 48 48" aria-hidden="true" ${extra}>${d}</svg>`;
const I = {
  hammer: S(`<path d="M27 12l9 9-4 4-9-9z"/><path d="M23 16l-3-3 4-4 4 3"/><path d="M27.5 20.5L10 38l-1-1"/><path d="M10 38l2 2 17-17"/>`),
  done: S(`<path d="M11 25l9 9 17-19"/>`),
  undo: S(`<path d="M16 18H29a9 9 0 010 18H18"/><path d="M21 12l-6 6 6 6"/>`),
  redo: S(`<path d="M32 18H19a9 9 0 000 18H30"/><path d="M27 12l6 6-6 6"/>`),
  copy: S(`<rect x="15" y="15" width="20" height="20" rx="2"/><path d="M12 30V13a1 1 0 011-1h17"/>`),
  del: S(`<path d="M14 36l20-20M18 14l-4 4 6 6M30 34l4-4-6-6"/><circle cx="31" cy="15" r="3"/>`),
  rot: S(`<path d="M34 20a11 11 0 10 1 9"/><path d="M35 11v9h-9"/>`),
  size: S(`<path d="M14 34L34 14M22 14h12v12M26 34H14V22"/>`),
  back: S(`<path d="M28 12L16 24l12 12"/>`),
  reset: S(`<path d="M12 36h24M16 36V24l8-7 8 7v12"/><path d="M21 31l6-6M27 31l-6-6"/>`),
  buildings: S(`<path d="M8 38V22l10-9 10 9v16M8 38h32M28 38V26l6-5 6 5v12"/><path d="M15 38v-7h6v7"/>`),
  walls: S(`<path d="M8 36V18l3-4 3 4v18M17 36V18l3-4 3 4v18M26 36V18l3-4 3 4v18M35 36V18l3-4 3 4v18M7 26h34"/>`),
  ground: S(`<path d="M6 36c8-6 14 2 20-3s10-6 16-3"/><path d="M8 28c6-4 12 1 17-2"/><path d="M28 18c3-2 6-2 9 0"/>`),
  nature: S(`<path d="M24 40V26"/><path d="M24 30c-9 0-13-5-11-11 1-5 6-8 11-8s10 3 11 8c2 6-2 11-11 11z"/><path d="M24 26l-4-4M24 29l5-5"/>`),
  props: S(`<path d="M14 14h20l-2 24H16z"/><path d="M13 21h22M13 31h22"/><ellipse cx="24" cy="14" rx="10" ry="2.5"/>`),
  cottage: S(`<path d="M9 38V24M39 38V24M6 26L24 11l18 15M9 38h30"/><path d="M20 38v-8h8v8"/>`),
  longhouse: S(`<path d="M5 37V26M43 37V26M3 28l8-10h26l8 10M5 37h38"/><path d="M21 37v-6h6v6"/>`),
  barn: S(`<path d="M8 38V20l16-9 16 9v18zM8 38h32"/><path d="M18 38V26h12v12M18 26l12 12M30 26L18 38"/>`),
  townhouse: S(`<path d="M14 38V16l10-8 10 8v22M12 26h24M14 38h20"/><path d="M19 20h3v3h-3zM26 20h3v3h-3zM21 38v-6h6v6"/>`),
  church: S(`<path d="M30 38V14l5-8 5 8v24M8 38V24l11-6 11 6M8 38h32"/><path d="M35 18v4M17 38v-6h4v6"/>`),
  jail: S(`<path d="M10 38V16h28v22M8 16h32l-16-8zM10 38h28M16 16v22M22 16v22M28 16v22M34 16v22"/>`),
  palisade: S(`<path d="M9 38V16l3-5 3 5v22M18 38V14l3-5 3 5v24M27 38V16l3-5 3 5v22M36 38V14l3-5 3 5v24M7 22h35M7 32h35"/>`),
  stonewall: S(`<path d="M6 38h36M6 38V22h36v16M6 30h36M14 22v8M26 22v8M38 22v8M10 30v8M20 30v8M32 30v8"/>`),
  gate: S(`<path d="M10 40V12M38 40V12M7 12h34M13 40V18h10v22M25 40V18h10v22M13 22l10 14M25 36l10-14"/>`),
  lane: S(`<path d="M14 40c2-10 6-16 6-32M34 40c-2-10-6-16-6-32"/><path d="M24 36v-4M24 26v-4M24 16v-3"/>`),
  stream: S(`<path d="M8 14c6-3 10 3 16 0s10-3 16 0M8 24c6-3 10 3 16 0s10-3 16 0M8 34c6-3 10 3 16 0s10-3 16 0"/>`),
  pond: S(`<path d="M8 26c0-7 7-11 16-11s16 4 16 11-7 10-16 10S8 33 8 26z"/><path d="M16 26c3-2 6 2 9 0s5-1 7 0"/>`),
  bridge: S(`<path d="M4 30c6-8 34-8 40 0M4 30v8M44 30v8M12 25v-8M24 23v-8M36 25v-8M8 19c8-4 24-4 32 0"/><path d="M8 40c4-2 8 2 12 0s8-2 12 0 8 2 12 0"/>`),
  tree: S(`<path d="M24 42V28M24 34l-5-5M24 31l6-5"/><path d="M12 24c-4-6 1-14 8-13 2-5 11-5 13 1 7 0 9 9 4 13-1 5-8 7-13 4-5 3-12 1-12-5z"/>`),
  tree2: S(`<path d="M24 42V24M24 32l-6-6M24 28l5-5"/><path d="M10 22c0-8 6-14 14-14s14 6 14 14c0 5-5 8-14 8s-14-3-14-8z"/>`),
  fruit: S(`<path d="M24 42V30M24 34c-3-2-5-6-5-9"/><path d="M12 22c0-7 5-11 12-11s12 4 12 11-5 9-12 9-12-2-12-9z"/><circle cx="18" cy="22" r="1.6"/><circle cx="28" cy="19" r="1.6"/><circle cx="26" cy="26" r="1.6"/>`),
  birch: S(`<path d="M24 42V12M24 30l-5-4M24 22l5-4"/><path d="M24 8c-6 4-9 10-9 16s4 10 9 10 9-4 9-10-3-12-9-16z"/>`),
  bush: S(`<path d="M8 36c-2-6 3-11 8-10 1-5 8-7 12-3 4-3 11-1 11 5 4 1 4 7 1 8z"/><path d="M8 36h33"/>`),
  rock: S(`<path d="M7 36l5-12 9-6 10 2 8 8 3 8z"/><path d="M21 18l3 9-6 9M24 27l9 1"/>`),
  barrel: S(`<path d="M15 10h18c3 8 3 20 0 28H15c-3-8-3-20 0-28z"/><path d="M13 18h22M13 30h22"/>`),
  crate: S(`<rect x="10" y="12" width="28" height="26"/><path d="M10 12l28 26M38 12L10 38M10 25h28"/>`),
  bucket: S(`<path d="M13 18h22l-3 20H16z"/><path d="M13 18c0-8 22-8 22 0"/><path d="M14 25h20"/>`),
  basket: S(`<path d="M9 22h30l-4 16H13z"/><path d="M14 22c0-10 20-10 20 0M12 28h24M12 33h24M19 22l-1 16M29 22l1 16"/>`),
  cart: S(`<path d="M6 24h26l4-8M8 24l2-8h22"/><circle cx="18" cy="31" r="7"/><path d="M18 24v14M11 31h14M32 24l10 10"/>`),
  woodpile: S(`<circle cx="14" cy="34" r="4"/><circle cx="24" cy="34" r="4"/><circle cx="34" cy="34" r="4"/><circle cx="19" cy="26" r="4"/><circle cx="29" cy="26" r="4"/><circle cx="24" cy="18" r="4"/>`),
  logs: S(`<path d="M8 34h28M8 26h28"/><ellipse cx="36" cy="30" rx="3" ry="4"/><ellipse cx="36" cy="22" rx="3" ry="4"/><path d="M8 18h28M8 34V18"/>`),
};

function addStyles(css) {
  try { const s = new CSSStyleSheet(); s.replaceSync(css); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }
  catch { const e = document.createElement("style"); e.textContent = css; document.head.appendChild(e); }
}
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

export function makeEditUI({ base = "/art/real/", edit, isStreet = () => false }) {
  const U = (f) => `url("${base}ui/${f}")`;
  addStyles(CSS(U));
  const btn = el("button", "ed-btn", I.hammer); btn.setAttribute("aria-label", "Build");
  const undo = el("button", "ed-round ed-undo", I.undo), redo = el("button", "ed-round ed-redo", I.redo);
  undo.setAttribute("aria-label", "Undo"); redo.setAttribute("aria-label", "Redo");
  const reset = el("button", "ed-round ed-reset", I.reset); reset.setAttribute("aria-label", "Reset the territory");
  const tray = el("div", "ed-tray hide"), row = el("div", "ed-row");
  tray.append(row); tray.hidden = true;
  const acts = el("div", "ed-acts"), bCopy = el("button", "ed-round ed-copy", I.copy), bDel = el("button", "ed-round ed-del", I.del);
  bCopy.setAttribute("aria-label", "Copy"); bDel.setAttribute("aria-label", "Tear down"); acts.append(bCopy, bDel);
  const kRot = el("button", "ed-knob ed-krot", I.rot), kSize = el("button", "ed-knob ed-ksize", I.size);
  kRot.setAttribute("aria-label", "Turn"); kSize.setAttribute("aria-label", "Size");
  const hint = el("div", "ed-hint"); hint.textContent = "Drag to draw";
  for (const e of [undo, redo, reset, acts, kRot, kSize, hint]) e.hidden = true;
  document.body.append(btn, undo, redo, reset, tray, acts, kRot, kSize, hint);

  let cat = null, sure = 0;
  const tile = (icon, name, cls = "") => { const b = el("button", "ed-tile " + cls, (I[icon] || I.props) + (name ? `<span>${name}</span>` : "")); b.dataset.k = icon; return b; };
  function fill() {
    row.textContent = "";
    if (!cat) {
      for (const c of CATALOG) { const b = tile(c.id, c.name, "cat"); b.onclick = () => { cat = c; fill(); }; row.append(b); }
      return;
    }
    const back = tile("back", "", "back"); back.onclick = () => { cat = null; edit.arm(null); fill(); }; row.append(back);
    const st = edit.state();
    for (const it of cat.items) {
      const b = tile(it.kind, it.name, "item" + (st.armed === it.kind ? " on" : ""));
      b.onclick = () => {
        if (edit.isLine(it.kind)) { edit.arm(edit.state().armed === it.kind ? null : it.kind); fill(); return; }
        edit.arm(null); edit.place(it.kind); fill();
      };
      row.append(b);
    }
  }
  function open(on) {
    edit.setActive(on);
    btn.classList.toggle("on", on); btn.innerHTML = on ? I.done : I.hammer; btn.setAttribute("aria-label", on ? "Done" : "Build");
    document.body.classList.toggle("ed-on", on);
    tray.hidden = false; requestAnimationFrame(() => tray.classList.toggle("hide", !on));
    if (!on) { cat = null; setTimeout(() => { if (!edit.state().active) tray.hidden = true; }, 260); }
    fill(); update(edit.state());
  }
  btn.onclick = () => open(!edit.state().active);
  undo.onclick = () => edit.undo(); redo.onclick = () => edit.redo();
  // reset asks once: a second tap within three seconds takes the territory back to as generated
  reset.onclick = () => {
    if (!sure) { reset.classList.add("sure"); sure = setTimeout(() => { sure = 0; reset.classList.remove("sure"); }, 3000); return; }
    clearTimeout(sure); sure = 0; reset.classList.remove("sure"); edit.reset();
  };
  bCopy.onclick = () => edit.duplicate(); bDel.onclick = () => edit.tearDown();
  // the handles: drag them round the ring
  for (const [k, kind] of [[kRot, "rot"], [kSize, "size"]]) {
    k.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); k.setPointerCapture(e.pointerId); edit.knobDrag(kind, "start", e.clientX, e.clientY); k.dataset.on = "1"; });
    k.addEventListener("pointermove", (e) => { if (k.dataset.on) edit.knobDrag(kind, "move", e.clientX, e.clientY); });
    const end = (e) => { if (!k.dataset.on) return; delete k.dataset.on; edit.knobDrag(kind, "end", e.clientX, e.clientY); };
    k.addEventListener("pointerup", end); k.addEventListener("pointercancel", end);
  }

  function update(st) {
    const street = isStreet();
    btn.hidden = street;
    undo.hidden = redo.hidden = reset.hidden = !st.active || street;
    undo.disabled = !st.undo; redo.disabled = !st.redo;
    acts.hidden = !st.active || !st.sel || !!st.armed;
    hint.hidden = !st.active || !st.armed;
    if (st.active && cat) for (const b of row.querySelectorAll(".item")) b.classList.toggle("on", b.dataset.k === st.armed);
  }
  let wasStreet = false;
  function knobs(k) {
    // street view has the lower left for its walking stick: the tray closes and the hammer hides
    if (isStreet() !== wasStreet) { wasStreet = isStreet(); if (wasStreet && edit.state().active) open(false); update(edit.state()); }
    const st = edit.state(), show = st.active && st.sel && k && !st.armed;
    for (const [e, p] of [[kRot, show && k.rot], [kSize, show && k.size]]) {
      e.hidden = !p;
      if (p) { e.style.left = p[0].toFixed(1) + "px"; e.style.top = p[1].toFixed(1) + "px"; }
    }
  }
  return {
    update, knobs, open,
    destroy() { for (const e of [btn, undo, redo, reset, tray, acts, kRot, kSize, hint]) e.remove(); document.body.classList.remove("ed-on"); },
  };
}
