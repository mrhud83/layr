// Packs the rules into one file for the iPhone app.
//   ../ios/GameCore/Sources/GameCore/Resources/rules.js   (loaded by JavaScriptCore)
import { build } from "esbuild";

const out = new URL("../../ios/GameCore/Sources/GameCore/Resources/", import.meta.url).pathname;
await build({
  entryPoints: [new URL("../src/api.js", import.meta.url).pathname],
  bundle: true, format: "iife", globalName: "LayrRules", target: "es2019",
  outfile: out + "rules.js", legalComments: "none",
  banner: { js: "// Built from games/rules/src by `npm run build`. Do not edit by hand." },
});
console.log("rules.js written to", out);
