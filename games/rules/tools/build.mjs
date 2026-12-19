// Packs the rules into one file for the iPhone app and writes the art out as data.
//   ../ios/GameCore/Sources/GameCore/Resources/rules.js   (loaded by JavaScriptCore)
//   ../ios/GameCore/Sources/GameCore/Resources/art.json   (sprites and palettes)
import { build } from "esbuild";
import { writeFileSync } from "node:fs";
import * as art from "../src/art.js";
import { TEAM_COLORS } from "../src/catalog.js";

const out = new URL("../../ios/GameCore/Sources/GameCore/Resources/", import.meta.url).pathname;
await build({
  entryPoints: [new URL("../src/api.js", import.meta.url).pathname],
  bundle: true, format: "iife", globalName: "LayrRules", target: "es2019",
  outfile: out + "rules.js", legalComments: "none",
  banner: { js: "// Built from games/rules/src by `npm run build`. Do not edit by hand." },
});
writeFileSync(out + "art.json", JSON.stringify({
  ink: art.INK, skin: art.SKIN, undead: art.UNDEAD, hair: art.HAIR, fit: art.FIT, rarityInk: art.RARITY_INK,
  body: art.BODY, heads: art.HEADS, gear: art.GEAR, sprites: art.SPRITES,
  ground: art.GROUND, sky: art.SKY, accent: art.ACCENT, teamColors: TEAM_COLORS,
}, null, 1));
console.log("rules.js and art.json written to", out);
