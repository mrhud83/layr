// Paint the hand-drawn map (src/sketch.js) from a scene file and save it as a picture.
//   node tools/sketch-shots.mjs <scene.json> <out.jpg> [look] [width] [height] [pixels per metre] [centre x] [centre y]
import { createRequire } from "node:module";
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const [sceneFile, out, look = "realm", w = "1600", h = "1600", scale = "6", cx = "0", cy = "0"] = process.argv.slice(2);
const code = (await build({ entryPoints: [path.resolve(import.meta.dirname, "../src/sketch.js")], bundle: true, format: "iife", globalName: "Sketch", write: false })).outputFiles[0].text;
const browser = await chromium.launch();
const page = await browser.newPage();
page.on("pageerror", (e) => console.log("page error:", e.message));
await page.setContent(`<canvas id="c" width="${w}" height="${h}"></canvas>`);
await page.addScriptTag({ content: code });
const t = Date.now();
const url = await page.evaluate(([scene, o]) => { const c = document.getElementById("c"); Sketch.paint(c, scene, o); return c.toDataURL("image/jpeg", 0.92); },
  [JSON.parse(fs.readFileSync(sceneFile, "utf8")), { look, scale: +scale, centre: [+cx, +cy] }]);
fs.writeFileSync(out, Buffer.from(url.split(",")[1], "base64"));
console.log(`${path.basename(out)}: ${w}x${h} at ${scale} px a metre, ${Date.now() - t} ms`);
await browser.close();
