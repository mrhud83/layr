# The game world

The real ground around a game, redrawn from open map data in the game's style and drawn in 3D. It began as a study of the look and is now what the iPhone app shows while a game is played (map look "Game world").

There are two ways in:

- **In the app.** `src/app.js` runs inside the app's play screen. It fetches the map data for the place straight from the phone (`src/tiles.js`, one to four small squares from OpenFreeMap), turns it into a scene (`src/prep.js`), builds the world (`src/world.js`), and then draws the game the app describes to it: the player, the camera, the field's edge, bases, flags and everything else on the ground. `npm run build` packs it into `../ios/LayrGames/World/`, which the app carries. That folder is committed, and the build checks fail if it is out of date.
- **The study tools.** `tools/fetch.py` and `tools/prep.py` do the same job from a different open source (Overture Maps) and can place trees from an aerial picture. They are how the look was first judged.

What it does, with no hand work per place and no AI:

1. `tools/fetch.py` reads open map data for a square round any point: house outlines, roads and paths, water, woods, pitches, and a coarse satellite-derived layer saying where the ground is tree-covered.
2. `tools/prep.py` tidies it: touching houses become rows, each house keeps its own stretch of roof, roads become ribbons, trees are planted in the woods and scattered through leafy gardens.
3. That scene is drawn in one of two looks:

- **The Realm** (`src/town.js` and `src/town-*.js`, with the picture finish in `src/look.js`): an old walled town on a plateau, seen from the air. Every real house outline becomes one of a kit of building types chosen by rule (timber cottages, jettied townhouses, long halls, a stone manor, a tavern with its sign, a smithy with a glowing forge, a water mill on the stream, barns, sheds), with L and T plans, cross wings, lean-tos, sagging ridges, tile relief, moss, soot, quoins, plinths down to the ground on slopes and lit windows at night; neighbours never repeat. One compact block becomes the church, with buttresses, lancets, a belfry and a slate spire. Landmarks are placed by rule: a windmill on high ground, a market hall, watch towers, wells at junctions, lantern posts, and a few fantasy touches (a wizard's tower, a stone circle). Yards are filled in by rule with sheds, barns, fenced vegetable plots and cottages, never on roads, water or woods. A crenellated curtain wall with towers and gatehouses runs round the play area (the scene's `boundary` polygon, or a rounded square inside it); beyond it the ground falls away in cliffs to forested wild land, mist and a river far below. The ground follows the real heights when the scene has a height grid (`tools/terrain.py`), lanes are wide churned mud with ruts, hoof prints, straw and puddles that shine with the sky; textures are sampled so they never show a repeat. Trees (`src/town-trees.js`) are six families built from a trunk, limbs and leaf-cluster cards, with far trees drawn as hemi-octahedral impostors baked once at load. Time of day and weather (`src/town-sky.js`): dawn, day, golden hour, dusk, night; clear, overcast, mist, rain, storm. Smoke, birds, motes and lantern glow (`src/town-life.js`). Capture-the-flag pieces at true size (`src/ctf.js`): flags, weapons, shields, tents, chests, collections that read from the air (weapon racks, bow stands, an armoury crate, a training yard, a campfire...) and timber jails, whose zones the page reports. Everything can be chosen, moved, turned, resized, duplicated or deleted; lanes can be widened, narrowed, flooded or removed; the changes are kept in the browser over the generated town.
- **The Wasteland** (`src/world.js`): the same houses stained and boarded, a third with the roof gone, cracked asphalt, wrecked cars, dead trees, ash and glowing water.

## Try it

```bash
cd games/world && npm install
```

```bash
node tools/shots.mjs data/central-park.json shots
```

That writes pictures of the Wasteland into `shots/` (it needs Playwright). For the Realm:

```bash
node tools/town-shots.mjs <scene.json> <folder> portrait,landscape,top,phone
node tools/town-page.mjs <scene.json> <folder> [--home]  # a self-contained page: no outside files, works under a strict content policy (--home: opens on the scene's origin, marked "Home")
node tools/page-check.mjs <folder>                  # serves that page with outside requests blocked and reports errors and draw counts
node tools/town-edit-test.mjs <scene.json> <folder>  # choose, move, turn, resize, add, delete, undo, redo, copy/paste a world, reload, pick up: mouse and finger
NODE_USE_ENV_PROXY=1 node tools/place-test.mjs <folder> ["Place" ...]  # needs the network: types places into "Go to a place" and checks each world builds
python3 tools/terrain.py <scene.json> <lng> <lat>   # add a height grid (and, unless --no-aerial, trees where an aerial picture shows canopy)
```

The page's handle for a game (`window.__town`): `setTime(name)`, `setWeather(name)`, `setBoundary(polygon)` (the town is grown again inside it), `boundary()`, `jails()` (each jail's team, centre, radius and square in metres), `pieces()`, `edits()`, `undo()`, `redo()`, `exportWorld()` / `importWorld(text)` (a world is the place plus its changes, as a short string), `homeMarker(on)`. `window.goTo({ lat, lng, name })` and `window.goToAddress(text)` build the town somewhere else; so do `LayrWorld.goTo` / `LayrWorld.goToAddress` in the app.

Go to a place: the search button takes a town name, an address or `lat, lng` (or your location). The name is looked up with OpenStreetMap's Nominatim (one request per search), the map comes from OpenFreeMap tiles and the heights from Terrarium tiles, all fetched by the page itself; `?place=lat,lng&name=` opens a place directly, and each place keeps its own changes. A packed page with no network says that searching needs the online version. `?time=`, `?weather=`, `?relief=` (height exaggeration, default 1), `?imp=0` (no impostors) and `?fresh` (ignore saved changes) set the same from the address.

`src/town.html` is the same page against the source files (serve `games/world/` and add `?data=` with a scene file). Drag to move, right-drag or twist to turn and tilt, pinch or wheel to zoom; the buttons set the time and weather, open the tray of things to add, switch editing on, look straight down and go back. Press a game piece to lift it up and look at it, drag to carry it, let go to put it down. Phones get fewer trees, props and shadow detail automatically (`?tier=phone` forces it). `data/central-park.json` is a sample place. To make another:

```bash
pip install pyarrow shapely
```

```bash
python3 tools/fetch.py /tmp/place -73.9665 40.7812 && python3 tools/prep.py /tmp/place -73.9665 40.7812 data/place.json
```

`prep.py` also takes an aerial picture of the same square as a last argument. With one, trees are planted where the picture is dark green (a plain colour rule), so they stand where they really do. Put the picture beside the scene file as `sat.jpg` and `SHOTS=satellite:play,apocalypse:play node tools/shots.mjs ...` draws the real place and the restyled one from the same camera.

Files under `data/` other than the sample are not kept in git, so a study of your own street stays on your machine.

To see the world exactly as the app carries it, driven by a made-up game, at the size of a phone:

```bash
npm run build && NODE_USE_ENV_PROXY=1 node tools/app-shots.mjs -73.9665 40.7812 shots
```

`npm test` checks the step from map data to scene against one real square of Manhattan.

## What this is not, yet

- **Not final art.** The surfaces are real photographs and paintings from public-domain sources (`art/CREDITS.md`). The shapes are not: every house, tree and prop is built from simple shapes by code, so close up it reads as a well-lit model village rather than the painted aerial it is aimed at. Houses are as large and as spread out as the real ones, so a suburb stays roomier than a medieval town.
- **Not measured on a phone.** It has been drawn on a server with no graphics card (software drawing, so its frame times say nothing about a phone) and in the iPhone simulator. A Realm view draws about 40 to 60 batches of 1 to 2 million triangles on a computer and about 36 batches of 0.6 million on the phone level. Frame rate, heat and battery on a real iPhone are unknown. The app picks a level of detail from the phone's memory and steps down by itself if it cannot keep up.
- **Needs a signal when the game starts.** The map data is fetched then. With no signal, or on a phone that cannot draw it, the app stays on Apple's map.
- **Only as good as the map data.** Houses and roads are well covered in towns. Single trees mostly are not recorded, so garden trees are plausible, not true. The app does not use the aerial-picture trick: that needs a picture source whose terms allow it everywhere.
- **No world for Neon yet.** The Realm and the Wasteland have one; Neon games show Apple's map.
- **The place a game is played is told to the map server.** Fetching the squares tells OpenFreeMap roughly where (to within a couple of kilometres), as fetching Apple's map tells Apple. The privacy policy must say so.

Map data: © OpenStreetMap contributors, under the Open Database Licence, served as OpenMapTiles squares by OpenFreeMap (the app), and Overture Maps Foundation (the study tools). The sample file and the test square are derived from it. The app shows the credit on the play screen whenever the world is up.

## The illustrated map

`src/plates.js` assembles the same scene from straight above out of the Woodland Pen plates in `games/art/woodland` (illustrated pieces at 32 pixels to a metre, with their own `manifest.json` and notes). It draws no art itself: it lays ground tiles, runs road and bank strips along the real lines, fits a house plate to each real building or cuts roof material to its shape, wears the ground to earth round the houses, bridges streams where roads cross them, plants the trees and adds one soft shared shadow. Placement is by hash, so the same scene gives the same map everywhere and it can be painted a square at a time. `10_daylight` holds a paler study that was tried and set aside.

```bash
node tools/plates-shots.mjs <scene.json> <out.jpg> [width] [height] [pixels per metre] [centre x] [centre y] [game]
```

`builder/` is a browser page that tries out the controls: one finger moves the map, two zoom, a tap picks up a house, tree or prop to move, turn, resize, copy or remove, a tray drops new pieces, and a tapped street can be widened, resurfaced or turned into water. It needs `plates.js`, a `scene.json` from `tools/area.mjs` and the plates packed as `art.json` beside it. Nothing in the iPhone app uses the illustrated map yet.
