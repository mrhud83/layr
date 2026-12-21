// Adds the open ground (lots: car parks as pastures, pitches and schoolyards as greens, big lawns as
// meadows, service yards as stable yards) and what each road line is (`s`: alley, aisle, steps...)
// to a saved scene, from the map's tiles (src/lots.js), without redrawing anything else. Needs the
// network.
//   NODE_USE_ENV_PROXY=1 node tools/lots.mjs data/old-town.json
import fs from "node:fs";
import { loadArea } from "../src/tiles.js";
import { attachGround } from "../src/lots.js";
const file = process.argv[2];
const scene = JSON.parse(fs.readFileSync(file, "utf8"));
if (!scene.place) throw new Error("the scene has no place (origin)");
const layers = await loadArea({ lat: scene.place.lat, lng: scene.place.lng }, scene.half || 400);
const r = attachGround(scene, layers);
const tally = {}; for (const l of scene.lots) tally[l.k] = (tally[l.k] || 0) + 1;
const st = {}; for (const l of scene.lines) if (l.s) st[l.s] = (st[l.s] || 0) + 1;
console.log("lines tagged", r.tagged, st, "lots", tally);
fs.writeFileSync(file, JSON.stringify(scene));
