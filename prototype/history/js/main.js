import { NOW, eraAt, yaAt, sAt, setDeepest, fmtTime, fmtWhen, ageName, rgb, presence, windowOf } from "./time.js";
import { svg as iconSvg, iconFor } from "./icons.js";
import { sceneAt, SETTINGS } from "./paleo.js";
import * as src from "./sources.js";
import { fmtDist, compass } from "./sources.js";
import * as nar from "./narrator.js";
import { Voice } from "./narrator.js";
import * as auth from "./auth.js";
import { createMap } from "./mapview.js";
import { createGround } from "./ground.js";
import { createDial } from "./dial.js";

const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const paras = t => esc(t).split(/\n{2,}|\n/).filter(x => x.trim()).map(x => `<p>${x}</p>`).join("");
const ICON = {
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  route: '<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8 17.5c6 0 2-9 8-11"/></svg>',
  more: '<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg>',
  play: '<svg viewBox="0 0 24 24" class="fill"><path d="M8 5.5v13l11-6.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" class="fill"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
  ear: '<svg viewBox="0 0 24 24"><path d="M4 13v-1a8 8 0 0116 0v1"/><rect x="3" y="13" width="4" height="7" rx="1.6"/><rect x="17" y="13" width="4" height="7" rx="1.6"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M9 4L3 6.5v13.500L9 17.500l6 2.500 6-2.500V4l-6 2.500z M9 4v13.500 M15 6.500V20"/></svg>',
};

const S = {
  loc: null, origin: null, visiting: false, place: null,
  finds: [], context: [], bedrock: null, scenes: [], counts: { records: 0, fossils: 0 }, res: null,
  s: 0, era: eraAt(0), mode: "map", modern: 1, modernTarget: 1, view3d: false,
  selected: null, card: null, route: null, routeMode: "walk", tour: null, show: null, busy: false,
};
let map, ground, dial, frame = 0, watchId = null;

// ---------- small helpers ----------
let toastT = 0;
function toast(msg, ms = 3200) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, ms); }
function setBusy(text) { S.busy = !!text; $("#placeBtn").classList.toggle("busy", !!text); if (text) $("#placeSub").textContent = text; else $("#placeSub").textContent = S.res?.place_line || [S.place?.town, S.place?.state].filter(Boolean).join(", ") || "Field report"; }
const whenText = f => f.born == null ? "Undated" : f.gone != null && Math.abs(f.gone - f.born) > 1 ? `${fmtWhen(f.born)} to ${fmtWhen(f.gone)}` : fmtWhen(f.born);
const whereText = f => f.underfoot ? "Under your feet" : `${fmtDist(f.dist)} ${compass(f.bearing)}`;
const minutes = sec => { const m = Math.max(1, Math.round(sec / 60)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr ${m % 60} min`; };

// ---------- time ----------
function localEra(ya) {
  let best = null;
  for (const e of S.res?.eras || []) {
    const a = NOW - e.to_year, b = NOW - e.from_year;
    if (ya >= Math.min(a, b) - 0.5 && ya <= Math.max(a, b) + 0.5 && (!best || Math.abs(b - a) < best.span)) best = { ...e, span: Math.abs(b - a) };
  }
  return best;
}
function applyTime() {
  frame = 0;
  const e = S.era = eraAt(S.s);
  const sc = e.scene = sceneAt(S.scenes, e.ya, S.s); // what the land was, once the dial is in prehistory
  if (Math.abs(S.modern - S.modernTarget) > 0.01) { S.modern += (S.modernTarget - S.modern) * 0.18; schedule(); } else S.modern = S.modernTarget;
  map?.applyEra(e, S.modern);
  ground?.applyEra(e);
  const y = fmtTime(e.ya), yearEl = $("#year");
  if (yearEl.textContent !== y) { yearEl.textContent = y; yearEl.classList.toggle("long", y.length > 9); }
  const le = localEra(e.ya), n = S.finds.reduce((k, f) => k + (presence(f, S.s) > 0.5 ? 1 : 0), 0);
  const deep = sc.k > 0.5;
  $("#eraName").textContent = deep ? `${sc.name} · ${ageName(e.ya)}` : le ? `${le.title} · ${ageName(e.ya)}` : ageName(e.ya);
  $("#eraLine").textContent = deep ? sc.line + (/regional/i.test(sc.source || "") ? " (regional rock column)" : "") : le ? le.line : S.finds.length ? (n ? `${n} ${n === 1 ? "place" : "places"} on record within five miles.` : "No located records from this time.") : "";
  // the controls take their colour, shape and line work from the era
  const tri = c => `${c[0] | 0} ${c[1] | 0} ${c[2] | 0}`;
  setVar("--ui-rgb", tri(e.ui)); setVar("--ink-rgb", tri(e.text)); setVar("--accent-rgb", tri(e.accent)); setVar("--ui-a", e.glass.toFixed(2));
  setVar("--round", e.round.toFixed(2)); setVar("--rule", e.rule.toFixed(2)); setVar("--paper", e.paper.toFixed(2));
  setVar("--pin-fill", tri(e.pin.fill)); setVar("--pin-line", tri(e.pin.line)); setVar("--pin-glyph", tri(e.pin.glyph)); setVar("--on-accent", tri(e.pin.on));
  const dark = e.dark > 0.5, body = document.body.classList;
  if (body.contains("dark") !== dark) { body.toggle("dark", dark); document.querySelector('meta[name="theme-color"]').content = rgb(e.land); }
  if (body.contains("print") !== e.rule > 0.45) body.toggle("print", e.rule > 0.45);
  dial?.setInk(e.text, rgb(e.accent));
  if (S.selected && S.card === "find" && presence(S.selected, S.s) < 0.15) select(null);
}
const vars = {};
function setVar(k, v) { if (vars[k] !== v) { vars[k] = v; document.documentElement.style.setProperty(k, v); } }
function schedule() { if (!frame) frame = requestAnimationFrame(applyTime); }

// ---------- finds ----------
function setFinds(list) {
  let oldest = 0;
  for (const f of list) {
    if (!f.underfoot) { f.dist = src.distance(S.loc, f); f.bearing = src.bearing(S.loc, f); }
    if (f.born > oldest) oldest = f.born;
  }
  if (oldest > 2e7) setDeepest(oldest * 1.04);
  for (const f of list) { f.win = windowOf(f); if (!f.icon) f.icon = iconFor(f); }
  S.finds = list;
  map?.setFinds(list); ground?.setFinds(list);
  dial?.rebuild();
  dial?.setDots(list.map(f => f.born == null ? null : f.gone != null && f.win[1] - f.win[0] < 0.08 ? (f.win[0] + f.win[1]) / 2 : sAt(f.born)).filter(v => v != null));
  schedule();
}

function select(f, opts = {}) {
  S.selected = f;
  map?.setSelected(f); ground?.setSelected(f);
  if (!f) { if (S.card === "find") showCard(null); return; }
  if (presence(f, S.s) < 0.6) dial.go(Math.min(f.win[1], Math.max(f.win[0], (f.win[0] + Math.min(f.win[1], f.win[0] + 0.1)) / 2)));
  showCard("find");
  if (S.mode === "map" && !f.underfoot && opts.fly !== false) map.showFind(f, { top: 110, bottom: Math.min(innerHeight * 0.5, dockH() + 210), left: 30, right: 60 });
  if (S.mode === "ground" && !f.underfoot) ground.lookAt(f.bearing);
}

// ---------- the card above the dock ----------
const dockH = () => $("#dock").offsetHeight;
function showCard(kind) {
  S.card = kind;
  const el = $("#card");
  if (!kind) { el.hidden = true; $("#overviewBtn").hidden = !S.res; layoutInsets(); return; }
  $("#overviewBtn").hidden = true;
  el.hidden = false; el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
  if (kind === "find") renderFindCard();
  if (kind === "route") renderRouteCard();
  if (kind === "show") renderShowCard();
  layoutInsets();
}
function renderFindCard() {
  const f = S.selected;
  $("#card").innerHTML = `
    <div class="card-head">
      ${f.thumb ? `<img class="thumb" src="${esc(f.thumb)}" alt="">` : `<span class="kind">${iconSvg(f.icon)}</span>`}
      <div style="min-width:0;flex:1"><h3>${esc(f.title)}</h3>
        <div class="meta"><span class="when">${esc(whenText(f))}</span><span class="dotsep">${esc(whereText(f))}</span>${f.approx ? '<span class="dotsep">approximate location</span>' : ""}</div></div>
      <button class="card-x" data-act="close" aria-label="Close">${ICON.x}</button>
    </div>
    <p class="hook">${esc(f.hook || "")}</p>
    <div class="actions">
      <button class="btn" data-act="more">${ICON.more}Read more</button>
      ${f.underfoot ? "" : `<button class="btn go" data-act="route">${ICON.route}Route</button>`}
    </div>`;
}
function renderRouteCard() {
  const r = S.route, f = r.dest, walkable = r.mode !== "drive" && r.meters <= 3300;
  $("#card").innerHTML = `
    <div class="card-head"><div style="min-width:0;flex:1"><span class="label">Route to</span><h3>${esc(f.title)}</h3></div>
      <button class="card-x" data-act="endroute" aria-label="End route">${ICON.x}</button></div>
    <div class="modes">${["walk", "drive", "direct"].map(m => `<button data-mode="${m}" class="${S.routeMode === m ? "on" : ""}">${m[0].toUpperCase() + m.slice(1)}</button>`).join("")}</div>
    <div class="route-line"><b>${r.pending ? "…" : fmtDist(r.meters)}</b><span>${r.pending ? "Finding the way" : `${minutes(r.seconds)}${r.mode === "direct" ? ", straight line" : r.mode === "walk" ? " on foot" : " by car"}${r.fallback ? " (no path found, showing direct)" : ""}`}</span></div>
    <div class="actions" style="margin-top:12px">
      <button class="btn go" data-act="tour" ${walkable && !r.pending ? "" : "disabled"}>${ICON.ear}${walkable ? "Audio tour" : "Tour: walks under 2 mi"}</button>
      <button class="btn" data-act="${S.mode === "map" ? "toground" : "tomap"}" style="flex:0 0 auto">${S.mode === "map" ? ICON.eye : ICON.map}</button>
    </div>`;
}
function renderShowCard() {
  const sh = S.show;
  $("#card").innerHTML = `
    <div class="card-head"><div style="min-width:0;flex:1"><span class="label">${esc(sh.label)}</span><h3>${esc(sh.title)}</h3></div>
      <button class="card-x" data-act="stopshow" aria-label="Stop">${ICON.x}</button></div>
    <p class="caption" id="caption">${sh.loading ? '<em>Writing the tour from the records along your path…</em>' : ""}</p>
    <div class="progress"><i id="showBar"></i></div>
    <div class="actions">
      <button class="btn go" data-act="toggleshow" ${sh.loading ? "disabled" : ""}>${ICON.pause}<span>Pause</span></button>
      ${sh.kind === "tour" ? `<button class="btn" data-act="nextpart" ${sh.loading ? "disabled" : ""}>Next stop</button>` : ""}
    </div>`;
}
$("#card").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const act = b.dataset.act;
  if (b.dataset.mode) { S.routeMode = b.dataset.mode; startRoute(S.route.dest); return; }
  if (act === "close") select(null);
  if (act === "more") openFind(S.selected);
  if (act === "route") startRoute(S.selected);
  if (act === "endroute") endRoute();
  if (act === "tour") startTour();
  if (act === "toground") setMode("ground");
  if (act === "tomap") setMode("map");
  if (act === "stopshow") stopShow();
  if (act === "toggleshow") toggleShow(b);
  if (act === "nextpart") playPart(S.show.i + 1);
});

// ---------- routes ----------
async function startRoute(f) {
  closeSheet();
  S.route = { dest: f, mode: S.routeMode, pending: true, meters: 0, seconds: 0 };
  select(f, { fly: false }); showCard("route");
  const r = await src.route(S.loc, f, S.routeMode);
  if (!S.route || S.route.dest !== f) return;
  S.route = { ...r, dest: f, mode: r.mode, along: src.alongRoute(r.coords, S.finds.filter(x => x !== f && !x.underfoot)) };
  map.setRoute(r.coords); ground.setRoute(r.coords);
  if (S.mode === "map") map.fitRoute(r.coords, { top: 110, bottom: Math.min(innerHeight * 0.55, dockH() + $("#card").offsetHeight + 40), left: 44, right: 64 });
  else ground.lookAt(routeAim());
  if (S.card === "route") renderRouteCard();
}
/** The compass bearing to face to follow the route: the first point on it at least 40 m away. */
function routeAim() {
  const c = S.route.coords, far = c.find(p => src.distance(S.loc, { lon: p[0], lat: p[1] }) > 40) || c[c.length - 1];
  return src.bearing(S.loc, { lon: far[0], lat: far[1] });
}
function endRoute() { stopShow(true); S.route = null; map.setRoute(null); ground.setRoute(null); showCard(S.selected ? "find" : null); }

// ---------- narration: the history where you are, and walking tours ----------
function speak(text, onSentence, onEnd) {
  const list = Voice.sentences(text);
  const t0 = performance.now();
  const silent = () => { let i = 0; const next = () => { if (!S.show || S.show.silentStop) return; if (i >= list.length) return onEnd(); onSentence(i, list.length, list[i]); S.show.timer = setTimeout(next, 900 + list[i++].length * 55); }; next(); };
  if (!Voice.available) return silent(); // no speech on this device: show the sentences at reading pace
  // a browser whose voice fails at once ends every sentence instantly: fall back to captions
  Voice.say(text, (i, n) => i < 0 ? (performance.now() - t0 < 300 * list.length ? silent() : onEnd()) : onSentence(i, n, list[i]));
}
function caption(text) { const c = $("#caption"); if (c) c.textContent = text; }
function bar(k) { const b = $("#showBar"); if (b) b.style.width = `${Math.round(k * 100)}%`; }

function playOverview() {
  if (!S.res) return;
  Voice.prime();
  closeSheet(); stopShow(true);
  S.show = { kind: "overview", label: "History where you are", title: S.res.place_title || "Where you stand", follow: true };
  showCard("show");
  dial.go(0);
  speak(S.res.overview_script, (i, n, text) => {
    caption(text); bar((i + 1) / n);
    if (S.show?.follow && n > 1) dial.go(Math.pow(i / (n - 1), 1.15));
  }, () => { if (S.show?.kind === "overview") { S.show = null; showCard(S.selected ? "find" : null); } });
}

async function startTour() {
  const r = S.route; if (!r?.along) return;
  Voice.prime(); // iPhone only lets a page speak later if speech began on a tap
  stopShow(true);
  S.show = { kind: "tour", label: `Walking tour · ${fmtDist(r.meters)}`, title: r.dest.title, loading: true, i: -1, parts: [] };
  showCard("show");
  const near = r.along.near.filter(n => n.find.curated || n.find.rank > 2).slice(0, 7);
  const input = { place: S.place, dest: r.dest, total: r.meters, near };
  let t;
  try { t = nar.hasKey() ? await nar.tour(input) : nar.plainTour(input); }
  catch (e) { console.warn(e); toast(nar.explain(e)); t = nar.plainTour(input); }
  if (S.show?.kind !== "tour" || !S.show.loading) return;
  const parts = [{ title: "Setting off", text: t.intro, at: 0 }];
  for (const st of t.stops || []) { const n = near[st.ref]; if (n) parts.push({ title: st.title || n.find.title, text: st.text, at: n.at, find: n.find }); }
  parts.sort((a, b) => a.at - b.at);
  parts.push({ title: r.dest.title, text: t.arrival, at: r.meters, find: r.dest });
  Object.assign(S.show, { loading: false, parts });
  renderShowCard(); playPart(0);
}
function playPart(i) {
  const sh = S.show; if (!sh || sh.kind !== "tour") return;
  if (i >= sh.parts.length) { toast("That was the last stop."); return; }
  sh.i = i; sh.done = false;
  const p = sh.parts[i];
  $("#card h3").textContent = p.title; $("#card .label").textContent = `Stop ${i + 1} of ${sh.parts.length} · ${p.at < 5 ? "start" : fmtDist(p.at) + " in"}`;
  if (p.find) { S.selected = p.find; map.setSelected(p.find); ground.setSelected(p.find); if (presence(p.find, S.s) < 0.6) dial.go(Math.min(p.find.win[1], p.find.win[0] + 0.02)); }
  const btn = document.querySelector('#card [data-act="toggleshow"]'); if (btn) btn.innerHTML = `${ICON.pause}<span>Pause</span>`;
  bar(0);
  speak(p.text, (k, n, text) => { caption(text); bar((k + 1) / n); }, () => { if (S.show === sh) { sh.done = true; if (i < sh.parts.length - 1) caption(`Next: ${sh.parts[i + 1].title}, ${fmtDist(Math.max(0, sh.parts[i + 1].at - (sh.progress || 0)))} ahead. It will play when you get there.`); } });
}
function toggleShow(btn) {
  if (!S.show) return;
  if (!Voice.available) return;
  if (Voice.paused) { Voice.resume(); btn.innerHTML = `${ICON.pause}<span>Pause</span>`; }
  else if (Voice.speaking) { Voice.pause(); btn.innerHTML = `${ICON.play}<span>Play</span>`; }
  else if (S.show.kind === "tour") playPart(S.show.i);
  else playOverview();
}
function stopShow(quiet) {
  if (!S.show) return;
  S.show.silentStop = true; clearTimeout(S.show.timer);
  const was = S.show; S.show = null; Voice.stop();
  if (!quiet) showCard(was.kind === "tour" && S.route ? "route" : S.selected ? "find" : null);
}
/** As you walk, start the next part when you reach it. */
function tourProgress() {
  const sh = S.show, r = S.route;
  if (!sh || sh.kind !== "tour" || sh.loading || !r?.along) return;
  let best = Infinity, at = 0;
  r.coords.forEach((c, i) => { const d = src.distance(S.loc, { lon: c[0], lat: c[1] }); if (d < best) { best = d; at = r.along.cum[i]; } });
  if (best > 120) return;
  sh.progress = at;
  const next = sh.parts[sh.i + 1];
  if (next && sh.done && at >= next.at - 35) playPart(sh.i + 1);
}

// ---------- sheets ----------
let sheetOpen = false;
function openSheet(html) {
  $("#sheetBody").innerHTML = html; $("#sheetBody").scrollTop = 0;
  const sh = $("#sheet");
  if (!sheetOpen) { sh.classList.add("off"); sh.hidden = false; $("#scrim").hidden = false; void sh.offsetWidth; sh.classList.remove("off"); }
  sh.style.transform = ""; sheetOpen = true;
}
function closeSheet() {
  if (!sheetOpen) return; sheetOpen = false; storyToken = null;
  const sh = $("#sheet"); sh.style.transform = ""; sh.classList.add("off"); $("#scrim").hidden = true;
  setTimeout(() => { if (!sheetOpen) sh.hidden = true; }, 400);
}
$("#sheetClose").onclick = closeSheet; $("#scrim").onclick = closeSheet;
{ // drag the grabber down to dismiss
  let y0 = null; const g = document.querySelector(".grab"), sh = $("#sheet");
  g.addEventListener("pointerdown", e => { y0 = e.clientY; g.setPointerCapture(e.pointerId); sh.style.transition = "none"; });
  g.addEventListener("pointermove", e => { if (y0 != null) sh.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
  g.addEventListener("pointerup", e => { const d = e.clientY - y0; y0 = null; sh.style.transition = ""; if (d > 90) closeSheet(); else sh.style.transform = ""; });
}

function findRow(f) {
  return `<button class="row" data-find="${esc(f.id)}"><span class="kind">${iconSvg(f.icon)}</span><span class="t"><b>${esc(f.title)}</b><span>${esc([f.born != null ? fmtTime(f.born, true) : "", f.hook || ""].filter(Boolean).join(" · "))}</span></span><span class="d">${esc(f.underfoot ? "here" : fmtDist(f.dist))}</span></button>`;
}
function openReport() {
  const r = S.res;
  if (!r) { openSheet(`<h1>${esc(S.place?.local || S.place?.town || "Field report")}</h1><p class="sub">Reading the records within five miles.</p>${'<div class="shimmer"></div>'.repeat(6)}`); return; }
  const near = [...S.finds].sort((a, b) => a.dist - b.dist);
  const eras = [...(r.eras || [])].sort((a, b) => b.to_year - a.to_year);
  openSheet(`
    <h1>${esc(r.place_title)}</h1>
    <p class="sub">${esc(r.place_line || "")}</p>
    <button class="play" data-act="overview">${ICON.play}<span><b>History where you are</b><i>Listen, from today back to bedrock</i></span></button>
    <span class="label">Where you stand</span>
    ${paras(r.here)}
    ${(r.report || []).map(sec => `<h2>${esc(sec.heading)}</h2>${paras(sec.body)}`).join("")}
    ${eras.length ? `<span class="label">This ground through time</span><div class="rows">${eras.map(e => `<button class="row era-row" data-era="${NOW - (e.from_year + e.to_year) / 2}"><span class="y">${esc(fmtTime(Math.max(0, NOW - e.from_year), true))}</span><span class="t"><b>${esc(e.title)}</b><span>${esc(e.line)}</span></span></button>`).join("")}</div>` : ""}
    ${S.scenes.length ? `<span class="label">The land before the map</span>${S.scenes.map(o => `<button class="scene row" style="padding:8px 0" data-era="${Math.sqrt(Math.max(o.to, 12000) * o.from)}"><span class="sw" style="background:${rgb(SETTINGS[o.key].color)}"></span><p><b>${esc(fmtTime(o.to, true))} to ${esc(fmtTime(o.from, true))} · ${esc(SETTINGS[o.key].name)}</b>${esc(o.line)}${o.background ? " (general background, not a record from this spot)" : o.source ? ` (${esc(o.source)})` : ""}</p></button>`).join("")}` : ""}
    <span class="label">Within five miles, nearest first</span>
    <div class="rows">${near.map(findRow).join("") || '<p class="note" style="padding:0 22px">No located records were found here.</p>'}</div>
    <p class="note" style="margin-top:22px">${S.counts.records} located records read from Wikipedia and Wikidata${S.bedrock ? ", bedrock and the rock column from Macrostrat" : ""}${S.counts.fossils ? ", fossil collections from the Paleobiology Database" : ""}. ${r.plain ? "Add a Claude API key in Settings and Layr will write the history of this spot from these records." : "Written by Claude from those records and, for regional background, general knowledge. Places marked approximate were located by the model."}</p>`);
}
let storyToken = null;
async function openFind(f) {
  const body = f.story ? paras(f.story) : nar.hasKey() ? '<div id="story"><div class="shimmer"></div><div class="shimmer"></div><div class="shimmer" style="width:70%"></div></div>' : paras(f.extract || f.hook || "No account on record.");
  openSheet(`
    ${f.thumb ? `<img class="hero" src="${esc(f.thumb)}" alt="">` : ""}
    <h1>${esc(f.title)}</h1>
    <div class="meta" style="margin:0 0 16px;font-size:13.5px"><span class="when">${esc(whenText(f))}</span><span class="dotsep">${esc(whereText(f))}</span>${f.heritage ? `<span class="dotsep">${esc(f.heritage)}</span>` : ""}${f.approx ? '<span class="dotsep">approximate location</span>' : ""}</div>
    <div id="storyWrap">${body}</div>
    ${f.underfoot ? "" : `<div class="stack"><button class="btn go" data-act="route">${ICON.route}Route here</button><button class="btn" data-act="see">${S.mode === "map" ? ICON.eye + "Find it in ground view" : ICON.map + "Show on map"}</button></div>`}
    <p class="note" style="margin-top:18px">${f.basis ? `How this location is known: ${esc(f.basis)}. ` : ""}${f.dateGuess ? "The date is the earliest year named in the source and may not be the founding date. " : ""}Source: ${f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.source)}</a>` : esc(f.source || "")}.</p>`);
  $("#sheetBody").dataset.find = f.id;
  if (!f.story && nar.hasKey()) {
    const token = storyToken = {};
    try {
      const text = await nar.story(f, S.place, (d, snap) => { if (storyToken === token) $("#story").innerHTML = paras(snap); });
      f.story = text.trim();
      if (storyToken === token) $("#story").innerHTML = paras(f.story);
    } catch (e) { console.warn(e); if (storyToken === token) $("#story").innerHTML = paras(f.extract || f.hook || "") + `<p class="note">${esc(nar.explain(e))}</p>`; }
  }
}
function openSettings() {
  openSheet(`
    <h1>Settings</h1>
    <p class="sub">Signed in as ${esc(auth.username())} on this phone.</p>
    <span class="label">Claude API key</span>
    <p class="note">With a key, Layr writes the history of each spot from the records it finds. The key is encrypted with your password and kept on this phone. It is sent only to the Claude API, and nobody who opens this link on another device has it.</p>
    <input class="field" id="keyField" type="password" placeholder="${nar.hasKey() ? "A key is saved. Paste a new one to replace it" : "sk-ant-..."}" autocomplete="off" autocapitalize="none" spellcheck="false">
    <div class="stack"><button class="btn go" data-act="savekey">Save key</button>${nar.hasKey() ? '<button class="btn" data-act="dropkey">Remove key</button>' : ""}</div>
    <span class="label">This spot</span>
    <div class="stack"><button class="btn" data-act="refresh">Research again</button><button class="btn" data-act="visit">Look elsewhere</button></div>
    <span class="label">Account</span>
    <div class="stack"><button class="btn" data-act="signout">Sign out</button></div>
    <span class="label">Where the facts come from</span>
    <p class="note">Located records: Wikipedia and Wikidata. Bedrock: Macrostrat. Fossils: Paleobiology Database. Map: OpenStreetMap contributors via OpenFreeMap. Terrain: Mapzen terrain tiles. Routes: OpenStreetMap routing by FOSSGIS. Place names: Nominatim. Every find links to its source.</p>`);
}
$("#sheetBody").addEventListener("click", async e => {
  const b = e.target.closest("button"); if (!b) return;
  const act = b.dataset.act, f = S.finds.find(x => x.id === (b.dataset.find || $("#sheetBody").dataset.find));
  if (b.dataset.find && f) { closeSheet(); select(f); return; }
  if (b.dataset.era) { closeSheet(); dial.go(sAt(+b.dataset.era)); return; }
  if (act === "overview") playOverview();
  if (act === "route" && f) startRoute(f);
  if (act === "see" && f) { closeSheet(); setMode(S.mode === "map" ? "ground" : "map"); select(f); }
  if (act === "savekey") {
    const k = $("#keyField").value.trim();
    if (!k) { toast("Paste a key first."); return; }
    await auth.saveApiKey(k); toast("Key saved on this phone."); closeSheet(); load(true);
  }
  if (act === "dropkey") { await auth.saveApiKey(""); toast("Key removed."); closeSheet(); }
  if (act === "refresh") { closeSheet(); load(true); }
  if (act === "visit" || act === "signout") { if (act === "signout") auth.signOut(); location.reload(); }
});

// ---------- modes and controls ----------
function layoutInsets() {
  document.documentElement.style.setProperty("--dock-h", dockH() + "px");
  ground?.setInsets(110, dockH() + ($("#card").hidden ? 0 : $("#card").offsetHeight) + 40);
}
async function setMode(m) {
  if (S.mode === m) return;
  S.mode = m;
  document.body.classList.toggle("ground", m === "ground");
  $("#modeMap").classList.toggle("on", m === "map"); $("#modeGround").classList.toggle("on", m === "ground");
  $("#heading").hidden = m !== "ground";
  ground.setActive(m === "ground");
  if (m === "ground") {
    ground.setSun(src.sunPosition(S.loc));
    if (!ground.motion && !S.motionAsked) { S.motionAsked = true; const ok = await ground.startMotion(); $("#btnMotion").setAttribute("aria-pressed", ok); if (!ok) toast("Drag to look around."); }
    if (S.route?.coords) ground.lookAt(routeAim());
    else if (S.selected && !S.selected.underfoot) ground.lookAt(S.selected.bearing);
  } else if (S.route?.coords) {
    layoutInsets();
    map.fitRoute(S.route.coords, { top: 110, bottom: Math.min(innerHeight * 0.55, dockH() + $("#card").offsetHeight + 40), left: 44, right: 64 });
  }
  if (S.card === "route") renderRouteCard();
  layoutInsets();
}
$("#modeMap").onclick = () => setMode("map");
$("#modeGround").onclick = () => setMode("ground");
$("#btnMotion").onclick = async () => {
  if (ground.motion) { ground.stopMotion(); $("#btnMotion").setAttribute("aria-pressed", "false"); toast("Drag to look around."); }
  else { const ok = await ground.startMotion(); $("#btnMotion").setAttribute("aria-pressed", ok); toast(ok ? "Aim the phone to look around." : "Motion sensors are not available here."); }
};
$("#btn3d").onclick = () => { S.view3d = !S.view3d; $("#btn3d").setAttribute("aria-pressed", S.view3d); map.set3D(S.view3d); };
$("#btnModern").onclick = () => { S.modernTarget = S.modernTarget ? 0 : 1; $("#btnModern").setAttribute("aria-pressed", !!S.modernTarget); toast(S.modernTarget ? "Today's streets shown" : "Today's streets hidden", 1400); schedule(); };
$("#btnLocate").onclick = () => map.setLocation(S.loc, true);
$("#btnRadius").onclick = () => map.overview();
$("#placeBtn").onclick = openReport;
$("#settingsBtn").onclick = openSettings;
$("#overviewBtn").onclick = playOverview;

// ---------- loading a place ----------
const CACHE = "layr.history.cache";
function cacheKey() { return `${S.origin.lat.toFixed(3)},${S.origin.lon.toFixed(3)},${nar.hasKey() ? 1 : 0}`; }
function saveCache() {
  try { localStorage.setItem(CACHE, JSON.stringify({ k: cacheKey(), t: Date.now(), v: 2, partial: S.partial, place: S.place, context: S.context, bedrock: S.bedrock, scenes: S.scenes, counts: S.counts, res: S.res, finds: S.finds.map(({ win, story, ...f }) => f) })); } catch (e) { /* storage full */ }
}
function readCache() {
  // a result with a source missing is only kept five minutes
  try { const c = JSON.parse(localStorage.getItem(CACHE) || "null"); return c && c.v === 2 && c.k === cacheKey() && Date.now() - c.t < (c.partial ? 3e5 : 7 * 864e5) ? c : null; } catch { return null; }
}
function setResearch(res) {
  S.res = res;
  $("#placeTitle").textContent = res.place_title || S.place?.town || "Layr";
  setBusy(null);
  if (!S.card) $("#overviewBtn").hidden = false;
  schedule(); layoutInsets();
  if (sheetOpen && !$("#sheetBody").dataset.find && $("#sheetBody h1")?.textContent !== "Settings") openReport();
}

async function load(force) {
  const token = S.loadToken = {};
  S.origin = { ...S.loc };
  select(null); S.res = null; $("#overviewBtn").hidden = true;
  const cached = !force && readCache();
  if (cached) {
    Object.assign(S, { place: cached.place, context: cached.context, bedrock: cached.bedrock, counts: cached.counts, scenes: cached.scenes || [] });
    $("#placeTitle").textContent = cached.res?.place_title || "Layr";
    setFinds(cached.finds); setResearch(cached.res);
    return;
  }
  setBusy("Finding where you stand");
  src.reverseGeocode(S.loc).then(p => { if (S.loadToken !== token) return; S.place = p; $("#placeTitle").textContent = p.local || p.town || "Layr"; }).catch(e => console.warn("geocode", e));
  let got;
  try { got = await src.gather(S.loc, step => { if (S.loadToken === token) setBusy(step); }); }
  catch (e) { console.warn(e); setBusy(null); toast("Could not read the records. Check your connection."); return; }
  if (S.loadToken !== token) return;
  Object.assign(S, { context: got.context, bedrock: got.bedrock, counts: got.counts, partial: got.partial, scenes: got.scenes || [] });
  setFinds(got.finds);
  if (!got.finds.length) toast("No located records within five miles of here.");
  if (nar.hasKey()) {
    setBusy("Writing the history of this spot");
    try {
      const res = await nar.research(S);
      if (S.loadToken !== token) return;
      S.scenes = nar.applyScenes(res, S.scenes);
      setFinds(nar.applyResearch(res, S)); setResearch(res);
    } catch (e) {
      console.warn(e); if (S.loadToken !== token) return;
      toast(nar.explain(e), 5000); setResearch(nar.plainResearch(S));
    }
  } else setResearch(nar.plainResearch(S));
  saveCache();
}

function onPosition(pos) {
  if (S.visiting) return;
  const l = { lat: pos.coords.latitude, lon: pos.coords.longitude, acc: pos.coords.accuracy };
  if (S.loc && src.distance(S.loc, l) < 8) return;
  S.loc = l;
  map.setLocation(l); ground.setLocation(l);
  for (const f of S.finds) if (!f.underfoot) { f.dist = src.distance(l, f); f.bearing = src.bearing(l, f); }
  ground.setFinds(S.finds);
  if (S.route?.coords) ground.setRoute(S.route.coords);
  if (S.card === "find") renderFindCard();
  tourProgress();
  if (S.origin && src.distance(S.origin, l) > 1500 && !S.busy && !S.show) { toast("You have moved. Reading the records for this spot."); load(); }
}

function start(loc, visiting) {
  S.loc = loc; S.visiting = visiting;
  $("#intro").classList.add("off");
  dial = createDial($("#dial"), v => { S.s = v; schedule(); });
  dial.onGrab(() => { if (S.show) S.show.follow = false; });
  map = createMap($("#map"), loc, { onSelect: f => { if (f) select(f, { fly: false }); else if (S.card === "find") select(null); }, onReady: schedule });
  ground = createGround($("#ground"), { onSelect: f => { if (f) select(f); else if (S.card === "find") select(null); }, onHeading: h => { $("#heading").textContent = `${compass(h)} · ${Math.round(h)}°`; } });
  ground.setLocation(loc); ground.applyEra(S.era);
  new ResizeObserver(() => { dial.resize(); layoutInsets(); }).observe($("#dock"));
  addEventListener("resize", () => { map.resize(); ground.resize(); dial.resize(); });
  dial.resize(); schedule(); layoutInsets();
  src.skyline(loc).then(sk => ground.setSkyline(sk)).catch(e => console.warn("skyline", e));
  if (!visiting && navigator.geolocation) watchId = navigator.geolocation.watchPosition(onPosition, () => {}, { enableHighAccuracy: true, maximumAge: 4000 });
  load();
  window.layr = { S, dial, map, ground, select, setMode }; // for debugging from the console
}

// ---------- intro: sign in, then choose where ----------
function showWhere() { $("#authForm").hidden = true; $("#whereStep").hidden = false; }
async function boot() {
  const q = new URLSearchParams(location.search);
  const creating = !auth.hasAccount();
  if (await auth.resume()) {
    showWhere();
    if (q.has("lat") && q.has("lon")) return start({ lat: +q.get("lat"), lon: +q.get("lon") }, true);
  } else {
    $("#authForm").hidden = false;
    $("#authTitle").textContent = creating ? "Create a sign-in for this phone" : "Sign in";
    $("#authGo").textContent = creating ? "Create sign-in" : "Sign in";
    $("#authPass2").hidden = !creating; $("#authPass2").required = creating; $("#authForgot").hidden = creating;
    if (creating) $("#authPass").autocomplete = "new-password";
  }
  $("#authForm").addEventListener("submit", async e => {
    e.preventDefault();
    const u = $("#authUser").value.trim(), p = $("#authPass").value, msg = $("#authMsg");
    msg.textContent = "";
    if (!crypto?.subtle) { msg.textContent = "This page must be opened over https."; return; }
    if (creating) {
      if (u.length < 2) { msg.textContent = "Choose a username."; return; }
      if (p.length < 8) { msg.textContent = "Use at least 8 characters."; return; }
      if (p !== $("#authPass2").value) { msg.textContent = "The passwords do not match."; return; }
      $("#authGo").disabled = true; await auth.createAccount(u, p);
    } else {
      $("#authGo").disabled = true;
      if (!await auth.signIn(u, p)) { $("#authGo").disabled = false; msg.textContent = "That username or password is not right."; return; }
    }
    $("#authPass").value = $("#authPass2").value = "";
    showWhere();
  });
  $("#authForgot").onclick = () => {
    if (confirm("Erase the sign-in and the saved API key from this phone? You can then create a new sign-in and paste the key again.")) { auth.eraseAccount(); location.reload(); }
  };
  $("#startBtn").onclick = () => {
    const b = $("#startBtn"); b.disabled = true; b.textContent = "Finding you";
    if (!navigator.geolocation) { b.textContent = "Location is not available"; return; }
    navigator.geolocation.getCurrentPosition(
      pos => start({ lat: pos.coords.latitude, lon: pos.coords.longitude, acc: pos.coords.accuracy }, false),
      err => { b.disabled = false; b.textContent = "Use my location"; toast(err.code === 1 ? "Location is turned off for this page. Allow it in Settings, or look at another place." : "Could not get a location fix. Try again outdoors.", 5000); },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 });
  };
  $("#visitForm").addEventListener("submit", async e => {
    e.preventDefault();
    const v = $("#visitInput").value.trim(); if (!v) return;
    const m = /^\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)\s*$/.exec(v);
    if (m) return start({ lat: +m[1], lon: +m[2] }, true);
    $("#visitResults").innerHTML = '<p class="fine">Searching</p>';
    try {
      const rs = await src.searchPlace(v);
      $("#visitResults").innerHTML = rs.length ? rs.map((r, i) => `<button data-i="${i}">${esc(r.name)}</button>`).join("") : '<p class="fine">Nothing found by that name.</p>';
      $("#visitResults").onclick = ev => { const b = ev.target.closest("button"); if (b) start(rs[+b.dataset.i], true); };
    } catch { $("#visitResults").innerHTML = '<p class="fine">The search is not reachable right now.</p>'; }
  });
}
boot();
