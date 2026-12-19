# Deep Time, alternative vision: an engine for wild information about where you are

An alternative to `DEEP_TIME_FEATURE_PLAN.md`, developed alongside it.

Mike's brief: *"literally just showing you the wildest coolest most mindblowing things about where you are"*, as precise to the spot as possible, *"stuff you'd never know but now that you do it changes your look on the world around you."* And: *"it shouldn't be a resource, just a crazy engine for wild information."*

So this is not a guide, an archive or a pre-built pack. It is an **engine**. Give it any point on Earth and it hunts, live, for the few true facts about that exact place that permanently change how you see it. Its output is one to three facts. There is nothing to browse.

- The engine is sections 2 to 7.
- What the person sees is section 8, and it is deliberately small.
- Proof is in `DEEP_TIME_ALT_EXAMPLES.md`: the output the engine should produce at the foot of King Street in Alexandria, a strip-mall parking lot in Springfield, and Times Square.
- The prototype in `history/` now runs this engine (section 10).

---

## 1. The bar: what "changes how you see it" means

A fact clears the bar when it leaves a **permanent overlay** on the place. Next time you stand there, you can't unsee it.

It must pass all five tests:

| Test | Question | Fails when |
|---|---|---|
| **Gap** | How far apart are what this place looks like and what it actually is or was? | It confirms what you would guess ("this old building is old"). |
| **Here** | Is it about this ground, rather than true everywhere? | It is generic, or about a famous person who merely passed through. |
| **Unseeable** | After reading it, does the place itself look different? | It is interesting, but the place looks the same (someone famous once ate nearby). |
| **One breath** | Does it land in one or two sentences, with no setup? | It needs a paragraph of context first. |
| **True** | Is every name, number and date stated in a source? | Any part can't be traced. |

Then it is scored for **power**, and only 4 and 5 are ever shown:

- **5:** you will bring it up the next time anyone mentions this place. The ground, a building or the view becomes something else. *"In 1749 the riverbank ran along what is now Lee Street, two blocks west. Everything east of it, including the foot of King Street, is made ground."*
- **4:** it changes how one thing in view reads. *"The hum from the grate on the island between 45th and 46th Streets is a sound artwork, installed in 1977."*
- **3 and below:** trivia, dates, "built in", "named after", "once visited". These are never shown.

Fewer is better than weaker, and **zero is a valid answer**.

### Good and bad

| Cut | Why | Keep | Why |
|---|---|---|---|
| "King Street has been Alexandria's main street since 1749." | No gap. | "Four 18th-century merchant ships have been found buried in the fill along this waterfront." | The ground stops being ground. |
| "Times Square is named after The New York Times." | Everyone knows it. Nothing in view changes. | "Zoning here requires the buildings to carry large illuminated signs, with a minimum brightness." | The glare becomes a law. |
| "Springfield is a suburb of Washington." | Generic. | "Since the 1970s, commuters have lined up in this lot to ride free into the Pentagon with drivers they don't know." | A parking lot becomes a transit system nobody planned. |
| "Broadway follows an ancient Lenape trail." | At 45th Street this is a myth. The trail matched Broadway only to about 23rd. | "Times Square is the bowtie left where the old Bloomingdale Road cuts across Seventh Avenue." | The square becomes a leftover. |
| "The area has a rich history." | Empty. | — | Never. |

### Voice

The fact carries it. Plain, efficient sentences. No hype words, no "imagine", no rhetorical questions, no teasers. **Never tell the reader to do anything.** A visible clue is stated as a fact ("The dip at Union and King is the old riverbank"), never as an instruction ("look for the dip"). Sources never appear in the reading text; they sit behind a tap.

---

## 2. What the engine looks for, ranked

Ranked by how reliably each kind produces a permanent overlay. The best facts combine two.

1. **The ground is not ground:** filled river or marsh, a stream piped under the street, a levelled hill, made land. This is under the person right now, and is often provable to the metre.
2. **Buried things documented at this lot:** ships, wharves, foundations, cemeteries, an earlier building inside a newer one.
3. **Survivors in plain sight:** something visible or audible that is a leftover from long ago: a slope that is a riverbank, a street that bends because of a stream, a sound from a grate.
4. **Deep time under this exact spot:** the actual formation underneath, what it was, how thick it is here.
5. **How the place is used, when that use is strange:** the Springfield lesson. The strongest fact for a parking lot was the slug line that runs from it.
6. **A local scale shock:** how deep the fill is, how much earth was moved, how many people cross here.
7. **Why this place exists at all:** the road, railroad or interchange that put it here. Often the best material in suburbs.
8. **Different things on the same few square metres, centuries apart.**
9. **Human drama**, only if it happened on this exact spot and changes how the spot looks.
10. **The myth that is wrong**, only where locals actually believe it.

---

## 3. How the engine digs

The engine is a pipeline. A coordinate goes in, and at most five verified, pinned, scored facts come out.

```
 point
   │
 1. LOCATE   address, block, neighbourhood; geologic unit; is it fill, inside an old shoreline, over a mapped stream?
   │
 2. HUNT     search ring by ring from the spot outward, score against the bar, keep ≤ 5 candidates,
   │         each broken into claims with a URL and the exact quote that states it
   │
 3. VERIFY   an independent pass opens each source and checks each claim: ok / fix / fail
   │
 4. GATE     plain code: drop failed claims, hype and instructions, power < 4;
   │         set the precision tier from geometry
   │
 5. ORDER    strongest close fact first, the next two by power, laid out outward
   │
 output: 0 to 5 facts (3 shown), or "nothing clears the bar" plus the nearest that does
```

### Search order (the hunt)

Search starts at the spot and widens only when nothing closer clears the bar. Once it has three strong facts it stops widening.

| Ring | What it searches for | Example queries |
|---|---|---|
| 1. The spot | The lot, the address, the building, the excavation | `"<address>" archaeology`, `"<site name>" excavation report`, `<building> landmark designation report` |
| 2. The ground | Fill, old shoreline, buried streams, what was here before | `<town> original shoreline`, `<town> buried stream`, `<street> made land`, `<county> 1937 aerial` |
| 3. The rock | The unit underneath, its age and origin, its thickness here, fossils in it nearby | `<county> geologic map <formation>`, `<town> geologic atlas`, `<formation> fossils <county>` |
| 4. Use and why | How the place is used, and why it exists | `<place> commuters`, `<road> history`, `<interchange> construction` |
| 5. Block and neighbourhood | Events tied to addresses, land records | `"<street>" <year> newspaper`, `<plantation> land grant partition` |

**Sources that pin facts to a spot,** with what each gives:

| Source | What it gives | How precisely it pins |
|---|---|---|
| City and state archaeology reports | What was dug up, and where | Lot level. Published level only: exact site locations are often restricted. |
| Landmark and National Register nominations | Lot and building history | Address or boundary polygon |
| Historic maps: town plats, Sanborn fire insurance maps, Coast Survey shoreline sheets, historic topographic maps | Old shorelines, streams, buildings by lot | Line or polygon once georeferenced |
| Historic aerial photos | What the suburb replaced | Pixel level |
| Soil surveys ("urban land", "Udorthents", "made land") | Fill and graded ground | Polygon |
| Geologic maps, city geologic atlases, boreholes | The formation, its age, its thickness here | Polygon; a borehole gives a point |
| Ecological reconstructions (e.g. Mannahatta) | Streams, marshes and forests before the city | Block level |
| Transit, zoning and county GIS layers | Current use, legal rules, mapped clay and streams | Lot or frontage level |
| Newspapers, directories, the Official Records, markers | Events tied to a place name or address | Address to neighbourhood |
| Land records, grants and partitions | Who owned the ground; who was enslaved on it | Parcel to plantation level |

**Leads, not sources:** Wikipedia, marker databases, listicles and blogs. The hunt follows them to a better source, or the claim stays out. In the three test spots this rule cut, among others, the Times Square bedrock depth, the "Garfield" post office name and the 65 ft Times Tower basement.

**Novelty filter.** In famous places, skip what the plaque, the guidebook and the first paragraph of Wikipedia already say unless there is a sharper angle. Times Square's ball drop and newspaper name never make the screen.

---

## 4. How it scores, and how it rejects the ordinary

Scoring happens twice, by different means.

1. **The model scores** each candidate against the five tests and the power scale while it hunts, and must return only 4s and 5s. The prompt tells it that most facts about any place fail, and that zero is fine.
2. **The verify pass re-judges** each fact after checking it. A fact whose core claims survive but which turns out generic or guessable is dropped.
3. **Code enforces the rest**, without judgement:
   - power below 4 is dropped;
   - a banned-word and imperative list removes hype ("incredible", "fascinating", "mind-blowing"…), instructions ("look down", "walk to", "listen for"…), question marks and exclamation marks;
   - a fact without at least one surviving sourced claim is dropped;
   - at most five are kept, and three are shown.

The test spots show what rejection looks like in practice. At each one, about as much was cut as was kept (`DEEP_TIME_ALT_EXAMPLES.md`, the "Cut" lists). The cuts were things that were true but ordinary, close to the spot but not changing it, or popular but unverifiable.

---

## 5. How it pins each fact to the spot

Every fact carries a **footprint**: the centre (latitude, longitude) and `radius_m`, the size of the area the fact is true of. That is 0 for a point, a few metres for a ship, and tens of kilometres for a rock formation.

The **precision tier** shown with the fact is computed in code from the footprint and the person's position, never from the model's wording:

```
scale = max(distance from the person to the footprint's edge, footprint radius)
spot ≤ 50 m · block ≤ 150 m · neighbourhood ≤ 1 km · region beyond
shown tier = the less precise of (model's tier, verify pass's tier, geometry's tier)
```

So a ship found 220 m away is labelled "this neighbourhood", even if the model wrote "right here". A rock formation 40 km wide is "this region", unless the source gives a measurement for this exact place (a borehole, or a thickness mapped for this waterfront); then the footprint is that measurement, not the whole formation.

**No precision inflation** is the rule that matters most after truth. The label is how the engine stays honest in thin places.

---

## 6. How it verifies, so it never makes things up

The model that found a fact is not trusted to confirm it.

1. **Claims, not facts.** The hunt must break each fact into single claims (one number, date, name or place each). Each claim comes with a URL and the exact sentence from that source that states it. A fact must have at least two.
2. **An independent check.** A second call, with its own web search, opens each source and marks each claim ok, fix (the source says something slightly different, with the correction) or fail. For a claim that matters it tries one other reliable source before failing it. It then keeps or drops each fact, and may correct the fact's wording only to match a fix, never to add anything.
3. **Code applies the verdicts.** Failed claims are removed. A fact the verify pass did not explicitly keep is not shown. The tier can only get less precise.
4. **No writing step after verification.** What was checked is what is shown, word for word. The old prototype wrote a separate 200 to 800 word story after research, which was a second chance to invent things. The engine drops it.
5. **Known myths.** Claims that circulate widely, such as Broadway as a Native trail or a "mile-thick" ice sheet over New York, need a primary or scholarly source. Over time, a per-region list of known myths gets checked first.
6. **Stale clues.** A fact about something visible or audible (a sign, an artwork, a building) carries a last-confirmed date and is re-checked first.

The research for the three test spots showed why step 2 must actually read the page. Search passages alone caught real errors:
- the Robinson Landing ships were never tree-ring dated;
- the Times Square sound artwork was silent from 1992 to 2002;
- the Broadway-as-trail claim does not hold at 45th Street.

They were not enough to sign off, though. The verify pass needs real page access.

**Sensitive material.** The engine uses only the published level of precision for archaeological sites and burial grounds, and never reveals restricted locations. For Native history it uses the nation's own name and never writes about them only in the past tense.

---

## 7. Fast and cheap enough to run live

A full run is two model calls with web search: the hunt (up to 8 searches) and the verify pass (up to 8). It takes roughly 30 to 90 seconds and costs a few tens of cents at today's prices. Making that work live:

- **Cache by tile.** Results are keyed to a cell of about 100 m and stored on the phone (the prototype already does this). A cell is paid for once, then opens instantly. A shared server cache across users is the next step: popular places become free after the first visit.
- **Verify only what might be shown.** At most five candidates go to verification, not everything the hunt read.
- **Stop early.** The hunt stops widening once it has three strong facts.
- **Show work, not a spinner.** Progress lines ("Reading the ground…", "Checking every claim…") run during the wait. Nothing is shown before it is verified, because a fast wrong fact defeats the whole thing.
- **Cheap layers first, later.** Geology, soils, old shorelines and mapped streams are free public data that never change. Computing them once per tile and passing them into the hunt would cut searches and sharpen precision.
- **A smaller model for the gate, later.** Claim checking is narrower than hunting, so the verify pass could run on a faster model once its accuracy is measured against the gold set.

---

## 8. What the person sees

The engine's output and nothing more. No browsing, archive, timeline or categories.

1. **Open.** It knows where you are and starts the engine, or opens the cached result instantly.
2. **Up to three facts**, each with a short title, the fact in one or two sentences, the precision tier and the distance. The first is the strongest at "this spot" or "this block" if any clears the bar. The next two are the strongest of the rest, laid out from near to wide.
3. **Tap a fact** to see, in order:
   - a little more (one short verified paragraph);
   - **How we know** (the single best piece of evidence);
   - the sources;
   - listen;
   - ask a question about it.
4. **More** appears only while there might be more that clears the bar (up to five in total). Otherwise it doesn't exist.
5. **Zero:** "Nothing here clears the bar", and the nearest thing that does, with its distance and direction, as a statement.
6. **Move** and it runs again for the new cell. Facts already seen are not repeated.

---

## 9. Hotspots, suburbs and parking lots

Same engine, different problems.

- **Hotspot** (King Street, Times Square). The problem is abundance. The novelty filter and ranking do the work. Most facts are "this spot" or "this block". The famous ones usually lose to the ground.
- **Suburb** (Springfield). The problem is thinness. What works:
  - how the place is used (the slug line);
  - why it exists (the highway, the bus lane);
  - boundaries (the edge of the Coastal Plain under I-95);
  - what was here before (the plantation, the railroad stop).

  Expect one "this spot" fact and the rest "neighbourhood". Archaeology and land records rarely go below plantation or county level online, so parcel-level facts need county GIS and deed records, which are a later source.
- **Truly nothing.** Say so, give the nearest fact that clears the bar, and never pad with 3s.

---

## 10. The prototype now runs the engine

On this branch, `history/src/prompts.js` and `history/src/app.js` were changed so the existing web app and Claude artifact behave as this engine:

- `huntPrompt`: the bar, the kinds, the search order, footprints and precision, the voice, and claim-level output with URL and quote. At most five facts, and zero allowed.
- `verifyPrompt` and `parseVerify`: the independent second pass.
- `applyVerdicts`, `finalize`, `tierFor`, `clampTier`, `order`: the code gate (failed claims removed, banned words, power, the tier from geometry, the screen order).
- `app.js`: the hunt runs hunt → verify → gate. The screen shows three facts with title, fact and precision, plus More only while it might help, and the zero state with the nearest fact. The reader shows the fact, a little more and "How we know" directly, with no separate story-writing call. The era picker and "Walk there" were removed.
- Both `npm run build` and `node build-artifact.mjs` build cleanly. The engine has not yet been run end to end against the live API from this branch. That is the first test.

---

## 11. How it fits with the Old Town plan

They are not rivals. The engine is the **filter**, and the pack is the **depth**.

- **Anywhere mode.** The main plan's "anywhere" mode is a thinner Old Town. The engine is a better answer for anywhere: it shows only what clears the bar, and says so when nothing does.
- **The pack's front door.** In Old Town, the engine's three facts for your block come first. Tapping goes into the pack's dig, slider and stories.
- **The pack's research tool.** Running the engine over every Old Town block gives the top facts with tiers and checked sources, which is the backbone of the anchors.
- **Shared parts.** Claim-level verification, footprints and computed tiers belong in the pack pipeline too. Build them here first, where the product is small enough to test properly.

---

## 12. What to build first

1. **Run the engine** on the three test spots and compare its output with `DEEP_TIME_ALT_EXAMPLES.md`. Measure:
   - recall: did it find the gold facts?
   - precision: did it show anything below the bar, or anything false?
   - tier honesty;
   - time and cost.
2. **Grow the gold set** with 10 to 20 more spots, half of them ordinary suburbs.
3. **Give the verify pass real page access**, and measure how many errors it catches.
4. **Add the free ground layers** (geology, soils, old shorelines, streams) per tile as input to the hunt.
5. **A shared cache**, so popular places cost nothing after the first visit.
