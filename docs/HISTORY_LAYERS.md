# Layr History: the layers, from your street to the dinosaurs and beyond

> **Status (2026-12-18):** v1 is now a storytelling app; see `HISTORY_V1_SPEC.md`. This doc describes an extra for after v1.

What sits in the column under your feet, which stories each layer can unearth, and how Layr picks the layers with the best stories for the exact spot you're on. Companion to `HISTORY_V1_SPEC.md` and `HISTORY_STORY_ENGINE.md`.

**The aim:** go as far back as possible, through the dinosaurs to the oldest rock on Earth, and make every layer about *this spot*, not a generic textbook.

---

## 1. The full column

Eleven layers, newest at the top. The human layers differ by region (an English village has a medieval layer; a Midwest town has First Peoples and a frontier layer instead), so their names and dates adapt to where you are. The deep layers are the same everywhere.

| # | Layer | Roughly | What you can unearth at your spot | Main free sources |
|---|---|---|---|---|
| 0 | **Living memory** | 1950 – now | What was here before this building; the street's namesake; things demolished; old photos | OpenStreetMap, Wikidata, Wikimedia Commons |
| 1 | **The industrial age** | 1800 – 1950 | Railways, mills, factories, booms, wars, migration; old maps of your block | Wikipedia, Wikidata heritage lists, USGS historical topo maps |
| 2 | **Settlers and empires** | 1500 – 1800 | First farms, land grants and treaties, colonial wars; in Europe: enclosure, plague, estates | Wikipedia, Wikidata, Native Land Digital |
| 3 | **Medieval** (where it applies) | 500 – 1500 | The village in the Domesday Book, the parish, the castle, the market charter | Open Domesday (England), Wikipedia |
| 4 | **The ancient world** | 3000 BCE – 500 CE | Roman roads and forts, Iron Age hill forts, ancient towns | Pleiades (ancient places), Itiner-e (Roman roads), Wikipedia |
| 5 | **First peoples** | ~15,000 years ago – contact | Who lived here, how and for how long; archaeological sites; the first farmers | Native Land Digital, Wikidata and OSM archaeological sites, Wikipedia |
| 6 | **The Ice Age** | 2.6 million – 11,700 years ago | The ice sheet over you (or the frozen plain in front of it); mammoths, mastodons, giant beavers found nearby; landforms the ice left that you can still see | Neotoma (Ice Age fossils and pollen), Paleobiology Database, ice-sheet reconstructions, sea-level data |
| 7 | **The age of mammals** | 66 – 2.6 million years ago | What crawled out of the asteroid's aftermath here; early horses, giant birds, grasslands | Paleobiology Database, Macrostrat, GPlates |
| 8 | **The age of dinosaurs** | 252 – 66 million years ago | Where your spot was, what it was like (sea, swamp, desert, floodplain), which dinosaurs or sea reptiles lived around it, and **the day the asteroid hit** | Macrostrat, Paleobiology Database, GPlates |
| 9 | **Before the dinosaurs** | 541 – 252 million years ago | Trilobite seas, the first forests, coal swamps, Pangaea forming, the Great Dying | Macrostrat, Paleobiology Database, GPlates |
| 10 | **Deep origins** | 4.5 billion – 541 million years ago | The oldest rock under you, the first life, Snowball Earth, the planet forming | Macrostrat (basement age), Wikipedia |

The age-of-dinosaurs layer is split into **Triassic, Jurassic and Cretaceous** when your spot has material in more than one.

---

## 2. Spotlight layers: which eras get the best stories here

Not every place has a great story in every layer. A flat list of eleven would bury the best ones, so each spot gets **4 to 6 spotlight layers**.

**How a layer is scored for a spot:**
- **Precision:** how close its best detail is (right here beats in this town).
- **Surprise:** how different it was from now ("tropical sea where the car park is"), and how little known it is.
- **Visible today:** can you see its trace now? (a glacial hill, the creek valley, the stone in the church wall)
- **Richness:** how many sourced facts it has, and whether there are people and events, not only dates.

**Rules:**
- The **age of dinosaurs is always a spotlight**. It's the universal hook, and every spot has a dinosaur-age story (section 3).
- At least **one human layer** and **one deep layer** are always spotlights.
- **The deepest layer always closes** an Explore here and the end of a walk.

**On screen:** spotlight layers are thicker in the column and carry a thin **gold seam**. Haptic clicks are stronger there. Explore here builds its chapters from the spotlight layers. Quiet layers are thin bands you can still open.

---

## 3. The dinosaur layer in detail

Dinosaur stories need careful honesty, because dinosaur fossils are only found in a few places. Layr builds the story from four questions, using whichever answers exist for the spot.

1. **Where was this spot?** GPlates moves your exact point back to 150 or 70 million years ago. *"Your spot was 1,200 km further south, at about the latitude of today's Florida."* This works everywhere.
2. **What was it like?** If Macrostrat has rock from that age under you, it says how the rock formed: sea, river, dunes, swamp. *"The limestone under you formed on the floor of a warm, shallow sea."* If there's none, Layr says so (see "Missing pages" below) and uses the paleogeography instead.
3. **Who lived here?** The Paleobiology Database is queried for fossils of that age, nearest first. **Distance is always stated:** *"The nearest dinosaur ever found is a *Hadrosaurus*, dug up 38 km from here."* If the spot was under the sea, the story is about the sea's animals instead: mosasaurs, plesiosaurs, ammonites. That's honest, and the contrast is the find: *"This spot was under the sea for the whole Cretaceous. The nearest marine reptile found in rock of that age is a mosasaur, 11 km north."*
4. **The asteroid day.** GPlates gives where your spot and the Chicxulub impact site were 66 million years ago, and so the distance between them. *"On the last day of the dinosaurs, this spot was 3,400 km from the impact. Within minutes, the sky here lit up…"* (the effects by distance come from sourced impact research).

### Example dinosaur chapter
> *"Eighty million years ago, this spot is on the edge of a shallow inland sea that splits North America in two. The mud settling here becomes the grey shale three hundred metres under the street. Mosasaurs up to twelve metres long hunt in this water. The nearest dinosaur fossil ever found is 51 km from here, a duck-billed hadrosaur that probably washed out to sea and sank…"*

(Illustration only. Real chapters use only facts fetched for the spot.)

---

## 4. Missing pages: when the rock record has a gap

Often the rock from an era **isn't there** at your spot. It was worn away by rivers, ice or time, so the column jumps from, say, 300 million years ago straight to the Ice Age. Geologists call this an unconformity. Layr makes it a story instead of hiding it:

> *"There's a gap under your feet: 290 million years of missing pages, scraped off by ice and rain. But we can still work out what happened here, from the rocks that survived 60 km away…"*

On screen, the gap is a jagged, hatched band in the column. Tap it for the story of what erased it. It's honest, and it teaches the single most surprising thing about geology.

---

## 5. Threads across the layers: how deep time shaped human time

The best stories connect a deep layer to a human one, and these links are often the strongest "aha" in the app. Layr looks for them on purpose:

- **Coal swamp → coal mine.** The 300-million-year-old swamp became the coal that built the industrial town.
- **Glacier → farmland and town.** The ice left the flat, rich soil the settlers came for, and the hill the church stands on.
- **Ancient sea → building stone.** The limestone in the courthouse walls is made of that sea's shells.
- **River and fall line → the mill.** The rock step that made a waterfall decided where the mill, and then the town, would be.

When a thread is found, it becomes the walk's or exploration's main thread (see the story engine doc), so the tour moves through time *and* explains why the place is the way it is.

---

## 6. Seeing deep time

| Layer | What the screen shows |
|---|---|
| Human layers | Historic maps and dated photos of the spot |
| Ice Age | The ice sheet sliding over your dot; old coastlines with sea level 120 m lower |
| Mammals, dinosaurs, before | A globe with continents drawn from GPlates' reconstructed coastlines, your dot riding on them, and the environment painted around it |
| Deep origins | Earth pulling back to a young, strange planet |

**Environment illustrations:** for v1, openly licensed paleoart from Wikimedia Commons, matched by environment and age. Later, a small set of **Blender dioramas**, one per environment type (shallow sea, coral reef, coal swamp, river floodplain, desert dunes, ice sheet, tundra). About 10 scenes cover nearly every spot on Earth, and they'd be the natural bridge to a later AR "look around you in the Cretaceous".

---

## 7. What's in v1

| In v1 | Later |
|---|---|
| All 11 layers in the column, with region-adapted human layers | Open Domesday, Pleiades and Roman roads (regional, add after the US/core spike) |
| Spotlight scoring with gold seams | Blender environment dioramas and AR |
| Dinosaur layer: paleo-position, environment, nearest finds with distance, the asteroid day | Building-stone origins (which quarry, which sea) |
| Ice Age layer with Neotoma and PBDB megafauna | Sub-layer detail for every geological period |
| Missing pages | |
| Deep-to-human threads when the sources support them | |
| Paleo-globe from GPlates coastlines, Commons paleoart | |

**Week 0 additions:** check Neotoma and the GPlates coastline endpoint, and run the dinosaur four questions for the 5 test places.
