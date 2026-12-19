# Deep Time, alternative vision: the few facts that change the place

An alternative to `DEEP_TIME_FEATURE_PLAN.md`, developed alongside it. That plan builds a deep city pack with many features. This one has a single job:

> Find the few true facts about the exact spot you are standing on that permanently change how you see it.

No dig, no slider, no people, no walking mode. You open it, it tells you one to three things, and the place looks different from then on. The researched proof that this works is in `DEEP_TIME_ALT_EXAMPLES.md`, which covers three real spots: the foot of King Street in Alexandria, a strip-mall parking lot in Springfield, and Times Square.

---

## 1. The bar: what "changes how you see it" means

A fact clears the bar when it leaves a **permanent overlay** on the place. Next time you stand there, you can't unsee it.

It has to pass five tests. Failing any one of them cuts it.

| Test | Question | Fails when |
|---|---|---|
| **Gap** | How far apart are what this place looks like and what it actually is or was? | The fact confirms what you would already guess ("this old building is old"). |
| **Here** | Is it about this ground, rather than something true everywhere? | It is generic ("the Earth is 4.5 billion years old"), or it is about a person who merely passed through. |
| **Unseeable** | After reading it, does the place itself look different? | It is interesting but leaves the place looking the same (a famous person once had dinner nearby). |
| **One breath** | Does it land in one or two sentences, with no setup? | It needs a paragraph of context before it means anything. |
| **True** | Is it confirmed by a real source, with every number and date checked? | Any part of it can't be traced. |

**Power** is then scored 1 to 5, and only 4 and 5 are shown:

- **5:** you would bring it up the next time anyone mentions this place. The ground, the building or the view becomes something else. *The ground at the foot of King Street was river; an 18th-century ship hull lies inside the fill a block south.*
- **4:** it changes how one thing in view reads. *The dip in Union Street at King is the edge of the old bluff.*
- **3 and below:** trivia, dates, "built in", "named after", "once visited". Never shown.

Fewer is better than weaker. **Zero is a valid answer** (section 4).

### Good and bad, side by side

| Bad (cut) | Why | Good (keep) | Why |
|---|---|---|---|
| "King Street has been Alexandria's main street since 1749." | No gap. You could guess it. | "Everything east of Lee Street at the foot of King was river in 1749. The land was made later, partly by sinking old ships." | The ground under you stops being ground. |
| "Times Square is named after The New York Times." | Everyone knows it; it changes nothing in view. | "The hum from the grate on the Broadway island between 45th and 46th is a sound artwork, running since 1977." | A sound you have heard a hundred times becomes something else. |
| "Springfield is a suburb of Washington." | Generic. | (Something true of this parking lot: what was here before the grading, the stream under it, the rock it sits on.) | The asphalt turns out to sit on top of a specific, different place. |
| "George Washington visited Alexandria often." | A person passing through. No change to the place. | "The 1749 town survey was made with a 17-year-old Washington helping, and the street grid you are on is that survey." | Only if traceable and precise; otherwise cut. |
| "The area has a rich and fascinating history." | Hype, empty. | — | Never. |

### Voice

The fact carries it. Plain, efficient sentences. No hype words, no "imagine", no rhetorical questions, no teasers. **Never tell the reader to do anything**: a visible clue is stated as a fact ("The dip at Union and King is the old riverbank"), never as an instruction ("look for the dip"). Sources never appear in the reading text; they sit behind a tap.

---

## 2. The kinds of fact that hit hardest, ranked

Ranked by how reliably each kind produces a permanent overlay. The best facts combine two or more.

1. **The ground is not ground.** The land itself is something else: filled river, buried marsh, a stream in a pipe under your feet, a levelled hill, a hilltop that is a dump. This is the strongest kind because it is under the person right now and it is often provable to the metre (fill lines, old shorelines, culverts).
2. **Buried things, right here.** Ships, wharves, foundations, cemeteries, privies full of objects, older street surfaces, a whole earlier building inside a newer one. Strongest when the find is documented at a specific lot.
3. **Survivors in plain sight.** Something visible today that is a leftover from a long time ago and nobody notices: a slope that is an old riverbank, a street that bends because a stream or property line was there, a kerb, a grate, a sound. These turn a single object in view into a doorway. They are the ones people point out to friends.
4. **Deep time under this exact spot.** What the rock or sediment here is and what it was: a seafloor, a river delta full of dinosaurs, the roots of a mountain range taller than the Alps, the edge of an ice sheet. Strongest when tied to the actual formation under the spot, not to the region in general.
5. **Scale shocks, local.** A number about this spot that resets your sense of it: how deep the fill is, how many people cross it daily, how much water runs under it, how far the shoreline moved, how old the timber is.
6. **Layers of the same spot.** Two or three very different things that happened on the same few square metres, centuries apart. Strong when they are genuinely on the same ground; weak when it is "nearby".
7. **Why this place exists at all.** The chain of cause that put the thing you see here: the mall exists because of where a highway interchange went; the street bends because of a 1790s property dispute. Strong in suburbs, where it is often the best material available.
8. **Human drama on this spot.** Powerful as story, but it changes how a place *looks* only when the event left a trace or happened on the exact spot. Kept in this mode only when it passes **Unseeable**; otherwise it belongs in the main plan's stories.
9. **The myth that is wrong.** Strong only when the myth is widely believed locally, so the correction actually changes something.

---

## 3. Precision: how a fact gets pinned to a spot

Every fact carries a **footprint** (a point, line or polygon) and a **precision tier**, shown with the fact:

- **This spot:** within about 50 m, or you are inside the documented footprint.
- **This block:** the same block or across the street.
- **This neighbourhood:** within about 1 km.
- **This region:** wider than that, such as the geology or an ice sheet. Still shown when it is true of the ground under you, and labelled honestly.

The tier comes from the footprint and your position, computed by a geometry check, never from the writer's wording. The most important single rule in this design is **no precision inflation**: a regional fact must never be dressed as "right here".

### Sources and what each one pins

| Source | What it gives | How it pins to a spot |
|---|---|---|
| City and state archaeology records (e.g. Alexandria Archaeology reports; Virginia's VCRIS site file; NYC Landmarks archaeology reports) | What was found in the ground, by excavation | Lot-level or better. Exact site locations are often restricted to protect sites; use the published report level only. |
| National Register and local landmark nominations | Dated buildings, districts, often history of the lot | Boundary polygons, addresses, sometimes coordinates |
| Historic maps: town plats, Sanborn fire insurance maps (Library of Congress, about 1867 to 1970), Coast Survey shoreline sheets (NOAA), historic USGS topo maps (topoView) | What stood on each lot, old shorelines, streams, roads | Georeferenced overlays give footprints; old shorelines and streams become lines you are on one side of |
| Historic aerial photos (USGS EarthExplorer; county archives; 1937 sets exist for many US counties) | What the ground looked like before the suburb | Pixel-level: farm field, woods, stream, building under today's parking lot |
| LiDAR elevation models | Old terrain still in the ground: bluffs, filled ravines, old road beds, berms | Metre-level; explains a visible dip or slope |
| Soil surveys (USDA Web Soil Survey) | "Urban land", "Udorthents", "made land" are mapped soil units, meaning fill or graded ground | Polygon; flags filled or cut ground to check further |
| Geologic maps (USGS, state surveys, Macrostrat) and boreholes | The formation under the spot, its age and origin; depth to bedrock | Polygon; boreholes give exact depths at a point |
| Fossil and specimen databases (Paleobiology Database, iDigBio, museum collections) | What has been found in that formation, and where | Locality points, often deliberately coarsened |
| Ecological reconstructions (e.g. the Welikia / Mannahatta project for New York) | Streams, marshes, forests and hills before the city | Block-level grids |
| Newspapers (Chronicling America and other archives), city directories, census | Events and people tied to an address | Address-level, which geocodes to a lot |
| Land records: deeds, plats, plantation and farm maps, tax maps | Who owned the ground, how it was divided, who was enslaved on it | Parcel boundaries |
| Stormwater and utility maps (city and county GIS) | Buried streams, culverts, outfalls | Line features under streets and lots |
| Heritage aggregators: Wikidata, OpenStreetMap historic tags, Historical Marker Database | Leads, coordinates, markers | Points, but treat as leads to verify, not as sources |

Geology, soils, stormwater, aerials and historic topo maps exist almost everywhere in the US. Archaeology reports, Sanborn maps and newspapers are dense in old towns and thin in new suburbs. That asymmetry drives section 4.

---

## 4. Hotspots, suburbs and parking lots

The same bar, with different problems.

**A historic hotspot (the foot of King Street, Times Square).** The problem is **abundance**. There are hundreds of candidate facts, and the obvious ones are already known. So:
- Rank hard. Show at most three; the rest stay one tap away and only if they also clear the bar.
- Apply a **novelty filter**: skip what the guidebook, the plaque and the first paragraph of Wikipedia already say, unless there is a sharper angle.
- Favour the ground and survivors in plain sight over famous events, because famous events rarely change how the place looks.
- Precision can be high: most facts should be "this spot" or "this block".

**An ordinary suburb (a Springfield strip mall).** The problem is **thinness**. Few archaeology reports, no Sanborn maps, no marker. What works:
- **The before.** A 1937 aerial and a 1950s topo map show what the parking lot replaced: fields, woods, a farm, a stream. That turns the asphalt into a cover over something specific.
- **The water.** Most suburban parking lots sit on graded ground over a piped or rerouted stream. County stormwater maps pin it.
- **The rock.** The formation under the lot and what it was. Northern Virginia sits on the Fall Line between Piedmont rock and Coastal Plain sediment; that boundary is real and often within a few kilometres.
- **The why.** Why this suburb, this road and this mall exist here. Usually a road, a railroad or an interchange decision, with dates.
- **The land before the suburb**: farms, plantations, the people who were enslaved there, Civil War activity on the roads and railroad. These are often "this neighbourhood".
- Honest labels: more facts will be "neighbourhood" or "region". That is fine as long as it is said.

**A parking lot with nothing.** Sometimes nothing about the spot itself clears the bar. Then:
- Say so plainly: "Nothing on this spot clears the bar."
- Offer the nearest thing that does, with its distance and direction as a statement ("The nearest: a Civil War railroad raid, 1.2 km northwest").
- Still offer the deep-time layer if it clears the bar for the ground under you; the rock is under every parking lot.
- Never pad with 3s to fill the screen.

---

## 5. The experience

Functionality only.

1. **Open.** The app knows where you are. Within a second or two (pre-researched) or about ten seconds (live), the **first fact** appears.
2. **The first fact** is the strongest one at "this spot" or "this block" if any clears the bar. It is one or two sentences, with the precision tier and distance.
3. **Up to two more** follow underneath, so three in total. Five is the hard ceiling for the densest places. Order after the first: zoom outward, spot → block → neighbourhood → region, so the list reads as widening rings. A deep-time fact, if there is one, usually comes last.
4. **That is the whole screen.** No feed, no categories, no timeline. A short visit takes under a minute.
5. **Go deeper** works on one fact, not on the list. Tapping a fact opens, in order:
   - **How we know:** the single best piece of evidence, such as the map with the old shoreline drawn over today's streets, the excavation photo, the newspaper line, the core sample. This is where the wow gets proved.
   - **A little more:** one short paragraph with the specifics (names, numbers, dates).
   - **Sources:** the links.
   - Optionally, **listen** to the fact and paragraph.
6. **More** appears only if there are further facts that clear the bar. Otherwise it doesn't exist.
7. **Moving.** As you move, the list only changes when a different fact becomes the strongest for where you now are. A quiet notification is possible later ("New here: …"), never a stream.
8. **Memory.** Facts already seen are not repeated at the top on the next visit; they move to a "seen here" line.
9. **Zero.** As in section 4: say nothing clears the bar here, give the nearest one that does, and offer the ground.

---

## 6. How the content is made

### Two ways, used together

| | Pre-researched (tiles) | Live (anywhere) |
|---|---|---|
| Where | Places someone has built: Old Town, the first test spots, then cities | Everywhere else |
| Speed | Instant, offline | About 10 to 30 seconds to the first fact |
| Quality | Checked, reviewed | Checked by machine, not reviewed |
| Cost | Paid once per tile | Paid per visit, cached after |

The recommended path is **pre-researched first, live second**. The bar is strict enough that a live answer will often be "nothing clears the bar", which is honest but a weak first impression. Start with places where we know the facts are strong, and add live as the fallback.

### The pipeline (the same for both)

1. **Locate.** Coordinates → address, block, neighbourhood; the geologic unit; whether the spot is in mapped fill, inside an old shoreline, over a mapped stream.
2. **Gather** from the sources in section 3, nearest first, ring by ring.
3. **Hunt.** The strongest model with web search proposes candidates against the bar in section 1, with a footprint for each.
4. **Extract claims.** Each candidate is broken into single claims (each number, date, name and place is its own claim).
5. **Verify.** Each claim must have a source passage that states it. Numbers and dates must appear in the source exactly. A second, independent pass checks entailment ("does this passage really say this?"). Any claim that fails is dropped, and the fact is rewritten without it or cut.
6. **Pin.** The precision tier is computed from the footprint. A fact whose only location evidence is "in Alexandria" is "this region", whatever the writer wanted.
7. **Score** against the five tests; keep 4s and 5s.
8. **Write** in the voice, 1 to 2 sentences, plus the "a little more" paragraph from the verified claims only.
9. **Review** (pre-researched only): Mike, and for packs people will trust, a local historian.

### Risks and what handles them

| Risk | What it looks like | Guard |
|---|---|---|
| Hallucination | An invented ship, a wrong year, a made-up quote | Claim-level verification with a source passage for each claim; numbers must match exactly; no source, no claim |
| Precision inflation | A regional fact written as "right here"; a find from three blocks away told as under you | Tier computed from footprint geometry, not from text; the writer is never allowed to state a location the footprint doesn't support |
| Myth repetition | Popular claims that sources repeat from each other (e.g. Broadway as an unchanged Native trail) | Require one primary or scholarly source for any claim that circulates widely; flag known myths per region |
| Thin places | Nothing clears the bar | Zero state; the ground layer; nearest fact with distance |
| Stale facts | A building demolished, an artwork removed, a sign gone | A "last confirmed" date on every visible-clue fact; re-check those first |
| Sensitive sites | Exact archaeological site locations; burial grounds; Native sacred sites | Use the published level of precision only; never reveal restricted site locations; for Native history, use the nation's own name and never write about them only in the past tense |
| Voice drift | Hype creeps in ("incredibly…"), instructions creep in ("look down") | Automatic style check against a banned-word and imperative list before anything is shown |

---

## 7. How it fits with the Old Town plan

They are not rivals. This mode is the **filter**; the Old Town pack is the **depth**.

- **It is the front door of the pack.** In Old Town, opening the app shows this screen first: the top one to three facts for your block, drawn from the pack's finds and layers. "Go deeper" leads into the pack's features (the dig, the time slider, the full story) instead of a plain paragraph.
- **It is "anywhere" mode.** The main plan's "anywhere" mode is a thinner Old Town. This mode is a better answer for anywhere: it doesn't try to fill every feature with thin material, it only shows what clears the bar, and it is honest when nothing does.
- **It is the quality test for the pack.** Running this bar on Old Town first gives the pack's top 30 to 50 finds, with precision tiers and verified sources. That list is the backbone of the anchors.
- **It shares the pipeline.** Claim-level verification, footprints and precision tiers belong in the pack pipeline anyway. Build them once, here, where the product is small enough to test them properly.
- **It can ship first.** One screen, no media pipeline, no VPS, no audio required. It validates the single thing everything else depends on: that we can reliably find true facts that make people see a place differently.

---

## 8. What to build first

1. **A hand-made set**: the three spots in `DEEP_TIME_ALT_EXAMPLES.md`, plus 10 to 20 more Old Town blocks, written and checked by hand. This becomes the gold set.
2. **The one-screen prototype** reading that set: open, see up to three facts with precision and distance, tap for how we know and sources. Test it on the street with real people: do they bring a fact up later?
3. **The verification and pinning steps** (claim extraction, source-passage check, footprint-based tier), measured against the gold set.
4. **Live mode** behind those checks, with the zero state, tried on ordinary suburbs where the bar is hardest.

A sketch of prompt changes for the existing prototype's research step is in `history/src/prompts.js` on this branch (`WILD_HUNT_RULES`).
