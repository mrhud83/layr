// Pack the world into the two files the iPhone app carries: one page and one script.
//   node tools/build.mjs
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, ".."), out = path.resolve(root, "../ios/LayrGames/World");
fs.mkdirSync(out, { recursive: true });
await build({ entryPoints: [path.join(root, "src/app.js")], bundle: true, minify: true, format: "iife", target: "safari16", legalComments: "eof", outfile: path.join(out, "world.js") });
fs.copyFileSync(path.join(root, "src/world.html"), path.join(out, "world.html"));
for (const f of fs.readdirSync(path.join(root, "art"))) if (f.endsWith(".jpg")) fs.copyFileSync(path.join(root, "art", f), path.join(out, f));
console.log(`world.js ${(fs.statSync(path.join(out, "world.js")).size / 1024).toFixed(0)} KB`);
