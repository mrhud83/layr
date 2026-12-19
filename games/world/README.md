# World study

A study for how the game map should look: the real ground, redrawn from open map data in each game's style. It is not in the app yet. It exists so the look can be judged, and changed, before it is built in.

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

## What this is not, yet

- **Not in the app.** The app still draws Apple's map. Putting this in means either showing this same 3D code inside the app, or rebuilding it natively. That choice is open.
- **Not final art.** Every house, tree and car here is built from simple shapes by code. Modelled pieces (a few house types, trees, props per world) would slot into the same places and lift the look a long way.
- **Not measured on a phone.** The pictures were drawn on a server with no graphics card. Frame rate and battery on an iPhone are unknown.
- **Only as good as the map data.** Houses and roads are well covered in towns. Single trees mostly are not recorded, so garden trees are plausible, not true.

Map data: © OpenStreetMap contributors and Overture Maps Foundation, under the Open Database Licence. The sample file is derived from it.
