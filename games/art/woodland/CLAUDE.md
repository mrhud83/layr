# LAYR • Woodland Pen edition

Use manifest.json as the source of truth. The 136 PNGs include one composite reference and 135 reusable pieces. Catalogue.jpg shows every entry at a normalized preview size. The key in 01_style is an actual 64 × 64 metre assembly at export scale. Only that reference includes a ground shadow pass. This pack supersedes the earlier starter art.

## Integration

1. Look up assets by exact id. For example cart_4x2_a and cart_track_16x4_a are different layers. File paths are relative to manifest.json. World coordinates are in metres. The PNGs use 32 pixels per metre.
2. For each placed asset, crop contentRectPx [x,y,width,height] and draw the result centred on the target with metersXY [width,height]. If drawing the full frame, use canvasPx divided by 32 for its size. Ignore padding when computing hit tests. House names use short side first. The ridge lies on the X axis. A house_7x10 sprite occupies 320 × 224 px on a 336 × 240 canvas.
3. Sprites have an 8 px transparent gutter on all four sides. For stamps, game pieces, wall tower and gate with exact canvas sizes the margin is inside those sizes. For houses, vegetation and other measured sprites the margin is outside the footprint. Tiles and strips have no gutter. Tiled terrain is opaque except the fog and the water-side bank. Masks and finish textures use one greyscale channel.
4. Sample ground in world space. Use repeat xy for periodic surfaces, repeat x for strips and clamp the other axis. On curves use cumulative path length as U. The edge mask is white on the land side and black on the other. Multiply the mask by your blend weight. Bank water lies at positive local Y. Fade the outer edge of a junction over the roads. Bridge decks run along X. Draw the end on the left, repeat the middle and mirror the end horizontally at the far side. Use a small overlap beneath posts. Keep each texture in a separate repeating sampler or extrude mip borders in the atlas.
5. For odd footprints, clip courses to the polygon, align the ridge and apply the roof stamps. Whole buildings already carry their details. Keep rotate=false canopies and props oriented with light at upper left. Choose variants by a persistent feature identifier. Apply shadows behind objects in a shared world direction. Use a blurred alpha silhouette with cool grey ink as a starting point. Keep ground shadows out of the asset images.
6. Draw ground, fields, river and banks, road surfaces, bridges, buildings, props, vegetation and game overlays in that order. Tint game pieces by multiplying the neutral RGB by team colour and retaining alpha. Use paper and watercolour as weak soft-light layers. Use cloud_shadow as a moving opacity mask. These finishes are optional.
7. On phones load the visible assets only. Cache terrain in chunks and reuse decoded sprite textures. Skip the style key and catalogue in the production bundle. Avoid decoding the entire pack on launch. The editor does not need Node or runtime image generation.

## Rebuild and test

The source directory contains the original Pen drawing primitives and the export extensions. Use Node 24 with npm. Run npm install then npm run build inside source in a working copy. This regenerates the category folders, source/index.json, manifest.json, Catalogue.jpg and the style key. It overwrites matching outputs. The shipping PNGs need no dependencies. No API keys or external imagery are needed.

- art.js, guild.js and pen.js supply seeded strokes, roof plates, canopies, fabric and timber.
- build.cjs runs the shared functions together and disables the app shadow fills for export.
- export.js fits isolated artwork, sets margins, records units and writes PNGs.
- terrain.js draws the ground, roads, masks and roof materials.
- pieces.js draws buildings, vegetation, props, barriers, game pieces and overlays.
- cottages.cjs replaces the 14 house plates and barn with shingled versions. It uses the included illustrated material sheet shingles.png. Each house has a built-in masonry chimney. Skip chimney stamps on those houses. Run node cottages.cjs followed by node proof.cjs to refresh only these buildings and the previews.
- proof.cjs assembles the key from the exported PNGs. It checks counts, dimensions, edge pixel equality, transparent borders, neutral game colours and colour profiles. Then it writes the catalogue and final manifest.

The terrain and props are original procedural drawings. Stroke width changes with subject scale, with narrower lines for grain and hatching. The key is a fictional scene for comparing the art, independent of any particular geographic location.

## Refined Pen release

The 14 houses and barn have new shingle art. Eight houses have plain rooflines and six have one cross-gable. All 14 have a chimney. The windmill, other landmarks and all other reusable PNGs are unchanged. Existing filenames, manifest IDs, dimensions and margins are preserved.

Open LAYR-Pen.html directly for the standalone editor. Project lets you switch between two sample places. The editor uses the eleven rectangular plates for its editable rectangular buildings. The three L plans are available in the full sprite library. For the tilted view the chimney is part of the roof texture. The editor retains its original procedural landscape and props.

Inside source, npm run refresh rebuilds the changed plates, checks the pack, updates the catalogue, packs the browser editor and writes the previews. Keep the editor and previews folders beside source. The sample illustrations are approximate examples based on fixed layouts. The preview scripts load the exported PNGs directly. To change the building art, edit cottages.cjs and run refresh. The files houses.png and LAYR-Pen.html are generated outputs.
