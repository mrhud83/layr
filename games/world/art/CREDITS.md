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
