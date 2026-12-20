# The game world

The real ground around a game, redrawn from open map data in the game's style and drawn in 3D. It began as a study of the look and is now what the iPhone app shows while a game is played (map look "Game world").

There are two ways in:

- **In the app.** `src/app.js` runs inside the app's play screen. It fetches the map data for the place straight from the phone (`src/tiles.js`, one to four small squares from OpenFreeMap), turns it into a scene (`src/prep.js`), builds the world (`src/world.js`), and then draws the game the app describes to it: the player, the camera, the field's edge, bases, flags and everything else on the ground. `npm run build` packs it into `../ios/LayrGames/World/`, which the app carries. That folder is committed, and the build checks fail if it is out of date.
- **The study tools.** `tools/fetch.py` and `tools/prep.py` do the same job from a different open source (Overture Maps) and can place trees from an aerial picture. They are how the look was first judged.

What it does, with no hand work per place and no AI:

1. `tools/fetch.py` reads open map data for a square round any point: house outlines, roads and paths, water, woods, pitches, and a coarse satellite-derived layer saying where the ground is tree-covered.
2. `tools/prep.py` tidies it: touching houses become rows, each house keeps its own stretch of roof, roads become ribbons, trees are planted in the woods and scattered through leafy gardens.
3. `src/world.js` builds a 3D world from that in one of the looks, by giving each kind of thing a themed object:

| In the data | The Realm (fantasy) | The Wasteland (apocalypse) |
| --- | --- | --- |
| Houses | Timber-framed houses, tiled roofs, lit windows, chimneys | The same houses stained and boarded, a third with the roof gone and the walls broken |
| Lanes | Cobbled lanes with lanterns | Cracked asphalt, faded markings, wrecked cars, a few fires |
| Main roads | Rivers | Wider cracked roads |
| Woods and garden trees | Full trees, a few in autumn colour | Dead trunks, stumps, a few sick survivors |
| Streams | Clear water | Glowing green water |
| Open ground | Meadow with tufts and flowers | Ash and scorched earth |

## Try it

```bash
cd games/world && npm install
```

```bash
node tools/shots.mjs data/central-park.json shots
```

That writes four pictures into `shots/` (it needs Playwright). `data/central-park.json` is a sample place. To make another:

```bash
pip install pyarrow shapely
```

```bash
python3 tools/fetch.py /tmp/place -73.9665 40.7812 && python3 tools/prep.py /tmp/place -73.9665 40.7812 data/place.json
```

`prep.py` also takes an aerial picture of the same square as a last argument. With one, trees are planted where the picture is dark green (a plain colour rule), so they stand where they really do. Put the picture beside the scene file as `sat.jpg` and `SHOTS=satellite:play,fantasy:play node tools/shots.mjs ...` draws the real place and the restyled one from the same camera.

Files under `data/` other than the sample are not kept in git, so a study of your own street stays on your machine.

To see the world exactly as the app carries it, driven by a made-up game, at the size of a phone:

```bash
npm run build && NODE_USE_ENV_PROXY=1 node tools/app-shots.mjs -73.9665 40.7812 shots
```

`npm test` checks the step from map data to scene against one real square of Manhattan.

## What this is not, yet

- **Not final art.** The surfaces are real: photographed grass, earth and asphalt and painted cobbles, plaster and roof tiles from public-domain packs (`art/CREDITS.md`). The shapes are not: every house, tree and car is still built from simple shapes by code. Modelled houses, trees and props from the same packs are the next step.
- **Not measured on a phone.** It has been drawn on a server with no graphics card and in the iPhone simulator. Frame rate, heat and battery on a real iPhone are unknown. The app picks a level of detail from the phone's memory and steps down by itself if it cannot keep up.
- **Needs a signal when the game starts.** The map data is fetched then. With no signal, or on a phone that cannot draw it, the app stays on Apple's map.
- **Only as good as the map data.** Houses and roads are well covered in towns. Single trees mostly are not recorded, so garden trees are plausible, not true. The app does not use the aerial-picture trick: that needs a picture source whose terms allow it everywhere.
- **No world for Neon yet.** The Realm and the Wasteland have one; Neon games show Apple's map.
- **The place a game is played is told to the map server.** Fetching the squares tells OpenFreeMap roughly where (to within a couple of kilometres), as fetching Apple's map tells Apple. The privacy policy must say so.

Map data: © OpenStreetMap contributors, under the Open Database Licence, served as OpenMapTiles squares by OpenFreeMap (the app), and Overture Maps Foundation (the study tools). The sample file and the test square are derived from it. The app shows the credit on the play screen whenever the world is up.

## The illustrated map

`src/plates.js` paints the same scene from straight above in the daylight look: the nine drawn sprites in `games/art/woodland/10_daylight` (six shingled roofs, three tree crowns) plus a paper grain. Each real building gets one roof stretched to its footprint, long buildings become terraces and big blocks become rows of houses, each tree gets a crown, and one shared blue shadow falls from all of them to the lower left. Ground, roads, water and garden plots are flat washes in the study's colours. Placement is by hash, so the same scene gives the same map everywhere and it can be painted a square at a time. The rest of the Woodland Pen pack is kept for the game pieces and as a reference.

```bash
node tools/plates-shots.mjs <scene.json> <out.jpg> [width] [height] [pixels per metre] [centre x] [centre y] [game]
```

`builder/` is a browser page that tries out the controls: one finger moves the map, two zoom, a tap picks up a house, tree or prop to move, turn, resize, copy or remove, a tray drops new pieces, and a tapped street can be widened, resurfaced or turned into water. It needs `plates.js`, a `scene.json` from `tools/area.mjs` and the plates packed as `art.json` beside it. Nothing in the iPhone app uses the illustrated map yet.
