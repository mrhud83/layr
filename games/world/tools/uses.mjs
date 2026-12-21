// Adds what the buildings are used for (place.js attachUses) to a saved scene, from the map's
// places of note, without redrawing anything else. Needs the network.
//   NODE_USE_ENV_PROXY=1 node tools/uses.mjs data/old-town.json
import fs from "node:fs";
import { loadArea } from "../src/tiles.js";
import { attachUses } from "../src/place.js";
const file = process.argv[2];
const scene = JSON.parse(fs.readFileSync(file, "utf8"));
if (!scene.place) throw new Error("the scene has no place (origin)");
const layers = await loadArea({ lat: scene.place.lat, lng: scene.place.lng }, scene.half || 400);
for (const w of scene.walls) { delete w.use; delete w.useAt; delete w.useName; }
const n = attachUses(scene, layers.poi);
const tally = {}; for (const w of scene.walls) if (w.use) tally[w.use] = (tally[w.use] || 0) + 1;
console.log("places of note", layers.poi.length, "buildings given a use", n, tally);
fs.writeFileSync(file, JSON.stringify(scene));
