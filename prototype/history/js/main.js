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
import * as topo from "./topo.js";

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
  go: '<svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg>',
};
// what each symbol stands for, in words
const KIND = { house: "House", church: "Place of worship", grave: "Burial ground", battle: "Military site", monument: "Monument", bridge: "Bridge", water: "Water", mill: "Works", rail: "Railway", civic: "Public building", district: "District", people: "People", natural: "Landform", tree: "Open land", rock: "Bedrock", fossil: "Fossils", event: "Event", site: "Site", life: "Life of the time" };

const S = {
  loc: null, origin: null, visiting: false, place: null,
  finds: [], context: [], bedrock: null, article: null, track: [], scenes: [], counts: { records: 0, fossils: 0 }, res: null,
  s: 0, era: eraAt(0), mode: "map", modern: 1, modernTarget: 1, view3d: false,
  selected: null, card: null, route: null, routeMode: "walk", tour: null, show: null, busy: false,
  sheets: [], sheetOn: true,
  tales: [], taleI: -1,
};
let map, ground, dial, frame = 0, watchId = null;

// ---------- small helpers ----------
let toastT = 0;
function toast(msg, ms = 3200) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, ms); }
function setBusy(text) { S.busy = !!text; $("#placeBtn").classList.toggle("busy", !!text); if (text) $("#placeSub").textContent = text; else $("#placeSub").textContent = S.res?.place_line || [S.place?.town, S.place?.state].filter(Boolean).join(", ") || "Field report"; }
const whenText = f => f.born == null ? "Undated" : f.gone != null && Math.abs(f.gone - f.born) > 1 ? `${fmtWhen(f.born)} to ${fmtWhen(f.gone)}` : fmtWhen(f.born);
const whereText = f => f.underfoot ? "Under your feet" : `${fmtDist(f.dist)} ${compass(f.bearing)}`;
const whenShort = f => f.born == null ? "Undated" : f.gone != null && Math.abs(f.gone - f.born) > 1 ? `${fmtTime(f.born, true)} to ${fmtTime(f.gone, true)}` : fmtTime(f.born, true);
const whenLabel = f => f.born == null ? "Date" : f.born >= NOW - 0.5 ? "Age" : f.gone != null ? "Years" : "Since";
const fmtCoord = l => `${Math.abs(l.lat).toFixed(4)}° ${l.lat >= 0 ? "N" : "S"}   ${Math.abs(l.lon).toFixed(4)}° ${l.lon >= 0 ? "E" : "W"}`;
const cells = (list, cls = "") => `<div class="cells ${cls}">${list.map(([l, v, wide]) => `<div class="cell${wide ? " wide" : ""}"><span>${esc(l)}</span><b>${esc(v)}</b></div>`).join("")}</div>`;
const findCells = f => f.scattered ? cells([["Lived", whenShort(f), true], [f.found ? "Fossils found" : "Known from", f.found ? `${fmtDist(f.found.dist)} away` : "This region"]]) : cells([...(f.underfoot ? [["Where", "Under your feet", true]] : [["Distance", fmtDist(f.dist)], ["Bearing", `${compass(f.bearing)} ${Math.round(f.bearing)}°`]]), [whenLabel(f), whenShort(f)]]);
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
  sheetTick(e);
  map?.applyEra(e, S.modern);
  ground?.applyEra(e);
  const y = fmtTime(e.ya);
  if (y !== shown.year) { // the figure, and its unit set small beside it
    shown.year = y;
    const m = /^([\d.,]+)\s+(.+)$/.exec(y), big = m ? m[1] : y;
    document.querySelector("#year .ys").textContent = document.querySelector("#year .yr").textContent = big;
    $("#yearUnit").textContent = m ? m[2] : y === "Today" ? String(NOW) : "";
  }
  const le = localEra(e.ya), deep = sc.k > 0.5;
  let n = 0, alive = 0, near = null;
  for (const f of S.finds) if (presence(f, S.s) > 0.5) { if (f.scattered) { alive++; continue; } n++; if (!f.underfoot && (!near || f.dist < near.dist)) near = f; }
  const life = !n && alive > 0;
  setText("#statN", String(life ? alive : n)); setText("#statL", life ? "animals and plants" : n === 1 ? "place on record" : "places on record");
  const lat = e.ya >= 1.5e7 ? latitudeThen(e.ya) : null; // from the plate model
  setText("#eraName", deep ? `${sc.name} · ${ageName(e.ya)}${lat != null ? ` · then near ${Math.abs(lat).toFixed(0)}° ${lat >= 0 ? "N" : "S"}` : ""}` : le ? `${le.title} · ${ageName(e.ya)}` : ageName(e.ya));
  setText("#eraLine", deep ? sc.line + (/regional/i.test(sc.source || "") ? " (regional rock column)" : "")
    : le ? le.line
    : !S.finds.length ? ""
    : near ? `Nearest on record: ${near.title}, ${fmtDist(near.dist)} ${compass(near.bearing)}.` : n ? "The only record from this time is under your feet." : alive ? "No located records from this time. The markers are life known from the region, placed for exploring." : "No located records from this time.");
  // the controls take their colour, shape and line work from the era
  const tri = c => `${c[0] | 0} ${c[1] | 0} ${c[2] | 0}`;
  setVar("--ui-rgb", tri(e.ui)); setVar("--ink-rgb", tri(e.text)); setVar("--accent-rgb", tri(e.accent));
  setVar("--serif", e.serif > 0.5 ? "1" : "0"); setVar("--wdth", e.wdth.toFixed(1)); setVar("--wght", e.wght.toFixed(0));
  setVar("--round", e.round.toFixed(2)); setVar("--rule", e.rule.toFixed(2)); setVar("--paper", e.paper.toFixed(2));
  setVar("--pin-fill", tri(e.pin.fill)); setVar("--pin-line", tri(e.pin.line)); setVar("--pin-glyph", tri(e.pin.glyph)); setVar("--on-accent", tri(e.pin.on));
  const dark = e.dark > 0.5, body = document.body.classList;
  if (body.contains("dark") !== dark) body.toggle("dark", dark);
  const bar = S.mode === "ground" ? rgb(e.skyTop) : rgb(e.land); // the phone's status bar takes the colour of what is under it
  if (shown.bar !== bar) { shown.bar = bar; document.querySelector('meta[name="theme-color"]').content = bar; }
  if (body.contains("print") !== e.serif > 0.5) body.toggle("print", e.serif > 0.5);
  dial?.setInk(e.text, rgb(e.accent));
  if (S.selected && S.card === "find") { // a find leaves with its time, except while the dial is still on its way to it
    const k = presence(S.selected, S.s);
    if (S.heading === S.selected) { if (k >= 0.6) S.heading = null; } else if (k < 0.15) select(null);
  }
}
/** Latitude of this spot at a past time, read between the plate-model samples. Null outside what was fetched. */
function latitudeThen(ya) {
  const pts = [{ ma: 0, lat: S.loc.lat }, ...S.track], ma = ya / 1e6;
  if (pts.length < 2 || ma > pts[pts.length - 1].ma) return null;
  for (let i = 1; i < pts.length; i++) if (ma <= pts[i].ma) { const a = pts[i - 1], b = pts[i]; return a.lat + (b.lat - a.lat) * (ma - a.ma) / (b.ma - a.ma); }
  return null;
}
// ---------- period sheets: the surveyed map of the year on the dial ----------
const sheets = { cache: new Map(), want: null, state: "", timer: 0, ctl: null };
const SHEET_FROM = 16, SHEET_FULL = 26; // years back at which the surveyed sheet starts to show, and shows fully
function sheetTick(e) {
  const year = Math.floor(NOW - e.ya), want = S.sheets.length && e.ya >= SHEET_FROM && e.ya < 400 ? topo.sheetFor(S.sheets, year) : null;
  let k = want && S.sheetOn ? Math.min(1, (e.ya - SHEET_FROM) / (SHEET_FULL - SHEET_FROM)) : 0;
  if (want && year < want.year) k *= Math.max(0, 1 - (want.year - year) / 12); // the first survey fades out over the years before it
  map?.setSheetLevel(k);
  if ((want?.id || null) !== (sheets.want?.id || null)) {
    sheets.want = want; clearTimeout(sheets.timer); sheets.ctl?.abort(); sheets.ctl = null;
    if (!want) { sheets.state = ""; map?.setSheet(null); }
    else if (sheets.cache.has(want.id)) { sheets.state = "on"; map?.setSheet(sheets.cache.get(want.id)); }
    else { sheets.state = "wait"; sheets.timer = setTimeout(() => fetchSheet(want), 280); } // let the dial settle before fetching
  }
  sheetCaption();
}
async function fetchSheet(sheet) {
  if (!S.sheetOn) return;
  const ctl = sheets.ctl = new AbortController(), token = S.loadToken;
  try {
    const piece = await topo.loadSheet(sheet, S.origin || S.loc, { signal: ctl.signal });
    piece.key = sheet.id;
    if (S.loadToken !== token) { dropSheet(piece); return; }
    sheets.cache.set(sheet.id, piece);
    for (const [id, p] of sheets.cache) { if (sheets.cache.size <= 5) break; if (id !== sheet.id && id !== sheets.want?.id) { sheets.cache.delete(id); dropSheet(p); } }
    if (sheets.want?.id === sheet.id) { sheets.state = "on"; map?.setSheet(piece); sheetCaption(); schedule(); }
  } catch (err) {
    if (err.name === "AbortError") return;
    console.warn("sheet", err);
    if (err.code === "georef" || err.code === "missing") { sheet.bad = true; if (sheets.want?.id === sheet.id) { sheets.want = null; sheets.state = ""; schedule(); } return; } // fall back to the survey before it
    if (sheets.want?.id === sheet.id) { sheets.state = "fail"; sheetCaption(); }
  }
}
function sheetCaption() {
  const w = sheets.want, el = $("#sheetCap");
  const key = !w || S.mode !== "map" ? "" : `${w.id}|${sheets.state}|${S.sheetOn}`;
  if (shown.sheet === key) return;
  shown.sheet = key; el.hidden = !key;
  if (!key) return;
  const scale = `1:${w.scale.toLocaleString("en-US")}`;
  el.classList.toggle("off", !S.sheetOn);
  el.innerHTML = !S.sheetOn ? `<b>Drawn map</b><span>Show the ${w.year} survey sheet</span>`
    : sheets.state === "fail" ? `<b>${w.year} sheet</b><span>Could not be fetched. Tap to try again.</span>`
    : sheets.state === "on" ? `<b>Surveyed ${w.year}</b><span>US Geological Survey, ${esc(w.name)} sheet, ${scale}</span>`
    : `<b>${w.year} sheet</b><span>Fetching the US Geological Survey sheet</span>`;
}
const dropSheet = piece => piece.parts.forEach(p => URL.revokeObjectURL(p.url));
function resetSheets() {
  clearTimeout(sheets.timer); sheets.ctl?.abort(); sheets.want = null; sheets.state = ""; map?.setSheet(null);
  for (const p of sheets.cache.values()) dropSheet(p);
  sheets.cache.clear(); S.sheets = [];
}
const vars = {}, shown = {};
function setText(sel, t) { if (shown[sel] !== t) { shown[sel] = t; $(sel).textContent = t; } }
function setVar(k, v) { if (vars[k] !== v) { vars[k] = v; document.documentElement.style.setProperty(k, v); } }
function schedule() { if (!frame) frame = requestAnimationFrame(applyTime); }

// ---------- finds ----------
function setFinds(list) {
  let oldest = 0;
  for (const f of list) {
    if (!f.underfoot) { f.dist = src.distance(S.loc, f); f.bearing = src.bearing(S.loc, f); }
    if (f.born > oldest && !f.scattered) oldest = f.born;
  }
  if (oldest > 2e7) setDeepest(oldest * 1.04);
  for (const f of list) { f.win = windowOf(f); if (!f.icon) f.icon = iconFor(f); }
  S.finds = list; $("#stat").hidden = !list.length;
  map?.setFinds(list); ground?.setFinds(list);
  dial?.rebuild();
  dial?.setDots(list.map(f => f.born == null ? null : f.gone != null && f.win[1] - f.win[0] < 0.08 ? (f.win[0] + f.win[1]) / 2 : sAt(f.born)).filter(v => v != null));
  schedule();
}

function select(f, opts = {}) {
  S.selected = f;
  map?.setSelected(f); ground?.setSelected(f);
  if (!f) { if (S.card === "find") showCard(null); return; }
  S.heading = null;
  if (presence(f, S.s) < 0.6) { S.heading = f; dial.go(Math.min(f.win[1], Math.max(f.win[0], (f.win[0] + Math.min(f.win[1], f.win[0] + 0.1)) / 2))); }
  showCard("find");
  if (S.mode === "map" && !f.underfoot && opts.fly !== false) map.showFind(f, { top: 150, bottom: Math.min(innerHeight * 0.55, dockH() + 230), left: 30, right: 30 });
  if (S.mode === "ground" && !f.underfoot) ground.lookAt(f.bearing);
}

// ---------- the card above the dock ----------
const dockH = () => $("#dock").offsetHeight;
function showCard(kind) {
  S.card = kind;
  const el = $("#card");
  if (!kind) { el.hidden = true; headBtns(!!S.res); layoutInsets(); return; }
  headBtns(false);
  el.hidden = false; el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
  if (kind === "find") renderFindCard();
  if (kind === "route") renderRouteCard();
  if (kind === "show") renderShowCard();
  layoutInsets();
}
function headBtns(on) { $("#overviewBtn").hidden = $("#taleBtn").hidden = !on; }
function renderFindCard() {
  const f = S.selected;
  $("#card").innerHTML = `
    <div class="c-pad">
      <div class="c-top">${iconSvg(f.icon)}<span>${esc(f.scattered ? "Life of the time · placed for exploring" : (KIND[f.icon] || "Site") + (f.approx ? " · approximate location" : ""))}</span><button class="c-x" data-act="close" aria-label="Close">${ICON.x}</button></div>
      <div class="c-head"><h3>${esc(f.title)}</h3>${f.thumb ? `<img class="thumb" src="${esc(f.thumb)}" alt="">` : ""}</div>
      ${findCells(f)}
      ${f.hook ? `<p class="hook">${esc(f.hook)}</p>` : ""}
    </div>
    <div class="acts"><button class="act" data-act="more">Read more${ICON.up}</button>${f.underfoot || f.scattered ? "" : `<button class="act go" data-act="route">Route${ICON.go}</button>`}</div>`;
}
function renderRouteCard() {
  const r = S.route, f = r.dest, walkable = r.mode !== "drive" && r.meters <= 3300;
  $("#card").innerHTML = `
    <div class="c-pad">
      <div class="c-top"><span>Route to</span><button class="c-x" data-act="endroute" aria-label="End route">${ICON.x}</button></div>
      <div class="c-head"><h3>${esc(f.title)}</h3></div>
      <div class="modes">${["walk", "drive", "direct"].map(m => `<button data-mode="${m}" class="${S.routeMode === m ? "on" : ""}">${m[0].toUpperCase() + m.slice(1)}</button>`).join("")}</div>
      ${cells([["Distance", r.pending ? "…" : fmtDist(r.meters)], ["Time", r.pending ? "…" : minutes(r.seconds)], ["By", r.pending ? "Finding the way" : r.fallback ? "No path, direct" : r.mode === "direct" ? "Straight line" : r.mode === "walk" ? "On foot" : "Car"]], "flat")}
    </div>
    <div class="acts">
      <button class="act go" data-act="tour" ${walkable && !r.pending ? "" : "disabled"}>${walkable ? "Audio tour" : "Tour: walks under 2 mi"}${ICON.ear}</button>
      <button class="act slim" data-act="${S.mode === "map" ? "toground" : "tomap"}">${S.mode === "map" ? "Ground" + ICON.eye : "Map" + ICON.map}</button>
    </div>`;
}
function renderShowCard() {
  const sh = S.show;
  $("#card").innerHTML = `
    <div class="c-pad">
      <div class="c-top"><span>${esc(sh.label)}</span><button class="c-x" data-act="stopshow" aria-label="Stop">${ICON.x}</button></div>
      <div class="c-head"><h3>${esc(sh.title)}</h3></div>
      <p class="caption" id="caption">${sh.loading ? '<em>Writing the tour from the records along your path…</em>' : ""}</p>
    </div>
    <div class="progress"><i id="showBar"></i></div>
    <div class="acts">
      <button class="act" data-act="toggleshow" ${sh.loading ? "disabled" : ""}><span>Pause</span>${ICON.pause}</button>
      ${sh.kind === "tour" ? `<button class="act" data-act="nextpart" ${sh.loading ? "disabled" : ""}>Next stop${ICON.go}</button>` : ""}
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
  if (S.mode === "map") map.fitRoute(r.coords, { top: 160, bottom: Math.min(innerHeight * 0.6, dockH() + $("#card").offsetHeight + 40), left: 44, right: 44 });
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
  $("#card h3").textContent = p.title; $("#card .c-top span").textContent = `Stop ${i + 1} of ${sh.parts.length} · ${p.at < 5 ? "start" : fmtDist(p.at) + " in"}`;
  if (p.find) { S.selected = p.find; map.setSelected(p.find); ground.setSelected(p.find); if (presence(p.find, S.s) < 0.6) dial.go(Math.min(p.find.win[1], p.find.win[0] + 0.02)); }
  const btn = document.querySelector('#card [data-act="toggleshow"]'); if (btn) btn.innerHTML = `<span>Pause</span>${ICON.pause}`;
  bar(0);
  speak(p.text, (k, n, text) => { caption(text); bar((k + 1) / n); }, () => { if (S.show === sh) { sh.done = true; if (i < sh.parts.length - 1) caption(`Next: ${sh.parts[i + 1].title}, ${fmtDist(Math.max(0, sh.parts[i + 1].at - (sh.progress || 0)))} ahead. It will play when you get there.`); } });
}
function toggleShow(btn) {
  if (!S.show) return;
  if (!Voice.available) return;
  if (Voice.paused) { Voice.resume(); btn.innerHTML = `<span>Pause</span>${ICON.pause}`; }
  else if (Voice.speaking) { Voice.pause(); btn.innerHTML = `<span>Play</span>${ICON.play}`; }
  else if (S.show.kind === "tour") playPart(S.show.i);
  else if (S.show.kind === "tale") playTale(S.show.i);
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

// ---------- one true story: a single thing about this ground, researched and told ----------
const pendingTale = { on: false, steps: [], text: "", around: null, error: "" };
const taleYa = t => t.ya ?? (t.year == null ? null : t.year < -9000 ? -t.year : Math.max(0, NOW - t.year));
/** The time on the dial, when it has been moved off today: a story can be asked for from about then. */
function aroundNow() { const ya = S.era.ya; return ya > 30 ? { ya, label: /^\d/.test(fmtTime(ya)) && ya < NOW ? `about ${fmtTime(ya)}` : fmtTime(ya) } : null; }
function taleBusy(on) { pendingTale.on = on; $("#taleBtn").classList.toggle("busy", on); $("#taleBtn span").textContent = on ? "Finding the story" : "One true story"; }
function openTale() {
  if (pendingTale.on) return paintPending(true);
  const last = S.tales.length - 1;
  if (last >= 0 && !(S.tales[last].plain && nar.hasKey())) return showTale(S.taleI >= 0 ? S.taleI : last);
  writeTale(aroundNow());
}
function talePage(t, st = {}) {
  const f = t.ref ? S.finds.find(x => x.id === t.ref) : null, around = aroundNow();
  const where = t.spot || (f ? (f.dist < 25 ? "Where you are standing" : `${fmtDist(f.dist)} ${compass(f.bearing)} of you`) : "");
  const others = S.tales.map((x, i) => [x, i]).filter(([x]) => x !== t).reverse();
  const steps = st.steps || [];
  return `<article class="tale">
    ${t.plain ? `<div class="needkey"><b>This is a record, quoted. It is not yet a story.</b><p>No Claude API key is saved on this phone. With a key, Layr searches local histories, newspapers and archives for this exact spot, picks the one thing worth telling and writes it for you.</p><button class="btn go" data-act="settings">Add a key${ICON.go}</button></div>` : ""}
    <p class="dateline">${t.date ? `<b>${esc(t.date)}</b>` : ""}${where ? `<span>${esc(where)}</span>` : ""}</p>
    <h1>${esc(t.title || (st.error ? "The story did not arrive" : "Looking for the story"))}</h1>
    ${t.line ? `<p class="sub">${esc(t.line)}</p>` : st.error ? `<p class="sub">${esc(st.error)}</p>` : st.pending ? `<p class="sub">Layr is reading what is on record within reach of you${st.around ? `, from ${esc(st.around.label)}` : ""}, and searching for what the records leave out. This takes a minute or two. You can close this page; the story will be here when it is ready.</p>` : ""}
    ${st.error ? `<div class="stack"><button class="btn go" data-act="taleagain">Try again${ICON.go}</button></div>` : ""}
    ${st.pending && !t.story ? `<ol class="steps">${steps.slice(-6).map((x, i, a) => `<li class="${i === a.length - 1 ? "now" : ""}">${esc(x)}</li>`).join("")}</ol>` : ""}
    ${!st.pending && !st.error ? `<div class="stack"><button class="btn go" data-act="talelisten">Listen${ICON.play}</button><button class="btn" data-act="talego">Take me there${ICON.go}</button></div>` : ""}
    ${t.story ? (t.plain ? `<blockquote>${paras(t.story)}<cite>${t.sources[0]?.url ? `<a href="${esc(t.sources[0].url)}" target="_blank" rel="noopener">Quoted from ${esc(t.sources[0].title)}</a>` : "Quoted from the record"}</cite></blockquote>` : `<div class="lead story${st.pending ? " writing" : ""}">${paras(t.story)}</div>`) : ""}
    ${t.look ? `<span class="label">Where to look</span><p class="after">${esc(t.look)}</p>` : ""}
    ${t.trace ? `<span class="label">What is left</span><p class="after">${esc(t.trace)}</p>` : ""}
    ${!st.pending && !t.plain && (t.basis || t.sources?.length) ? `<span class="label">How this is known${t.searches ? `<small>${t.searches} web ${t.searches === 1 ? "search" : "searches"}</small>` : ""}</span>${t.basis ? `<p class="after">${esc(t.basis)}</p>` : ""}${t.sources?.length ? `<ul class="srcs">${t.sources.map(x => `<li>${/^https?:\/\//.test(x.url) ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title || x.url)}</a>` : esc(x.title)}</li>`).join("")}</ul>` : ""}<p class="note">Written by Claude from the located records${t.searches ? " and the pages listed" : ""}. The scene is built from what is known of the period; the events, names, dates and quotations are meant to come from the sources. Check a source before you rely on a detail.${t.searchOff ? " The API refused web search for this key, so nothing beyond the located records was read. Stories go deeper with web search turned on for the key's organisation in the Claude Console." : ""}</p>` : ""}
    ${!st.pending && !st.error ? `<div class="stack more"><button class="btn" data-act="taleagain">${t.plain ? "Another record" : "Another story"}${ICON.go}</button>${around ? `<button class="btn" data-act="talearound">One from ${esc(around.label)}${ICON.go}</button>` : ""}</div>` : ""}
    ${!st.pending && others.length ? `<span class="label">Told here before</span><div class="rows">${others.map(([x, i]) => `<button class="row" data-tale="${i}"><span class="y">${esc(taleYa(x) != null ? fmtTime(taleYa(x), true) : "")}</span><span class="t"><b>${esc(x.title)}</b><span>${esc(x.line || x.spot || "")}</span></span></button>`).join("")}</div>` : ""}
  </article>`;
}
function showTale(i) {
  const t = S.tales[i]; if (!t) return;
  S.taleI = i;
  openSheet(talePage(t), "One true story");
}
let paintT = 0;
/** The page while the story is being found and written: the searches as they are made, then the text as it arrives. */
function paintPending(open) {
  const p = pendingTale, html = () => talePage(p.error ? {} : nar.parseTale(p.text), { pending: !p.error, error: p.error, steps: p.steps, around: p.around });
  if (open) { openSheet(html(), "One true story"); $("#sheetBody").dataset.tale = "pending"; return; }
  if (!sheetOpen || $("#sheetBody").dataset.tale !== "pending" || paintT) return;
  paintT = requestAnimationFrame(() => { paintT = 0; if (sheetOpen && $("#sheetBody").dataset.tale === "pending") $("#sheetBody").innerHTML = html(); });
}
async function writeTale(around) {
  if (pendingTale.on) return paintPending(true);
  const told = S.tales.filter(t => !t.plain).map(t => `${t.title}${t.date ? ` (${t.date})` : ""}`), token = S.loadToken;
  if (!nar.hasKey()) {
    const t = nar.plainTale(S, { told: S.tales.map(t => t.title), around });
    if (!t) { toast(S.tales.length ? "That was the last record here with an account of its own." : S.partial ? "Wikipedia did not answer just now, so there is no account to quote. Try again in a minute." : "No record near here has an account of its own.", 4500); return; }
    S.tales.push(t); saveCache(); showTale(S.tales.length - 1); return;
  }
  Object.assign(pendingTale, { steps: [`Reading ${S.counts.records} located records within five miles`], text: "", around, error: "" });
  taleBusy(true); paintPending(true);
  try {
    const t = await nar.tale(S, {
      told, around,
      onStep: x => { pendingTale.steps.push(x); paintPending(); },
      onText: text => { pendingTale.text = text; paintPending(); },
    });
    taleBusy(false);
    if (S.loadToken !== token) return; // the reader has moved on to another spot
    S.tales.push(t); saveCache();
    if (sheetOpen && $("#sheetBody").dataset.tale === "pending") { const y = $("#sheetBody").scrollTop; showTale(S.tales.length - 1); $("#sheetBody").scrollTop = y; }
    else { S.taleI = S.tales.length - 1; toast("Your story is ready. Tap One true story."); }
  } catch (e) {
    console.warn(e); taleBusy(false);
    pendingTale.error = nar.explain(e);
    if (sheetOpen && $("#sheetBody").dataset.tale === "pending") paintPending(true); else toast(pendingTale.error, 5000);
  }
}
/** The place the story happened: a located record, or a marker set down where the story puts it. */
function taleFind(t) {
  if (t.ref) return S.finds.find(f => f.id === t.ref) || null;
  if (!t.at || !isFinite(t.at.lat) || !isFinite(t.at.lon) || src.distance(S.loc, t.at) > src.RADIUS_M) return null;
  const id = "tale:" + t.title, ya = taleYa(t);
  let f = S.finds.find(x => x.id === id);
  if (!f) {
    f = { id, title: t.title, lat: t.at.lat, lon: t.at.lon, kind: "event", born: ya, gone: ya, hook: t.line, extract: t.story, approx: true, curated: true, source: "Claude, from the sources of this story", basis: "placed by the model from the accounts it read" };
    setFinds([...S.finds, f]);
  }
  f.story = t.story;
  return f;
}
/** Turn the dial to the day of the story and show where it happened. */
function goTale(t) {
  if (!t) return;
  const ya = taleYa(t), f = taleFind(t), s = ya != null ? sAt(ya) : null;
  if (f) { select(f); if (s != null && presence(f, s) >= 0.6) { S.heading = f; dial.go(s); } }
  else { select(null); if (s != null) dial.go(s); if (S.mode === "map") map.setLocation(S.loc, true); }
}
function playTale(i) {
  const t = S.tales[i]; if (!t) return;
  Voice.prime();
  closeSheet(); stopShow(true);
  goTale(t);
  const sh = S.show = { kind: "tale", i, label: `One true story${t.date ? " · " + t.date : ""}`, title: t.title };
  showCard("show");
  speak(t.story, (k, n, text) => { caption(text); bar((k + 1) / n); }, () => { if (S.show === sh) { S.show = null; showCard(S.selected ? "find" : null); } });
}

// ---------- sheets ----------
let sheetOpen = false;
function openSheet(html, kicker = "Field report") {
  $("#sheetBody").innerHTML = html; $("#sheetBody").scrollTop = 0; $("#sheetKicker").textContent = kicker; delete $("#sheetBody").dataset.find; delete $("#sheetBody").dataset.tale;
  const sh = $("#sheet");
  if (!sheetOpen) { sh.classList.add("off"); sh.hidden = false; void sh.offsetWidth; sh.classList.remove("off"); }
  sh.style.transform = ""; sheetOpen = true;
}
function closeSheet() {
  if (!sheetOpen) return; sheetOpen = false; storyToken = null;
  const sh = $("#sheet"); sh.style.transform = ""; sh.classList.add("off");
  setTimeout(() => { if (!sheetOpen) sh.hidden = true; }, 460);
}
$("#sheetClose").onclick = closeSheet;
{ // drag the grabber down to dismiss
  let y0 = null; const g = document.querySelector(".grab"), sh = $("#sheet");
  g.addEventListener("pointerdown", e => { y0 = e.clientY; g.setPointerCapture(e.pointerId); sh.style.transition = "none"; });
  g.addEventListener("pointermove", e => { if (y0 != null) sh.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
  g.addEventListener("pointerup", e => { const d = e.clientY - y0; y0 = null; sh.style.transition = ""; if (d > 90) closeSheet(); else sh.style.transform = ""; });
}

function findRow(f) {
  return `<button class="row" data-find="${esc(f.id)}"><span class="kind">${iconSvg(f.icon)}</span><span class="t"><b>${esc(f.title)}</b><span>${esc([f.born != null ? fmtTime(f.born, true) : "", f.hook || ""].filter(Boolean).join(" · "))}</span></span><span class="d">${f.underfoot ? "here" : `${esc(fmtDist(f.dist))}<small>${compass(f.bearing)}</small>`}</span></button>`;
}
function openReport() {
  const r = S.res, kicker = S.loc ? `Field report · ${fmtCoord(S.loc)}` : "Field report";
  if (!r) { openSheet(`<h1>${esc(S.place?.local || S.place?.town || "Field report")}</h1><p class="sub">Reading the records within five miles.</p>${'<div class="shimmer"></div>'.repeat(6)}`, kicker); return; }
  const near = [...S.finds].filter(f => !f.scattered).sort((a, b) => a.dist - b.dist);
  const eras = [...(r.eras || [])].sort((a, b) => b.to_year - a.to_year);
  const local = S.sheets.filter(x => x.scale <= 63360 && !x.bad), surveys = (local.length ? local : S.sheets).slice().reverse();
  openSheet(`
    <h1>${esc(r.place_title)}</h1>
    <p class="sub">${esc(r.place_line || "")}</p>
    <button class="play two" data-act="tale"><em>1</em><span><b>One true story</b><i>${S.tales.length ? esc(S.tales[S.tales.length - 1].title) : "The thing about this ground you will tell someone"}</i></span></button>
    <button class="play" data-act="overview">${ICON.play}<span><b>History where you are</b><i>Listen, from today back to bedrock</i></span></button>
    ${r.plain ? `<div class="needkey"><b>This is the plain record, not the story.</b><p>No Claude API key is saved on this phone, so nothing here was written for you: these are the entries the open records hold for this spot, set in order. With a key, Layr writes the history of this ground from them: where the place came from, what happened here and nowhere else, and what lies under it.</p><button class="btn go" data-act="settings">Add a key${ICON.go}</button></div>` : ""}
    <div class="lead">${paras(r.here)}</div>
    ${(r.report || []).map(sec => `<h2>${esc(sec.heading)}</h2>${sec.quote ? `<blockquote>${paras(sec.body)}<cite>${sec.url ? `<a href="${esc(sec.url)}" target="_blank" rel="noopener">${esc(sec.quote)}</a>` : esc(sec.quote)}</cite></blockquote>` : paras(sec.body)}${sec.life ? `<div class="rows life">${sec.life.map(x => `<button class="row" data-find="${esc(x.id)}"><span class="kind">${iconSvg(x.icon)}</span><span class="t"><b>${esc(x.title)}</b><span>${esc(x.line)}</span></span><span class="d">${esc(x.when.replace(/ (million )?years ago$/, (m, mil) => mil ? "M" : ""))}<small>years ago</small></span></button>`).join("")}</div>` : ""}`).join("")}
    ${(r.under || []).length ? `<span class="label">Under your feet, from the surface down</span><div class="rows core">${r.under.map((u, i) => `<div class="layer"><i class="sw" style="--k:${(i / Math.max(1, r.under.length - 1)).toFixed(2)}"></i><span class="tx">${u.depth ? `<span class="when">${esc(u.depth)}</span>` : ""}<b>${esc(u.title)}</b><span>${esc(u.line)}${u.basis === "background" ? " (general for ground like this, not a record from this spot)" : ""}</span></span></div>`).join("")}</div>` : ""}
    ${surveys.length ? `<span class="label">This ground as surveyed<small>US Geological Survey</small></span><div class="rows">${surveys.map(x => `<button class="row" data-era="${NOW - x.year}"><span class="y">${x.year}</span><span class="t"><b>${esc(x.name)} sheet</b><span>Scale 1:${x.scale.toLocaleString("en-US")}. Tap to lay it on the map.</span></span></button>`).join("")}</div>` : ""}
    ${S.track.length ? `<span class="label">Where this ground has been<small>GPlates, PALEOMAP model</small></span><div class="rows">${S.track.map(t => { const d = Math.round(Math.abs(S.loc.lat - t.lat) * 69.05 / 10) * 10; return `<button class="row" data-era="${t.ma * 1e6}"><span class="y">${t.ma}M ya</span><span class="t"><b>${Math.abs(t.lat).toFixed(0)}° ${t.lat >= 0 ? "north" : "south"} of the equator</b><span>${d < 30 ? "About the latitude it has today." : `${d.toLocaleString("en-US")} miles ${t.lat < S.loc.lat ? "south" : "north"} of where it is now.`}</span></span></button>`; }).join("")}</div><p class="note">Positions are reconstructed from a model of how the plates have moved. They are not measured at this spot.</p>` : ""}
    ${S.scenes.length ? `<span class="label">The land before the map<small>youngest on top</small></span><div class="rows">${S.scenes.map(o => `<button class="scene" data-era="${Math.sqrt(Math.max(o.to, 12000) * o.from)}"><i class="sw" style="background:${rgb(SETTINGS[o.key].color)}"></i><span class="tx"><span class="when">${esc(fmtTime(o.to, true))} to ${esc(fmtTime(o.from, true))}</span><b>${esc(SETTINGS[o.key].name)}</b><span>${esc(o.line)}${o.background ? " (general background, not a record from this spot)" : o.source ? ` (${esc(o.source)})` : ""}</span></span></button>`).join("")}</div>` : ""}
    ${eras.length ? `<span class="label">This ground through time</span><div class="rows">${eras.map(e => `<button class="row" data-era="${NOW - (e.from_year + e.to_year) / 2}"><span class="y">${esc(fmtTime(Math.max(0, NOW - e.from_year), true))}</span><span class="t"><b>${esc(e.title)}</b><span>${esc(e.line)}</span></span></button>`).join("")}</div>` : ""}
    <span class="label">Within five miles, nearest first<small>${near.length} on record</small></span>
    <div class="rows">${near.map(findRow).join("") || '<p class="note" style="padding:12px 20px">No located records were found here.</p>'}</div>
    <p class="note" style="margin-top:26px">${S.counts.records} located records read from Wikipedia and Wikidata${S.bedrock ? ", bedrock and the rock column from Macrostrat" : ""}${S.counts.fossils || S.counts.life ? ", fossil records from the Paleobiology Database" : ""}. ${r.plain ? "" : "Written by Claude from those records and, for regional background, general knowledge. Places marked approximate were located by the model."}</p>`, kicker);
}
let storyToken = null;
async function openFind(f) {
  const body = f.story ? paras(f.story) : nar.hasKey() ? '<div id="story"><div class="shimmer"></div><div class="shimmer"></div><div class="shimmer" style="width:70%"></div></div>' : paras(f.extract || f.hook || "No account on record.");
  openSheet(`
    ${f.thumb ? `<img class="hero" src="${esc(f.thumb)}" alt="">` : ""}
    <h1>${esc(f.title)}</h1>
    ${findCells(f)}
    <div id="storyWrap" class="lead">${body}</div>
    ${f.underfoot || f.scattered ? "" : `<div class="stack"><button class="btn go" data-act="route">Route here${ICON.go}</button><button class="btn" data-act="see">${S.mode === "map" ? "Ground view" + ICON.eye : "Show on map" + ICON.map}</button></div>`}
    <p class="note" style="margin-top:18px">${f.basis ? `How this location is known: ${esc(f.basis)}. ` : ""}${f.dateGuess ? "The date is the earliest year named in the source and may not be the founding date. " : ""}Source: ${f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.source)}</a>` : esc(f.source || "")}.${f.heritage ? ` Listed: ${esc(f.heritage)}.` : ""}</p>`, f.scattered ? "Life of the time" : `${KIND[f.icon] || "Site"}${f.approx ? " · approximate location" : ""}`);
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
    <span class="label">Claude API key<small>${nar.hasKey() ? "saved" : "none saved"}</small></span>
    <p class="note">With a key, Layr writes the history of each spot from the records it finds. The key is encrypted with your password and kept on this phone. It is sent only to the Claude API, and nobody who opens this link on another device has it.</p>
    <input class="field" id="keyField" type="password" placeholder="${nar.hasKey() ? "A key is saved. Paste a new one to replace it" : "sk-ant-..."}" autocomplete="off" autocapitalize="none" spellcheck="false">
    <div class="stack"><button class="btn go" data-act="savekey">Save key${ICON.go}</button>${nar.hasKey() ? '<button class="btn" data-act="dropkey">Remove key</button>' : ""}</div>
    <span class="label">This spot</span>
    <div class="stack"><button class="btn" data-act="refresh">Research again</button><button class="btn" data-act="visit">Look elsewhere</button></div>
    <span class="label">Account</span>
    <div class="stack"><button class="btn" data-act="signout">Sign out</button></div>
    <span class="label">Where the facts come from</span>
    <p class="note" style="padding-top:4px">Located records: Wikipedia and Wikidata. Bedrock: Macrostrat. Fossils: Paleobiology Database. Map: OpenStreetMap contributors via OpenFreeMap. Terrain: Mapzen terrain tiles. Routes: OpenStreetMap routing by FOSSGIS. Place names: Nominatim. Every find links to its source. Lettering: Archivo and Newsreader, under the SIL Open Font License.</p>`, "Settings");
}
$("#sheetBody").addEventListener("click", async e => {
  const b = e.target.closest("button"); if (!b) return;
  const act = b.dataset.act, f = S.finds.find(x => x.id === (b.dataset.find || $("#sheetBody").dataset.find));
  if (b.dataset.find && f) { closeSheet(); select(f); return; }
  if (b.dataset.era) { closeSheet(); dial.go(sAt(+b.dataset.era)); return; }
  if (b.dataset.tale) { showTale(+b.dataset.tale); return; }
  if (act === "tale") openTale();
  if (act === "taleagain") writeTale(null);
  if (act === "talearound") writeTale(aroundNow());
  if (act === "talelisten") playTale(S.taleI);
  if (act === "talego") { closeSheet(); goTale(S.tales[S.taleI]); }
  if (act === "overview") playOverview();
  if (act === "settings") openSettings();
  if (act === "route" && f) startRoute(f);
  if (act === "see" && f) { closeSheet(); setMode(S.mode === "map" ? "ground" : "map"); select(f); }
  if (act === "savekey") {
    const k = $("#keyField").value.trim();
    if (!k) { toast("Paste a key first."); return; }
    await auth.saveApiKey(k); toast("Key saved on this phone."); closeSheet();
    S.tales = S.tales.filter(t => !t.plain); S.taleI = -1; // quoted records make way for written stories
    load(true);
  }
  if (act === "dropkey") { await auth.saveApiKey(""); toast("Key removed."); closeSheet(); }
  if (act === "refresh") { closeSheet(); load(true); }
  if (act === "visit" || act === "signout") { if (act === "signout") auth.signOut(); location.reload(); }
});

// ---------- modes and controls ----------
function layoutInsets() {
  const card = $("#card").hidden ? 0 : $("#card").offsetHeight;
  setVar("--dock-h", dockH() + "px"); setVar("--card-h", card + "px");
  ground?.setInsets(126, dockH() + card + 40);
}
async function setMode(m) {
  if (S.mode === m) return;
  S.mode = m;
  document.body.classList.toggle("ground", m === "ground");
  $("#modeMap").classList.toggle("on", m === "map"); $("#modeGround").classList.toggle("on", m === "ground");
  schedule();
  ground.setActive(m === "ground");
  if (m === "ground") {
    ground.setSun(src.sunPosition(S.loc));
    if (!ground.motion && !S.motionAsked) { S.motionAsked = true; const ok = await ground.startMotion(); $("#btnMotion").setAttribute("aria-pressed", ok); if (!ok) toast("Drag to look around."); }
    if (S.route?.coords) ground.lookAt(routeAim());
    else if (S.selected && !S.selected.underfoot) ground.lookAt(S.selected.bearing);
  } else if (S.route?.coords) {
    layoutInsets();
    map.fitRoute(S.route.coords, { top: 160, bottom: Math.min(innerHeight * 0.6, dockH() + $("#card").offsetHeight + 40), left: 44, right: 44 });
  }
  if (S.card === "route") renderRouteCard();
  layoutInsets();
}
$("#sheetCap").onclick = () => {
  if (sheets.state === "fail" && S.sheetOn) { sheets.state = "wait"; fetchSheet(sheets.want); sheetCaption(); return; }
  S.sheetOn = !S.sheetOn;
  if (S.sheetOn && sheets.want && !sheets.cache.has(sheets.want.id)) { sheets.state = "wait"; fetchSheet(sheets.want); }
  schedule();
};
$("#modeMap").onclick = () => setMode("map");
$("#modeGround").onclick = () => setMode("ground");
$("#btnMotion").onclick = async () => {
  if (ground.motion) { ground.stopMotion(); $("#btnMotion").setAttribute("aria-pressed", "false"); toast("Drag to look around."); }
  else { const ok = await ground.startMotion(); $("#btnMotion").setAttribute("aria-pressed", ok); toast(ok ? "Aim the phone to look around." : "Motion sensors are not available here."); }
};
$("#btn3d").onclick = () => { S.view3d = !S.view3d; $("#btn3d").setAttribute("aria-pressed", S.view3d); map.set3D(S.view3d); };
$("#btnModern").onclick = () => { S.modernTarget = S.modernTarget ? 0 : 1; $("#btnModern").setAttribute("aria-pressed", !!S.modernTarget); schedule(); };
$("#btnLocate").onclick = () => map.setLocation(S.loc, true);
$("#btnRadius").onclick = () => map.overview();
$("#placeBtn").onclick = openReport;
$("#settingsBtn").onclick = openSettings;
$("#overviewBtn").onclick = playOverview;
$("#taleBtn").onclick = () => openTale();

// ---------- loading a place ----------
const CACHE = "layr.history.cache";
function cacheKey() { return `${S.origin.lat.toFixed(3)},${S.origin.lon.toFixed(3)},${nar.hasKey() ? 1 : 0}`; }
function saveCache() {
  try { localStorage.setItem(CACHE, JSON.stringify({ k: cacheKey(), t: Date.now(), v: 4, partial: S.partial, place: S.place, context: S.context, bedrock: S.bedrock, article: S.article, track: S.track, scenes: S.scenes, counts: S.counts, res: S.res, tales: S.tales, finds: S.finds.map(({ win, story, ...f }) => f) })); } catch (e) { /* storage full */ }
}
function readCache() {
  // a result with a source missing is only kept five minutes
  try { const c = JSON.parse(localStorage.getItem(CACHE) || "null"); return c && c.v === 4 && c.k === cacheKey() && Date.now() - c.t < (c.partial ? 3e5 : 7 * 864e5) ? c : null; } catch { return null; }
}
function setResearch(res) {
  S.res = res;
  $("#placeTitle").textContent = res.place_title || S.place?.town || "Layr";
  setBusy(null);
  if (!S.card) headBtns(true);
  schedule(); layoutInsets();
  if (sheetOpen && $("#sheetKicker").textContent.startsWith("Field report")) openReport();
}

async function load(force) {
  const token = S.loadToken = {};
  S.origin = { ...S.loc };
  select(null); S.res = null; headBtns(false);
  if (!force) { S.tales = []; S.taleI = -1; } // a new spot has its own stories
  resetSheets();
  topo.sheetsAt(S.loc).then(list => { if (S.loadToken === token) { S.sheets = list; schedule(); } }).catch(e => console.warn("sheets", e));
  const cached = !force && readCache();
  if (cached) {
    Object.assign(S, { place: cached.place, context: cached.context, bedrock: cached.bedrock, article: cached.article || null, track: cached.track || [], counts: cached.counts, scenes: cached.scenes || [] });
    if (!S.track.length) src.plateTrack(S.loc).then(t => { if (S.loadToken === token && t.length) { S.track = t; saveCache(); schedule(); } });
    $("#placeTitle").textContent = cached.res?.place_title || "Layr";
    S.tales = cached.tales || [];
    setFinds(cached.finds); setResearch(cached.res);
    return;
  }
  S.track = [];
  const tracking = src.plateTrack(S.loc).then(t => { if (S.loadToken === token) { S.track = t; schedule(); } }).catch(() => {});
  setBusy("Finding where you stand");
  src.reverseGeocode(S.loc).then(p => { if (S.loadToken !== token) return; S.place = p; $("#placeTitle").textContent = p.local || p.town || "Layr"; }).catch(e => console.warn("geocode", e));
  let got;
  try { got = await src.gather(S.loc, step => { if (S.loadToken === token) setBusy(step); }); }
  catch (e) { console.warn(e); setBusy(null); toast("Could not read the records. Check your connection."); return; }
  if (S.loadToken !== token) return;
  Object.assign(S, { context: got.context, bedrock: got.bedrock, article: got.article || null, counts: got.counts, partial: got.partial, scenes: got.scenes || [] });
  setFinds(got.finds);
  if (!got.finds.length) toast("No located records within five miles of here.");
  if (nar.hasKey()) {
    await Promise.race([tracking, new Promise(ok => setTimeout(ok, 6000))]); // the plate positions are worth a short wait
    if (S.loadToken !== token) return;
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
  tracking.then(() => { if (S.loadToken === token && S.track.length) saveCache(); });
}

function onPosition(pos) {
  if (S.visiting) return;
  const l = { lat: pos.coords.latitude, lon: pos.coords.longitude, acc: pos.coords.accuracy };
  if (S.loc && src.distance(S.loc, l) < 8) return;
  S.loc = l; $("#placeCoords").textContent = fmtCoord(l);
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
  $("#intro").classList.add("off"); $("#placeCoords").textContent = fmtCoord(loc);
  document.fonts?.ready.then(() => { dial?.resize(); ground?.resize(); });
  dial = createDial($("#dial"), v => { S.s = v; schedule(); });
  dial.onGrab(() => { if (S.show) S.show.follow = false; S.heading = null; });
  map = createMap($("#map"), loc, { onSelect: f => { if (f) select(f, { fly: false }); else if (S.card === "find") select(null); }, onReady: schedule });
  ground = createGround($("#ground"), { onSelect: f => { if (f) select(f); else if (S.card === "find") select(null); }, onHeading: h => setText("#heading", `${compass(h)} ${Math.round(h)}°`) });
  ground.setLocation(loc); ground.applyEra(S.era);
  new ResizeObserver(() => { dial.resize(); layoutInsets(); }).observe($("#dock"));
  addEventListener("resize", () => { map.resize(); ground.resize(); dial.resize(); });
  dial.resize(); schedule(); layoutInsets();
  src.skyline(loc).then(sk => ground.setSkyline(sk)).catch(e => console.warn("skyline", e));
  if (!visiting && navigator.geolocation) watchId = navigator.geolocation.watchPosition(onPosition, () => {}, { enableHighAccuracy: true, maximumAge: 4000 });
  load();
  window.layr = { S, dial, map, ground, select, setMode, sAt, sheets, openTale, pendingTale }; // for debugging from the console
}

// ---------- intro: sign in, then choose where ----------
function showWhere() { $("#authForm").hidden = true; $("#whereStep").hidden = false; }
async function boot() {
  // a section through the eras, in the colours the map takes in each
  const AT = [0, 76, 126, 176, 250, 426, 3000, 18000, 1e6, 2e7, 1e8, 5.4e8];
  $("#strata").innerHTML = AT.map((ya, i) => { const e = eraAt(sAt(ya)); return `<i style="flex:${(1 + i * 0.17).toFixed(2)};background:${rgb(e.land)};color:${rgb(e.label)};animation-delay:${(AT.length - 1 - i) * 38}ms"><span>${esc(fmtTime(ya))}</span><u style="background:${rgb(e.accent)}"></u></i>`; }).join("");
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
