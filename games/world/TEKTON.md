# Tekton territory

From games/world with Node 22 or later, run the following in a checkout of Tekton.

```sh
npm ci
npm test
npm run build
node tools/territory-site.mjs /tmp/tekton-site
python3 -m http.server 8080 --directory /tmp/tekton-site
```

Open http://localhost:8080/ for the regular location prompt or
http://localhost:8080/?data=old-town.json for the public Old Town sample.
Use localhost or HTTPS for location access. Add `&theme=classic` to the sample URL for comparison.
The territory script bundles the browser viewer separately from the iOS game build.
For a packaged scene use `node tools/corner-page.mjs data/old-town.json /tmp/tekton-sample`
and serve that folder. The packaging tools replace the specified output folder.

The address selects the local map. Its streets, plots, building outlines and heights
inform a fictional city. The wall covers roughly 30 hectares on a full 800 m map,
shrinking on small maps. Roads are clipped and at most four well-spaced entrances
are selected. The southern shore, islands and inland hills are invented. A supplied
boundary takes precedence and retains the existing outer landscape.

## Art and quality

- Buildings share the existing material batches and distance cells. Worship sites become sanctuaries, medical sites become healing courts and long buildings become stoas. Terraces and detached homes share facade parts. Missing map tags limit these distinctions.
- The original limestone set uses mipmapped ETC1S in KTX2. The three maps together are 181,073 bytes at 512 on phones and 573,609 bytes at 1024 on desktop. The site includes the Three.js Basis transcoder separately. Existing scans and fallback masonry retain their original formats.
- To rebake the maps, put the official Basis Universal web encoder build files next to one another, rename basis_encoder.js to basis_encoder.cjs, and run `node tools/real/tekton-stone.mjs /path/to/basis_encoder.cjs`. WebP inspection copies are optional and should stay outside the published art directory.
- Phone rendering uses fewer terrain samples, a 90 m detailed building radius, smaller lane masks and a 650,000 pixel target. Desktop raises the target to 4.15 million pixels. The shot mode bypasses the pixel budget. Test movement and memory on actual phones before rollout.

For phone regression checks add `&tier=phone` to the sample URL.
On phones, distant buildings keep collision volumes and entrances, with a single simplified mesh even when approached.
The full landmark and home detail near the anchor is preserved.
The phone tree atlas uses 16 directions per species. Desktop keeps 64.
