// Any place on Earth as a scene: find it by name (or take a latitude and longitude), fetch the
// open map data and the ground heights around it, and prepare the same scene file the offline
// tools make. Everything runs in the browser, straight from public sources:
//   names   Nominatim (OpenStreetMap), one request per search
//   map     OpenFreeMap vector tiles (see tiles.js)
//   heights Terrarium elevation tiles (Mapzen / USGS and others, on AWS open data)
// If the heights cannot be had (no network, no CORS) the ground is left flat and a note says so.
import { loadArea } from "./tiles.js";
import { makeScene } from "./prep.js";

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
  const wait = lastSearch + 1100 - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastSearch = Date.now();
  const url = `${GEOCODER}?format=jsonv2&limit=5&q=${encodeURIComponent(text)}`;
  const res = await fetchFn(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`search: ${res.status}`);
  const list = await res.json();
  if (!list.length) return null;
  // A town's boundary is centred on its land, often out in the fields; its "place" point sits in
  // the middle of the houses. Prefer that, then anything that is not a boundary.
  const p = list.find((r) => r.category === "place") || list.find((r) => r.category !== "boundary") || list[0];
  return { lat: +p.lat, lng: +p.lon, name: shortName(p.display_name || text) };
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
  const cv = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(W, Hh) : Object.assign(document.createElement("canvas"), { width: W, height: Hh });
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  const jobs = [];
  for (let tx = tx0; tx <= tx1; tx++) for (let ty = ty0; ty <= ty1; ty++) jobs.push((async () => {
    const res = await fetchFn(`${TERRARIUM}/${z}/${tx}/${ty}.png`, { mode: "cors" });
    if (!res.ok) throw new Error(`heights: ${res.status}`);
    const bmp = await createImageBitmap(await res.blob());
    ctx.drawImage(bmp, (tx - tx0) * 256, (ty - ty0) * 256);
  })());
  try { await Promise.all(jobs); } catch { return null; }
  let data;
  try { data = ctx.getImageData(0, 0, W, Hh).data; } catch { return null; }   // a tainted canvas: no CORS
  const at = (i, j) => { const o = (Math.min(Hh - 1, Math.max(0, j)) * W + Math.min(W - 1, Math.max(0, i))) * 4; return data[o] * 256 + data[o + 1] + data[o + 2] / 256 - 32768; };
  const n = Math.floor((2 * half) / step) + 1, hs = new Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = -half + i * step, y = -half + j * step;
    const fx = px(origin.lng + x / kx) - tx0 * 256, fy = py(origin.lat + y / ky) - ty0 * 256;
    const a = Math.floor(fx), b = Math.floor(fy), u = fx - a, v = fy - b;
    hs[j * n + i] = (at(a, b) * (1 - u) + at(a + 1, b) * u) * (1 - v) + (at(a, b + 1) * (1 - u) + at(a + 1, b + 1) * u) * v;
  }
  // Sea and holes in the data come back far below zero: hold them to the lowest real ground.
  const real = hs.filter((h) => h > -100);
  if (!real.length) return null;
  const floor = Math.min(...real);
  for (let k = 0; k < hs.length; k++) if (hs[k] < floor) hs[k] = floor;
  const lo = floor, q = 0.1;
  return { n, step, min: Math.round(lo * 10) / 10, q, d: hs.map((h) => Math.round((h - lo) / q)) };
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
  if (height) scene.height = height;
  scene.place = { lat: origin.lat, lng: origin.lng, name: place.name || "" };
  return { scene, flat: !height, moved: origin.lat !== place.lat || origin.lng !== place.lng };
}
