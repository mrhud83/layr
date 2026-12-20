# Surface pictures

Small pictures of real and painted surfaces that the world lays over its ground, walls and roofs. Each is 512 by 512 (the `-n` files hold surface relief rather than colour), cut down from the source. All are dedicated to the public domain (CC0), so no credit is required; this file records where they came from.

| File | What | Source |
| --- | --- | --- |
| `town-clay.jpg`, `town-clay-n.jpg` | Realm clay roof tiles (colour, surface relief) | ambientCG, `RoofingTiles007` |
| `town-slate.jpg`, `town-slate-n.jpg` | Realm slate roofs (colour, surface relief) | Poly Haven, `roof_slates_02` |
| `town-road.jpg` | Realm mud roads | Poly Haven, `dry_ground_rocks` |
| `town-yard.jpg` | Realm worn earth and yards | Poly Haven, `grass_path_2` |
| `town-grass.jpg` | Realm grass | Poly Haven, `leafy_grass` |
| `town-meadow.jpg` | Realm rough ground under trees | Poly Haven, `forrest_ground_01` |
| `town-stone.jpg` | Realm stonework, church, plinths | Poly Haven, `old_stone_wall` |
| `town-wood.jpg` | Realm boards, beams, clutter | Poly Haven, `weathered_planks` |
| `plaster.jpg` | Realm plaster walls | Quaternius, Medieval Village MegaKit, `T_Plaster` |
| `ash.jpg` | Wasteland ground | Poly Haven, `withered_grass` |
| `mud.jpg` | Wasteland woodland floor | Poly Haven, `brown_mud_leaves_01` |
| `cracked.jpg` | Wasteland trails | Poly Haven, `mud_cracked_dry_03` |
| `asphalt.jpg` | Wasteland roads | Poly Haven, `asphalt_02` |
| `stained.jpg` | Wasteland walls | Poly Haven, `worn_plaster_wall` |
| `rust.jpg` | Wasteland roofs | Poly Haven, `rusty_corrugated_iron` |

Heights (only in `tools/terrain.py`, never shipped as pictures): Terrarium elevation tiles from the AWS Open Data terrain tiles (Mapzen), derived from USGS 3DEP/SRTM and other public sources. Aerial pictures used by `tools/terrain.py` to find tree canopy: USGS The National Map orthoimagery (public domain); only the derived tree points are kept, and only beside the scene.

The Poly Haven pictures (polyhaven.com, CC0) and the ambientCG tiles (ambientcg.com, CC0) were taken from the copies kept at github.com/zuujis-cc0, and the Quaternius kit (quaternius.com, CC0) from the copy at github.com/J-Ponzo/gltf-medieval-village-megakit. Both are other people's copies of the originals, each stating the CC0 dedication; the originals' own sites could not be reached from the machine this was built on to compare.

## Real assets for the corner mode (`art/real/`)

Scanned and photographed assets used by the street-corner mode (`town.html?corner`, `src/corner/`). Every one is from Poly Haven (polyhaven.com), downloaded through its own API (api.polyhaven.com, dl.polyhaven.org), and dedicated to the public domain under CC0 1.0: free to use, change and ship in a game, no credit required. Credit is given here anyway. They were cut down for phones by the scripts in `tools/real/` (trees: `blender-tree.py`, `bake-tree.mjs`, `pack-tree.mjs`; props and plants: `blender-prop.py`, `pack-prop.mjs`, `pack-plant.mjs`; surfaces: `pack-tex.mjs`). These files are not copied into the iPhone app's bundle.

| Files | Asset | Authors | Source | Licence |
| --- | --- | --- | --- | --- |
| `real/trees/olive*` (gnarled orchard tree) | Island Tree 01 | Rob Tuytel, Rico Cilliers | https://polyhaven.com/a/island_tree_01 | CC0 1.0 |
| `real/trees/birch*` (broadleaf: young trees, and scaled up as the shade trees) | Tree Small 02 | Rico Cilliers | https://polyhaven.com/a/tree_small_02 | CC0 1.0 |
| `real/plants/tuft*` (grass clumps cut from its picture onto crossed cards) | Grass Medium 01 | Rob Tuytel, Rico Cilliers | https://polyhaven.com/a/grass_medium_01 | CC0 1.0 |
| `real/plants/nettle*` (decimated) | Nettle Plant | Rob Tuytel, Rico Cilliers | https://polyhaven.com/a/nettle_plant | CC0 1.0 |
| `real/plants/weed*` (decimated) | Weed Plant 02 | Rob Tuytel, Rico Cilliers | https://polyhaven.com/a/weed_plant_02 | CC0 1.0 |
| `real/plants/shrub*` (decimated) | Shrub 02 | Rico Cilliers | https://polyhaven.com/a/shrub_02 | CC0 1.0 |
| `real/plants/bush*` (decimated) | Shrub 04 | Rico Cilliers | https://polyhaven.com/a/shrub_04 | CC0 1.0 |
| `real/tex/grass-*` | Aerial Grass Rock | Rob Tuytel | https://polyhaven.com/a/aerial_grass_rock | CC0 1.0 |
| `real/tex/path-*` | Grass Path 3 | Rob Tuytel | https://polyhaven.com/a/grass_path_3 | CC0 1.0 |
| `real/tex/wetmud-*` | Brown Mud 02 | Rob Tuytel | https://polyhaven.com/a/brown_mud_02 | CC0 1.0 |
| `real/tex/clay-*` | Clay Roof Tiles 02 | Amal Kumar | https://polyhaven.com/a/clay_roof_tiles_02 | CC0 1.0 |
| `real/tex/slate-*` | Roof Slates 02 | Rob Tuytel | https://polyhaven.com/a/roof_slates_02 | CC0 1.0 |
| `real/tex/plaster-*` | Medieval Wall 01 | Rob Tuytel | https://polyhaven.com/a/medieval_wall_01 | CC0 1.0 |
| `real/tex/stone-*` | Medieval Wall 02 | Rob Tuytel | https://polyhaven.com/a/medieval_wall_02 | CC0 1.0 |
| `real/tex/oak-*` | Weathered Planks | Dario Barresi, Dimitrios Savva | https://polyhaven.com/a/weathered_planks | CC0 1.0 |
| `real/tex/thatch-*` | Reed Roof 04 | Rob Tuytel | https://polyhaven.com/a/reed_roof_04 | CC0 1.0 |
| `real/tex/shutter-*` | Wood Shutter | Dimitrios Savva | https://polyhaven.com/a/wood_shutter | CC0 1.0 |
| `real/props/barrel*` | Wooden Barrels 01 (one barrel, decimated) | James Ray Cock | https://polyhaven.com/a/wooden_barrels_01 | CC0 1.0 |
| `real/props/crate*` | Wooden Crate 01 (decimated) | James Ray Cock | https://polyhaven.com/a/wooden_crate_01 | CC0 1.0 |
| `real/props/bucket*` | Wooden Bucket 01 (decimated) | James Ray Cock | https://polyhaven.com/a/wooden_bucket_01 | CC0 1.0 |
| `real/props/basket*` | Wicker Basket 01 (decimated) | Kuutti Siitonen | https://polyhaven.com/a/wicker_basket_01 | CC0 1.0 |
| `real/sky/sky.hdr`, `real/sky/sky-dome.jpg` (sky and its light) | Kloppenheim 06 (Pure Sky) | Greg Zaal, Jarod Guest | https://polyhaven.com/a/kloppenheim_06_puresky | CC0 1.0 |

## The corner's controls (`art/real/ui/`)

The war-table sheet and crest of the corner mode (`src/corner/sheet.js`). The crest, clasp, dial, pennant and button icons are original drawings made in the code as SVG; nothing is taken from any game.

| Files | What | Source | Licence |
| --- | --- | --- | --- |
| `real/ui/fonts/pirata-one.woff2` | Pirata One (Latin subset), inscriptions and titles | Rodrigo Fuenzalida, Nicolas Massi; Fontsource package `@fontsource/pirata-one` 5.3.1 | SIL Open Font License 1.1 (`real/ui/fonts/OFL-PirataOne.txt`; Reserved Font Name "Pirata") |
| `real/ui/fonts/eb-garamond-500.woff2` | EB Garamond Medium (Latin subset), reading text | The EB Garamond Project Authors; Fontsource package `@fontsource/eb-garamond` 5.3.1 | SIL Open Font License 1.1 (`real/ui/fonts/OFL-EBGaramond.txt`) |
| `real/ui/iron.webp`, `real/ui/parch.webp`, `real/ui/leather.webp` | Hammered iron, parchment, leather | Drawn from seeded noise by `tools/real/ui-tex.mjs` | Original to this project |
| `real/ui/oak.webp` | Oak boards of the war table | Poly Haven Wood Shutter (Dimitrios Savva, https://polyhaven.com/a/wood_shutter), turned and darkened by `tools/real/ui-tex.mjs` | CC0 1.0 |
| `real/ui/pommel.svg` | Sword-pommel slider knob | Original drawing | Original to this project |

The font files are the unmodified Latin subsets as published in the Fontsource packages.
