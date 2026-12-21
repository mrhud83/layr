// Any place on Earth as a scene: find it by name (or take a latitude and longitude), fetch the
// open map data and the ground heights around it, and prepare the same scene file the offline
// tools make. Everything runs in the browser, straight from public sources:
//   names   Nominatim (OpenStreetMap), one request per search
//   map     OpenFreeMap vector tiles (see tiles.js)
//   heights Terrarium elevation tiles (Mapzen / USGS and others, on AWS open data)
// If the heights cannot be had (no network, no CORS) the ground is left flat and a note says so.
import { loadArea } from "./tiles.js";
import { makeScene } from "./prep.js";
import { attachGround } from "./lots.js";

export const GEOCODER = "https://nominatim.openstreetmap.org/search";
export const GEOCODER_CREDIT = "Search © OpenStreetMap contributors (Nominatim)";
const TERRARIUM = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium";
const R = 6371000, D2R = Math.PI / 180;

/// "38.80, -77.04" (or with a space) as a point, else null.
export function parseLatLng(text) {
  const m = String(text).trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);
  if (!m) return null;
  const lat = +m[1], lng = +m[2];
  return Math.abs(lat) <= 85 && Math.abs(lng) <= 180 ? { lat, lng, name: `${lat.toFixed(4)}, ${lng.toFixed(4)}` } : null;
}

let lastSearch = 0;
/// Find a place by name. One request, never more than one a second (the service's rule).
export async function geocode(text, fetchFn = fetch) {
  const ll = parseLatLng(text);
  if (ll) return ll;
  // Nominatim often misses a full house address (a house number it lacks, a postcode it reads as
  // part of the street). Try the text as typed, then without the postcode, then without the house
  // number, so a typed home address still lands on its street. Once a second at most (its rules).
  const t = text.trim().replace(/\s+/g, " ");
  const noZip = t.replace(/[, ]+\d{5}(-\d{4})?\s*$/, "").trim();
  const noNum = noZip.replace(/^\d+[a-z]?\s+/i, "").trim();
  const tries = [...new Set([t, noZip, noNum].filter((v) => v.length > 2))];
  for (const q of tries) {
    const wait = lastSearch + 1100 - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    lastSearch = Date.now();
    const res = await fetchFn(`${GEOCODER}?format=jsonv2&limit=5&q=${encodeURIComponent(q)}`, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`search: ${res.status}`);
    const list = await res.json();
    if (!list.length) continue;
    // A town's boundary is centred on its land, often out in the fields; its "place" point sits in
    // the middle of the houses. Prefer that, then anything that is not a boundary.
    const p = list.find((r) => r.category === "place") || list.find((r) => r.category !== "boundary") || list[0];
    return { lat: +p.lat, lng: +p.lon, name: shortName(p.display_name || text) };
  }
  return null;
}
const shortName = (s) => s.split(",").slice(0, 3).map((t) => t.trim()).join(", ");

/// A key for a place's saved changes: its position to about ten metres.
export const placeKey = (p) => `town:place:${p.lat.toFixed(4)},${p.lng.toFixed(4)}`;

/// Ground heights in the scene's format ({ n, step, min, q, d }), from Terrarium tiles decoded on
/// a canvas. Returns null if they cannot be read.
export async function heights(origin, half, fetchFn = fetch, step = 8) {
  const z = 15, S = 256 * 2 ** z;
  const kx = R * D2R * Math.cos(origin.lat * D2R), ky = R * D2R;
  const px = (lng) => ((lng + 180) / 360) * S;
  const py = (lat) => ((1 - Math.log(Math.tan(lat * D2R) + 1 / Math.cos(lat * D2R)) / Math.PI) / 2) * S;
  const x0 = px(origin.lng - half / kx), x1 = px(origin.lng + half / kx), y0 = py(origin.lat + half / ky), y1 = py(origin.lat - half / ky);
  const tx0 = Math.floor(x0 / 256), tx1 = Math.floor(x1 / 256), ty0 = Math.floor(y0 / 256), ty1 = Math.floor(y1 / 256);
  const W = (tx1 - tx0 + 1) * 256, Hh = (ty1 - ty0 + 1) * 256;
  // Decode the PNGs ourselves: drawing them on a canvas lets the browser colour-manage them
  // (Safari on iPhone does), and one step of red is 256 m of height - spikes everywhere.
  const data = new Uint8Array(W * Hh * 4);
  const jobs = [];
  for (let tx = tx0; tx <= tx1; tx++) for (let ty = ty0; ty <= ty1; ty++) jobs.push((async () => {
    const res = await fetchFn(`${TERRARIUM}/${z}/${tx}/${ty}.png`, { mode: "cors" });
    if (!res.ok) throw new Error(`heights: ${res.status}`);
    const img = await decodePng(new Uint8Array(await res.arrayBuffer()));
    const ox = (tx - tx0) * 256, oy = (ty - ty0) * 256;
    for (let y = 0; y < 256; y++) data.set(img.subarray(y * 256 * 4, (y + 1) * 256 * 4), ((oy + y) * W + ox) * 4);
  })());
  try { await Promise.all(jobs); } catch { return null; }
  const at = (i, j) => { const o = (Math.min(Hh - 1, Math.max(0, j)) * W + Math.min(W - 1, Math.max(0, i))) * 4; return data[o] * 256 + data[o + 1] + data[o + 2] / 256 - 32768; };
  const n = Math.floor((2 * half) / step) + 1, hs = new Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = -half + i * step, y = -half + j * step;
    const fx = px(origin.lng + x / kx) - tx0 * 256, fy = py(origin.lat + y / ky) - ty0 * 256;
    const a = Math.floor(fx), b = Math.floor(fy), u = fx - a, v = fy - b;
    hs[j * n + i] = (at(a, b) * (1 - u) + at(a + 1, b) * u) * (1 - v) + (at(a, b + 1) * (1 - u) + at(a + 1, b + 1) * u) * v;
  }
  // Any lone spike or pit left (a bad pixel in the source) is pulled to its neighbours' median.
  despike(hs, n);
  // Sea and holes in the data come back far below zero: hold them to the lowest real ground.
  const real = hs.filter((h) => h > -100);
  if (!real.length) return null;
  const floor = Math.min(...real);
  for (let k = 0; k < hs.length; k++) if (hs[k] < floor) hs[k] = floor;
  const lo = floor, q = 0.1;
  return { n, step, min: Math.round(lo * 10) / 10, q, d: hs.map((h) => Math.round((h - lo) / q)) };
}

/// A 256x256 PNG as RGBA bytes, decoded in script (no canvas, so no colour management).
export async function decodePng(buf) {
  const u32 = (o) => ((buf[o] << 24) | (buf[o + 1] << 16) | (buf[o + 2] << 8) | buf[o + 3]) >>> 0;
  let o = 8, w = 0, h = 0, depth = 0, ctype = 0, pal = null, trns = null;
  const idat = [];
  while (o < buf.length) {
    const len = u32(o), type = String.fromCharCode(buf[o + 4], buf[o + 5], buf[o + 6], buf[o + 7]), d = buf.subarray(o + 8, o + 8 + len);
    if (type === "IHDR") { w = u32(o + 8); h = u32(o + 12); depth = d[8]; ctype = d[9]; if (d[12]) throw new Error("png: interlaced"); }
    else if (type === "PLTE") pal = d;
    else if (type === "tRNS") trns = d;
    else if (type === "IDAT") idat.push(d);
    else if (type === "IEND") break;
    o += 12 + len;
  }
  if (depth !== 8) throw new Error("png: depth " + depth);
  const total = idat.reduce((n, c) => n + c.length, 0), z = new Uint8Array(total);
  let p = 0; for (const c of idat) { z.set(c, p); p += c.length; }
  const raw = await inflate(z);
  const ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[ctype], bpp = ch, stride = w * bpp;
  const out = new Uint8Array(w * h * 4), cur = new Uint8Array(stride), prev = new Uint8Array(stride);
  for (let y = 0, r = 0; y < h; y++) {
    const f = raw[r++];
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? cur[x - bpp] : 0, b = prev[x], c = x >= bpp ? prev[x - bpp] : 0;
      let v = raw[r++];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      cur[x] = v & 255;
    }
    for (let x = 0; x < w; x++) {
      const q = (y * w + x) * 4, s = x * bpp;
      if (ctype === 2 || ctype === 6) { out[q] = cur[s]; out[q + 1] = cur[s + 1]; out[q + 2] = cur[s + 2]; out[q + 3] = ctype === 6 ? cur[s + 3] : 255; }
      else if (ctype === 3) { const i = cur[s]; out[q] = pal[i * 3]; out[q + 1] = pal[i * 3 + 1]; out[q + 2] = pal[i * 3 + 2]; out[q + 3] = trns && i < trns.length ? trns[i] : 255; }
      else { out[q] = out[q + 1] = out[q + 2] = cur[s]; out[q + 3] = ctype === 4 ? cur[s + 1] : 255; }
    }
    prev.set(cur);
  }
  return out;
}

async function inflate(z) {
  const s = new Blob([z]).stream().pipeThrough(new DecompressionStream("deflate"));
  return new Uint8Array(await new Response(s).arrayBuffer());
}

function despike(hs, n) {
  const src = hs.slice();
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const nb = [];
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue;
      const a = i + di, b = j + dj;
      if (a >= 0 && b >= 0 && a < n && b < n) nb.push(src[b * n + a]);
    }
    nb.sort((x, y) => x - y);
    const med = nb[nb.length >> 1];
    if (Math.abs(src[j * n + i] - med) > 15) hs[j * n + i] = med;
  }
}

/// The whole scene for a place. stage(text) is told what is happening, for a progress line.
export async function makePlace(place, { half = 400, fetchFn = fetch, stage = () => {} } = {}) {
  let origin = { lat: place.lat, lng: place.lng };
  stage("Fetching the map");
  let layers = await loadArea(origin, half, fetchFn);
  // A name can land in empty country (a parish centred on its fields). If there are hardly any
  // houses here but plenty in the map squares already fetched, move to where they are thickest.
  const near = (b, r) => { const p = b.poly[0][0]; return Math.abs(p[0]) < r && Math.abs(p[1]) < r; };
  if (layers.building.filter((b) => near(b, half)).length < 25 && layers.building.length > 60) {
    const cells = new Map();
    for (const b of layers.building) { const [x, y] = b.poly[0][0]; const k = `${Math.round(x / 250)}:${Math.round(y / 250)}`; cells.set(k, (cells.get(k) || 0) + 1); }
    let best = null, bn = 0;
    for (const [k, n] of cells) if (n > bn) { bn = n; best = k.split(":").map((v) => +v * 250); }
    if (best) {
      origin = { lat: origin.lat + best[1] / R / D2R, lng: origin.lng + best[0] / (R * Math.cos(origin.lat * D2R)) / D2R };
      stage("Moving to the houses");
      layers = await loadArea(origin, half, fetchFn);
    }
  }
  stage("Fetching the heights");
  const height = await heights(origin, half, fetchFn).catch(() => null);
  stage("Laying out streets and houses");
  await new Promise((r) => setTimeout(r, 0));
  const scene = makeScene(layers, half);
  attachUses(scene, layers.poi);
  // the open ground (car parks as pastures, pitches as greens...) and what each lane is (lots.js)
  attachGround(scene, layers);
  if (height) scene.height = height;
  scene.place = { lat: origin.lat, lng: origin.lng, name: place.name || "" };
  return { scene, flat: !height, moved: origin.lat !== place.lat || origin.lng !== place.lng };
}

// ---- what the buildings are for ----
// The map's places of note (its `poi` layer: class and subclass) told to the building each stands
// in, or the nearest within 15 m, as `use` on that footprint. The town then builds the old-world
// version of it (a church for a church, a covered market for a grocery, an inn for a pub...).
// Scenes without it are plain houses. Open-ground places (parks, parking, sports grounds) are
// left to the ground: no building is made where the map has none.
const USES = [
  // [use, classes and subclasses that mean it], most telling first
  ["worship", ["place_of_worship", "church", "chapel", "cathedral", "mosque", "synagogue", "temple"]],
  ["infirmary", ["hospital", "clinic", "doctors", "nursing_home"]],
  ["watch", ["fire_station", "police"]],
  ["guildhall", ["town_hall", "townhall", "courthouse", "government", "embassy"]],
  ["school", ["school", "college", "university", "kindergarten"]],
  ["scriptorium", ["library"]],
  ["market", ["grocery", "supermarket", "marketplace", "greengrocer", "butcher", "bakery", "convenience"]],
  ["coaching", ["hotel", "motel", "guest_house", "hostel", "lodging"]],
  ["inn", ["bar", "pub", "beer", "restaurant", "cafe", "fast_food", "ice_cream", "biergarten"]],
  ["counting", ["bank", "atm", "bureau_de_change"]],
  ["smithy", ["fuel", "car_repair", "car", "bicycle"]],
  ["shop", ["shop", "clothing_store", "jewelry", "books", "gift", "hardware", "pharmacy", "chemist", "alcohol_shop", "furniture", "art_gallery"]],
];
const OPEN_GROUND = new Set(["park", "parking", "stadium", "pitch", "sports_centre", "playground", "garden", "cemetery"]);
const useOf = (props = {}) => {
  const c = props.class, sc = props.subclass;
  if (OPEN_GROUND.has(c) || OPEN_GROUND.has(sc)) return null;
  for (let i = 0; i < USES.length; i++) if (USES[i][1].includes(sc) || USES[i][1].includes(c)) return i;
  return null;
};
function inRing(p, x, y) { let k = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) k = !k; } return k; }
function ringDist(p, x, y) {
  let d = 1e9;
  for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)); d = Math.min(d, Math.hypot(ax + dx * t - x, ay + dy * t - y)); }
  return d;
}
/// Sets `use`, `useAt` (where the place of note is) and `useName` (when the map names it) on the
/// scene's footprints; returns how many.
export function attachUses(scene, pois = []) {
  if (!pois || !pois.length || !scene.walls) return 0;
  const best = new Map();
  for (const f of pois) {
    const u = useOf(f.props); if (u === null || !f.pt) continue;
    const [x, y] = f.pt;
    let hit = -1, hd = 15;
    scene.walls.forEach((w, i) => {
      if (hit >= 0 && hd === 0) return;
      const ax = w.p[0][0], ay = w.p[0][1]; if (Math.abs(ax - x) > 120 || Math.abs(ay - y) > 120) return;
      if (inRing(w.p, x, y)) { hit = i; hd = 0; return; }
      const d = ringDist(w.p, x, y); if (d < hd) { hd = d; hit = i; }
    });
    if (hit < 0) continue;
    const was = best.get(hit);
    if (!was || u < was.u) best.set(hit, { u, at: [Math.round(x * 10) / 10, Math.round(y * 10) / 10], name: f.props.name || f.props["name:latin"] || "" });
  }
  for (const [i, { u, at, name }] of best) { scene.walls[i].use = USES[u][0]; scene.walls[i].useAt = at; if (name) scene.walls[i].useName = String(name).slice(0, 60); }
  return best.size;
}
