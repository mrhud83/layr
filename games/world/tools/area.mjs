// Make a scene file for any place from the live open map data, exactly as the app does.
//   node tools/area.mjs <lng> <lat> <out.json> [half-size in metres]
import fs from "node:fs";
import { loadArea } from "../src/tiles.js";
import { makeScene } from "../src/prep.js";

const [lng, lat, out, half = "400"] = process.argv.slice(2);
const t = Date.now();
const layers = await loadArea({ lng: +lng, lat: +lat }, +half);
const t1 = Date.now();
const scene = makeScene(layers, +half);
fs.writeFileSync(out, JSON.stringify(scene));
console.log(`${out}: ${scene.walls.length} houses in ${scene.roofs.length} roofs and ${scene.flats.length} flat tops, ${scene.lines.length} road lines, ` +
  `${scene.trees.length} trees, ${scene.water.length} waters, ${scene.waterLines.length} streams, ${scene.wood.length} woods, ${scene.lawns.length} lawns ` +
  `(fetch ${t1 - t} ms, prepare ${Date.now() - t1} ms, ${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
