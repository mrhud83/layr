// Period maps: the surveyed sheets of the US Geological Survey's Historical Topographic Map Collection (1880s to 2000s).
// The scans are public-domain GeoTIFFs on a public bucket. Only the part of a sheet around the reader is fetched
// (ranged requests for the JPEG tiles that cover it), then set to the ground from the sheet's own projection.
const BUCKET = "https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/GeoTIFF/";
const RAD = Math.PI / 180, HALF = 4300, MAXPX = 2300, WIDE = 9000, WIDEPX = 1500;
const WGS = { a: 6378137, e2: 0.00669437999014 };
// offsets from each sheet datum to WGS84, metres (NIMA TR8350.2 mean values). The files label every older datum "NAD27".
const SHIFT = { AK: [-5, 135, 172], HI: [61, -285, -181], PR: [11, 72, -101], VI: [11, 72, -101], "": [-8, 160, 176] };

const cells = new Map();
async function cell(lat, lon) {
  const key = `${Math.floor(lat)}_${Math.floor(lon)}`;
  if (!cells.has(key)) cells.set(key, fetch(new URL(`../data/topo/${key}.json`, import.meta.url)).then(r => r.ok ? r.json() : []).catch(() => []));
  return cells.get(key);
}

/** Every surveyed sheet that covers this spot, oldest first. */
export async function sheetsAt(loc) {
  const out = [];
  for (const [folder, name, scale, n, w, s, e, eds] of await cell(loc.lat, loc.lon)) {
    if (!(loc.lat < n && loc.lat >= s && loc.lon >= w && loc.lon < e)) continue;
    for (let i = 0; i < eds.length; i += 2) out.push({
      id: `${folder}_${name}_${eds[i + 1]}`, folder, name: decodeURIComponent(name), scale, n, w, s, e, year: eds[i],
      url: `${BUCKET}${folder}/${folder}_${name}_${eds[i + 1]}_${eds[i]}_${scale}_geo.tif`,
    });
  }
  return out.sort((a, b) => a.year - b.year || b.scale - a.scale);
}

/** The sheet a person would have been handed in a given year: the newest survey not later than it. */
export function sheetFor(sheets, year) {
  sheets = sheets.filter(x => !x.bad);
  let past = sheets.filter(x => x.year <= year);
  if (!past.length) { const first = sheets[0]; return first && first.year - year <= 12 ? first : null; } // the first survey stands in for the few years before it
  if (past.some(x => x.scale <= 63360)) past = past.filter(x => x.scale <= 63360); // the small-scale regional sheets only where nothing closer was drawn
  return past[past.length - 1];
}

// ---------- reading the file ----------
async function bytes(url, a, b, signal) {
  const r = await fetch(url, { headers: { Range: `bytes=${a}-${b - 1}` }, signal });
  if (!r.ok) throw Object.assign(new Error("sheet " + r.status), r.status === 404 || r.status === 403 ? { code: "missing" } : {}); // some sheets in the index were never published as GeoTIFF
  const u = new Uint8Array(await r.arrayBuffer());
  return r.status === 206 ? u : u.subarray(a, b);
}
async function open(url, signal) {
  let head = await bytes(url, 0, 49152, signal), le = head[0] === 0x49;
  if (!((head[0] === 0x49 && head[1] === 0x49) || (head[0] === 0x4d && head[1] === 0x4d))) throw new Error("not a TIFF");
  const need = async (off, len) => { // a view on [off, off+len), fetched if the first read did not reach it
    if (off + len <= head.length) return new DataView(head.buffer, head.byteOffset + off, len);
    const u = await bytes(url, off, off + len, signal); return new DataView(u.buffer, u.byteOffset, len);
  };
  const SIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 12: 8 };
  const levels = []; let geo = null, off = (await need(4, 4)).getUint32(0, le);
  while (off && levels.length < 12) {
    const n = (await need(off, 2)).getUint16(0, le), ent = await need(off + 2, n * 12 + 4), t = {};
    for (let i = 0; i < n; i++) {
      const tag = ent.getUint16(i * 12, le), typ = ent.getUint16(i * 12 + 2, le), cnt = ent.getUint32(i * 12 + 4, le), size = (SIZE[typ] || 1) * cnt;
      if (![256, 257, 259, 262, 322, 323, 324, 325, 347, 33550, 33922, 34735, 34736].includes(tag)) continue;
      const v = size <= 4 ? new DataView(ent.buffer, ent.byteOffset + i * 12 + 8, 4) : await need(ent.getUint32(i * 12 + 8, le), size);
      if (tag === 347) { t[tag] = new Uint8Array(v.buffer, v.byteOffset, size).slice(); continue; }
      const arr = new Array(cnt);
      for (let k = 0; k < cnt; k++) arr[k] = typ === 3 ? v.getUint16(k * 2, le) : typ === 4 ? v.getUint32(k * 4, le) : typ === 12 ? v.getFloat64(k * 8, le) : v.getUint8(k);
      t[tag] = arr;
    }
    if (t[259]?.[0] !== 7 || !t[324] || !t[322]) throw new Error("sheet is not stored as JPEG tiles");
    levels.push({ w: t[256][0], h: t[257][0], tw: t[322][0], th: t[323][0], offs: t[324], lens: t[325], tables: t[347] || null });
    if (!geo && t[33550] && t[33922] && t[34735]) geo = { scale: t[33550], tie: t[33922], keys: t[34735], dbl: t[34736] || [] };
    off = ent.getUint32(n * 12, le);
  }
  if (!geo) throw new Error("sheet carries no georeference");
  return { levels, geo };
}

// ---------- the sheet's projection ----------
function geoKeys(geo) {
  const k = {};
  for (let i = 4; i + 3 < geo.keys.length; i += 4) { const [id, loc, , v] = geo.keys.slice(i, i + 4); k[id] = loc === 0 ? v : loc === 34736 ? geo.dbl[v] : null; }
  return k;
}
function projector(geo, folder) {
  const k = geoKeys(geo), a = k[2057] || 6378206.4, f = 1 / (k[2059] || 294.9786982), e2 = 2 * f - f * f, e = Math.sqrt(e2);
  const unit = k[3076] === 9002 ? 0.3048 : k[3076] === 9003 ? 1200 / 3937 : 1;
  const shift = k[2048] === 4267 || Math.abs(a - 6378206.4) < 1 ? SHIFT[folder] || SHIFT[""] : null;
  const M = p => a * ((1 - e2 / 4 - 3 * e2 * e2 / 64 - 5 * e2 ** 3 / 256) * p - (3 * e2 / 8 + 3 * e2 * e2 / 32 + 45 * e2 ** 3 / 1024) * Math.sin(2 * p) + (15 * e2 * e2 / 256 + 45 * e2 ** 3 / 1024) * Math.sin(4 * p) - (35 * e2 ** 3 / 3072) * Math.sin(6 * p));
  const ct = k[3075];
  let fwd;
  if (ct === 22 || ct === 1) {
    const lat0 = (k[3081] || 0) * RAD, lon0 = (k[3080] ?? k[3088] ?? 0) * RAD, k0 = ct === 1 ? k[3092] || 1 : 1, fe = k[3082] || 0, fn = k[3083] || 0, M0 = M(lat0), ep2 = e2 / (1 - e2);
    fwd = ct === 22
      ? (p, l) => {
        const dl = l - lon0;
        if (Math.abs(p) < 1e-10) return [fe + a * dl, fn - M0];
        const N = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), E = dl * Math.sin(p), cot = 1 / Math.tan(p);
        return [fe + N * cot * Math.sin(E), fn + M(p) - M0 + N * cot * (1 - Math.cos(E))];
      }
      : (p, l) => {
        const s = Math.sin(p), c = Math.cos(p), N = a / Math.sqrt(1 - e2 * s * s), T = Math.tan(p) ** 2, C = ep2 * c * c, A = (l - lon0) * c;
        return [fe + k0 * N * (A + (1 - T + C) * A ** 3 / 6 + (5 - 18 * T + T * T + 72 * C - 58 * ep2) * A ** 5 / 120),
          fn + k0 * (M(p) - M0 + N * Math.tan(p) * (A * A / 2 + (5 - T + 9 * C + 4 * C * C) * A ** 4 / 24 + (61 - 58 * T + T * T + 600 * C - 330 * ep2) * A ** 6 / 720))];
      };
  } else if (ct === 8) {
    const p1 = k[3078] * RAD, p2 = (k[3079] ?? k[3078]) * RAD, lon0 = (k[3084] ?? k[3080] ?? 0) * RAD, lat0 = (k[3085] ?? k[3081] ?? 0) * RAD, fe = k[3086] ?? k[3082] ?? 0, fn = k[3087] ?? k[3083] ?? 0;
    const m = p => Math.cos(p) / Math.sqrt(1 - e2 * Math.sin(p) ** 2), t = p => Math.tan(Math.PI / 4 - p / 2) / ((1 - e * Math.sin(p)) / (1 + e * Math.sin(p))) ** (e / 2);
    const n = Math.abs(p1 - p2) < 1e-9 ? Math.sin(p1) : Math.log(m(p1) / m(p2)) / Math.log(t(p1) / t(p2)), F = m(p1) / (n * t(p1) ** n), r0 = a * F * t(lat0) ** n;
    fwd = (p, l) => { const r = a * F * t(p) ** n, th = n * (l - lon0); return [fe + r * Math.sin(th), fn + r0 - r * Math.cos(th)]; };
  } else throw new Error("sheet projection not handled: " + ct);

  // between WGS84 and the sheet's own datum, by the three-parameter shift (good to a few metres)
  const xyz = (p, l, el) => { const N = el.a / Math.sqrt(1 - el.e2 * Math.sin(p) ** 2); return [N * Math.cos(p) * Math.cos(l), N * Math.cos(p) * Math.sin(l), N * (1 - el.e2) * Math.sin(p)]; };
  const geod = ([x, y, z], el) => { const l = Math.atan2(y, x), r = Math.hypot(x, y); let p = Math.atan2(z, r * (1 - el.e2)); for (let i = 0; i < 5; i++) { const N = el.a / Math.sqrt(1 - el.e2 * Math.sin(p) ** 2); p = Math.atan2(z + el.e2 * N * Math.sin(p), r); } return [p, l]; };
  const own = { a, e2 };
  const toSheet = (lat, lon) => { if (!shift) return [lat * RAD, lon * RAD]; const c = xyz(lat * RAD, lon * RAD, WGS); return geod([c[0] - shift[0], c[1] - shift[1], c[2] - shift[2]], own); };
  const toWgs = (lat, lon) => { if (!shift) return [lat, lon]; const c = xyz(lat * RAD, lon * RAD, own), g = geod([c[0] + shift[0], c[1] + shift[1], c[2] + shift[2]], WGS); return [g[0] / RAD, g[1] / RAD]; };
  const [sx, sy] = geo.scale, [ti, tj, , tx, ty] = geo.tie;
  /** WGS84 degrees to pixel position in the full-size scan */
  const at = (p, l) => { const [x, y] = fwd(p, l); return [ti + (x / unit - tx) / sx, tj + (ty - y / unit) / sy]; };
  const pixel = (lat, lon) => at(...toSheet(lat, lon));
  /** the same, for a position given on the sheet's own datum (its printed corner values) */
  const pixelOwn = (lat, lon) => at(lat * RAD, lon * RAD);
  return { pixel, pixelOwn, toWgs, mpp: sx * unit };
}

const decode = blob => self.createImageBitmap ? createImageBitmap(blob) : new Promise((ok, no) => { const im = new Image(), u = URL.createObjectURL(blob); im.onload = () => { URL.revokeObjectURL(u); ok(im); }; im.onerror = () => { URL.revokeObjectURL(u); no(new Error("tile")); }; im.src = u; });
const mercY = lat => Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2)), unmerc = y => (2 * Math.atan(Math.exp(y)) - Math.PI / 2) / RAD;

/**
 * Fetch a sheet for a spot and set it square to the ground: a close piece at the scan's working detail, and a wider,
 * coarser one under it for when the whole radius is in view.
 * Returns { sheet, parts: [{ url (object URL of a JPEG), coords (four corners for a MapLibre image source), mpp, size, bytes }] }.
 */
export async function loadSheet(sheet, loc, { signal } = {}) {
  const file = await open(sheet.url, signal), pr = projector(file.geo, sheet.folder), L0 = file.levels[0];
  // some files carry a wrong scale. The mapped ground has to sit inside the scan and fill most of it.
  const [x0, y0] = pr.pixelOwn(sheet.n, sheet.w), [x1, y1] = pr.pixelOwn(sheet.s, sheet.e);
  if (!(x0 > -0.03 * L0.w && y0 > -0.03 * L0.h && x1 < 1.03 * L0.w && y1 < 1.03 * L0.h && x1 - x0 > 0.45 * L0.w && y1 - y0 > 0.45 * L0.h)) throw Object.assign(new Error("sheet georeference is unsound"), { code: "georef" });
  const near = await cut(file, pr, sheet, loc, HALF, MAXPX, signal);
  let wide = null;
  try { wide = await cut(file, pr, sheet, loc, WIDE, WIDEPX, signal); } catch (e) { if (e.name === "AbortError") throw e; console.warn("sheet, wide piece", e); }
  if (wide && wide.coords[0][0] >= near.coords[0][0] - 1e-6 && wide.coords[2][0] <= near.coords[2][0] + 1e-6 && wide.coords[0][1] <= near.coords[0][1] + 1e-6 && wide.coords[2][1] >= near.coords[2][1] - 1e-6) { URL.revokeObjectURL(wide.url); wide = null; }
  return { sheet, parts: wide ? [wide, near] : [near] };
}
async function cut({ levels }, pr, sheet, loc, half, maxpx, signal) {
  // the neat line (the edge of the mapped ground, inside the printed margin), in WGS84
  const [nlS, nlW] = pr.toWgs(sheet.s, sheet.w), [nlN, nlE] = pr.toWgs(sheet.n, sheet.e);
  const dLat = half / 111320, dLon = dLat / Math.cos(loc.lat * RAD);
  const S = Math.max(nlS, loc.lat - dLat), N = Math.min(nlN, loc.lat + dLat), W = Math.max(nlW, loc.lon - dLon), E = Math.min(nlE, loc.lon + dLon);
  if (!(N > S && E > W)) throw new Error("spot is outside the sheet");
  const wM = (E - W) * RAD * 6371008.8 * Math.cos(loc.lat * RAD), hM = (N - S) * RAD * 6371008.8;
  // the finest stored size that keeps the piece within what a phone holds comfortably
  let li = 0; while (li < levels.length - 1 && Math.max(wM, hM) / (pr.mpp * levels[0].w / levels[li].w) > maxpx) li++;
  const L = levels[li], kx = L.w / levels[0].w, ky = L.h / levels[0].h, mpp = pr.mpp / kx;
  const outW = Math.max(2, Math.round(wM / mpp)), outH = Math.max(2, Math.round(hM / mpp));

  // where each output pixel falls in the scan: exact on a coarse grid, interpolated between
  const G = 16, gu = new Float64Array((G + 1) * (G + 1)), gv = new Float64Array((G + 1) * (G + 1)), yN = mercY(N), yS = mercY(S);
  let u0 = Infinity, v0 = Infinity, u1 = -Infinity, v1 = -Infinity;
  for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) {
    const [px, py] = pr.pixel(unmerc(yN + (yS - yN) * j / G), W + (E - W) * i / G), u = px * kx, v = py * ky;
    gu[j * (G + 1) + i] = u; gv[j * (G + 1) + i] = v;
    if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v;
  }
  const cols = Math.ceil(L.w / L.tw), rows = Math.ceil(L.h / L.th);
  const tx0 = Math.max(0, Math.floor(u0 / L.tw)), tx1 = Math.min(cols - 1, Math.floor(u1 / L.tw)), ty0 = Math.max(0, Math.floor(v0 / L.th)), ty1 = Math.min(rows - 1, Math.floor(v1 / L.th));
  if (tx1 < tx0 || ty1 < ty0) throw new Error("spot is outside the scan");

  // fetch the tiles in as few ranged requests as their layout in the file allows
  const want = [];
  for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) { const i = ty * cols + tx; if (L.lens[i] > 4) want.push({ tx, ty, off: L.offs[i], len: L.lens[i] }); }
  want.sort((a, b) => a.off - b.off);
  const runs = [];
  for (const t of want) { const r = runs[runs.length - 1]; if (r && t.off - r.end < 49152 && t.off + t.len - r.start < 3e6) { r.end = t.off + t.len; r.tiles.push(t); } else runs.push({ start: t.off, end: t.off + t.len, tiles: [t] }); }
  const src = document.createElement("canvas"); src.width = (tx1 - tx0 + 1) * L.tw; src.height = (ty1 - ty0 + 1) * L.th;
  const sctx = src.getContext("2d", { willReadFrequently: true });
  const tables = L.tables && L.tables.length > 4 ? L.tables.subarray(0, L.tables.length - 2) : null; // quantisation and Huffman tables shared by every tile
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(4, runs.length) }, async () => {
    while (next < runs.length) {
      const r = runs[next++], buf = await bytes(sheet.url, r.start, r.end, signal);
      await Promise.all(r.tiles.map(async t => {
        const d = buf.subarray(t.off - r.start, t.off - r.start + t.len);
        const bmp = await decode(new Blob(tables ? [tables, d.subarray(2)] : [d], { type: "image/jpeg" }));
        sctx.drawImage(bmp, (t.tx - tx0) * L.tw, (t.ty - ty0) * L.th); bmp.close?.();
      }));
    }
  }));

  // resample onto a north-up grid that MapLibre can lay down by its four corners
  const sw = src.width, sh = src.height, sdata = new Uint32Array(sctx.getImageData(0, 0, sw, sh).data.buffer);
  const out = document.createElement("canvas"); out.width = outW; out.height = outH;
  const octx = out.getContext("2d"), img = octx.createImageData(outW, outH), odata = new Uint32Array(img.data.buffer);
  const ox = tx0 * L.tw, oy = ty0 * L.th, paper = 0xffe6eef2; // abgr: a pale paper tone where the scan has nothing
  for (let y = 0; y < outH; y++) {
    const gy = (y + 0.5) / outH * G, j = Math.min(G - 1, gy | 0), fy = gy - j, r0 = j * (G + 1), r1 = r0 + G + 1;
    for (let x = 0; x < outW; x++) {
      const gx = (x + 0.5) / outW * G, i = Math.min(G - 1, gx | 0), fx = gx - i;
      const u = (gu[r0 + i] * (1 - fx) + gu[r0 + i + 1] * fx) * (1 - fy) + (gu[r1 + i] * (1 - fx) + gu[r1 + i + 1] * fx) * fy - ox;
      const v = (gv[r0 + i] * (1 - fx) + gv[r0 + i + 1] * fx) * (1 - fy) + (gv[r1 + i] * (1 - fx) + gv[r1 + i + 1] * fx) * fy - oy;
      const ui = u | 0, vi = v | 0;
      odata[y * outW + x] = ui >= 0 && vi >= 0 && ui < sw && vi < sh ? sdata[vi * sw + ui] : paper;
    }
  }
  octx.putImageData(img, 0, 0);
  src.width = src.height = 0;
  const blob = await new Promise(ok => out.toBlob(ok, "image/jpeg", 0.9));
  out.width = out.height = 0;
  return { url: URL.createObjectURL(blob), coords: [[W, N], [E, N], [E, S], [W, S]], mpp, size: [outW, outH], bytes: want.reduce((n, t) => n + t.len, 0) };
}
