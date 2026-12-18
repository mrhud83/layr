# Layr History: the research engine and power sessions

How Layr researches a spot: finding, following and checking sources until it has finds that pass the tests in `HISTORY_FINDS_AND_VOICE.md`. It has to be **efficient** (fast on a phone, light on free APIs), **relevant** (narrowest and best first), and **deep** (it digs past the first paragraph of Wikipedia to things people genuinely don't know).

It also covers **power sessions**: deeply researched, curated experiences for famous places such as Mount Vernon and Old Town Alexandria.

---

## 1. Two tiers, one engine

| | **Live research** (anywhere) | **Deep research** (power sessions and hot spots) |
|---|---|---|
| Where it runs | On the iPhone, when you dig or start a walk | On the Mac (or a free GitHub Actions macOS runner), ahead of time |
| Time budget | First find in ~3 s, a full spot in ~20 s | Hours per site; no hurry |
| Sources | Fast structured APIs (section 3, tier 1–2) | Everything, including long documents, newspapers and survey records (tier 3) |
| Writer and voice | On-device model, Kokoro on the phone | Larger model on the Mac, the best open voice, pre-rendered |
| Human review | None (automatic checks only) | Mike reviews every find before it ships |
| Output | Finds cached on the phone | A **place pack** downloaded when you arrive |

**One codebase:** a Swift package, `LayrResearch`, used by both the iPhone app and a macOS command-line tool (`layr-research`). The pipeline, scoring and find format are identical in both tiers, and the deep tier just switches on more sources, more hops and a bigger writer.

---

## 2. The pipeline

```
 coordinate
    │
 1. LOCATE    what is this place? admin chain, region profile, rock, paleo-position
    │
 2. GATHER    a few batched queries, ring by ring, stop when rings are rich enough
    │
 3. FOLLOW    chase leads from what was found (names, people, "was here" things)
    │
 4. EXTRACT   break texts into atomic claims, each with a date and the narrowest place
    │
 5. VERIFY    merge duplicates, cross-check sources, flag conflicts
    │
 6. SCORE     the five find tests → spotlight finds, layers and threads
    │
 7. WRITE     line, evidence, scene, frame, trace → style check → fact check
    │
 8. CACHE     per-tile on the phone; place packs for power sessions
```

### 1. Locate
- **Admin chain:** reverse geocode (Apple's `CLGeocoder` on the phone, free) and Wikidata "located in" links: street → neighbourhood → town → county → state → country.
- **Region profile:** which human layers apply and which regional sources to switch on. US: National Register, Library of Congress, USGS maps. England: Historic England, Domesday. Elsewhere: core sources only.
- **Deep layers, computed once per ~1 km tile:** rock column (Macrostrat), paleo-positions at key ages (GPlates), ice-sheet and sea-level state. These are cheap and never change, so they're cached forever and are always the first thing ready.

### 2. Gather (batched and ring by ring)
A spot needs only about **6 to 10 requests**, because each source gets one batched query covering rings 1 to 4:
- **OpenStreetMap (Overpass):** one query for everything historic within 1 km: `historic=*`, plaques with inscriptions, `start_date`, `old_name`, `was:*` / `demolished:*`, `name:etymology:wikidata`, heritage tags.
- **Wikidata (SPARQL, `wikibase:around`):** one query for items within 1 km with coordinates, dates, heritage IDs, "named after", architect, owner and the Wikipedia article.
- **Wikipedia GeoSearch** plus page extracts for the nearest articles.
- **Wikimedia Commons:** geotagged photos with dates, within 300 m.
- **Paleobiology Database and Neotoma:** fossils by age, nearest first.

Results are sorted into rings by distance. **Stop rule:** when rings 1 and 2 have at least 3 candidates that look strong, rings 3 and 4 are fetched only for context.

### 3. Follow leads (where discovery happens)
The first results are mostly the obvious things. Real discoveries come from following leads, up to **2 hops** live and **4 hops** in deep research, within a request budget.

| Lead | How it's followed | What it can turn up |
|---|---|---|
| **Names on the ground:** street names, building names, old names | Full-text search of Wikipedia (and Chronicling America in deep research) for the name plus the town | The one sentence in a long town-history article that mentions *this* street; a 1911 newspaper story about a fire at *this* address |
| **Named after** | Street or building → the person → their article | The street is named after a man who ran the ferry here in 1790 |
| **"Was here" things:** demolished buildings, dissolved organisations, old names, features on historic maps with no match today | OSM `was:*`, Wikidata dissolution dates, historic map labels | The contrast finds: "a racetrack where the school is" |
| **People** | Wikidata residence and birthplace with coordinates, architects and owners of nearby buildings | Who lived, worked or was born on this block |
| **Heritage records** | Heritage IDs → the official listing text (Historic England live; US National Register nominations in deep research) | Construction details, owners, uses, dates: often pages of research on a single house |
| **Primary sources** | People and places → letters, diaries and newspapers (deep research) | A first-hand quote about this exact spot |
| **Deep-to-human links** | Rock unit → quarries, mines, building stone, springs, river crossings in the human layers | The coal, stone or water that explains why the town is here |

### 4. Extract claims
Long texts are broken into **atomic claims**. Each claim gets:
- **the statement** and its verbatim source sentence
- **a date or date range**
- **the narrowest place it's about.** A claim that says "at the corner of King and Fairfax" is geocoded to that corner (ring 1 or 2), not left at the article's town-level pin. This geo-resolution of mentions is what makes finds hyper-local.
- the entities in it (people, buildings, organisations)

On the phone this uses Foundation Models' structured output (`@Generable`). On the Mac, a larger model.

### 5. Verify
- Merge the same claim from different sources. Two independent sources raise confidence.
- **Conflicts** (two different dates) are kept and told honestly ("sources differ: 1834 or 1836"), or the claim is dropped from the spotlight.
- Every claim keeps its source, licence and quote.

### 6. Score
Each candidate find is scored on the five tests in `HISTORY_FINDS_AND_VOICE.md`:

| Test | Measured by |
|---|---|
| Specific | Has a date, number, named person or object; few vague words |
| Located | Distance of the claim's geo-resolved place (steep decay) |
| Surprising | Contrast between then and now (the claim's subject vs today's OSM use of that spot), low fame (Wikipedia page views), rare for the region |
| Picturable | Physical nouns and measurements; a photo or map exists |
| True | Number and quality of sources, agreement, primary-source quote |

Then: spotlight layers (`HISTORY_LAYERS.md`), threads, and walk building.

### 7. Write
As in `HISTORY_FINDS_AND_VOICE.md`: the anatomy, verbatim quotes, style check, then fact check.

### 8. Cache
- **On the phone:** results cached per tile (about 150 m) in SwiftData. Facts are kept for 30 days and deep layers forever.
- **Prefetch:** when a walk is planned, the corridor's tiles are researched before you set off and the first finds are written ahead.
- **Politeness:** a descriptive User-Agent, a concurrency limit, back-off on errors, and no repeat queries for cached tiles.

---

## 3. Sources by tier

| Tier | Sources | Used in |
|---|---|---|
| **1: fast, structured** | OpenStreetMap, Wikidata, Wikipedia GeoSearch and extracts, Commons, Macrostrat, PBDB, Neotoma, GPlates | Live and deep |
| **2: lead-following** | Wikipedia full-text search, Historic England listings, Wikimedia page views, Native Land, Open Domesday, Pleiades | Live (budgeted) and deep |
| **3: deep documents** | US National Register nomination forms; **HABS/HAER/HALS** (Library of Congress surveys of historic buildings: measured drawings, photos and written histories, public domain); **Chronicling America** newspapers; LOC photos and **Sanborn maps**; **Founders Online** (letters and diaries of Washington and the other founders, National Archives); state historic-site records; published archaeology reports | Deep only |

Every source's licence and terms get checked before use. Copyrighted material, such as a museum's own articles, is linked, not copied.

---

## 4. Measuring "genuine discovery"

- **Gold set:** 10 places where we know the best finds in advance: Mike's street, Old Town Alexandria, Mount Vernon, plus a downtown, a suburb, a park, a rural crossroads, and three places outside the US. For each place, hand-list the 5 finds a great local guide would tell.
- **Recall:** how many of those does the engine find, live and in deep research?
- **Discovery rate:** of the finds Mike rates *great*, how many did he not already know?
- **Precision:** the share of spotlight finds rated *great* or *fine*, and the share that fail fact-checking (target: zero).
- **Speed and cost:** seconds to the first find, requests per spot.

These run as an automated test in the `layr-research` CLI against saved fixtures, so changes to scoring can be compared.

---

## 5. Power sessions

### What they are
For famous, well-documented places, the live engine would only scratch the surface. A **power session** is a deeply researched, curated experience for a defined area, built ahead of time:
- **dozens of finds, most within ring 1 or 2,** so nearly every step has something under it
- **several curated walks** built around threads, of different lengths
- **primary sources throughout:** letters, diaries, survey drawings, newspapers, archaeology
- **pre-rendered audio** with the best open voice, reviewed by ear
- the same core column, layers and deep time as everywhere else. It's still "under your feet", just much deeper.

### How you meet one
- Inside the site's boundary (or on the map nearby), a banner appears: **"Power session: Mount Vernon · 60 finds · 3 walks"**.
- Tap it and the place pack downloads (about 20 to 40 MB, including audio), so it works with poor reception.
- The Dig screen and walks work as usual, but richer. A small **★ Power session** label appears on its finds.

### Examples to research (to be confirmed by the research, not assumed)
- **Mount Vernon (Virginia):** the estate as a working plantation, what Washington's own letters and diaries say about specific fields, buildings and the river landing, the lives of the enslaved people who lived and worked there, archaeology on the grounds, the Potomac, and the coastal-plain geology beneath it.
- **Old Town Alexandria (Virginia):** block-by-block finds through the 18th–20th-century port town, documented buildings (HABS has many), the waterfront, the Civil War occupation, newspapers, and the river and fall-line geology that put a port there.

**Care and respect:** the history of slavery at places like Mount Vernon is central, not a side note. It gets the same plainness and precision as everything else, built from documented names and records, and it's reviewed with particular care. Sites' own published research is cited and linked, never copied. Layr doesn't use any site's branding and doesn't imply it's endorsed.

### How a power session is made
1. **Define** the area polygon and the session's threads.
2. **Run deep research:** `layr-research deep --area mount-vernon.geojson` runs all tiers, 4 hops, and the large writer.
3. **Review:** a simple review page lists every find with its sources, and Mike marks each one *great / fine / cut* and edits lines.
4. **Curate walks:** pick the threads, order the finds, and set lengths (20 / 45 / 90 min).
5. **Render** audio with the chosen voice and listen through.
6. **Publish** the place pack: versioned JSON, images and audio, hosted for free (GitHub Releases or Pages).

Target: **2 to 3 days per site** once the tool exists. The review step is the one that can't be skipped.

### Place pack format
The same find, layer, walk and source structures the live engine produces, plus a boundary polygon, curated walks, editor flags, pre-rendered audio files, and a version. Because the format is shared, a power session is just a very well-researched cache, and the app needs no special code paths beyond download and the banner.

---

## 6. What this adds to v1

- `LayrResearch` Swift package with the 8-stage pipeline, tier 1 and budgeted tier 2 sources, live on the phone
- `layr-research` macOS CLI: deep research, the gold-set test, and place-pack publishing
- A find review page for Mike
- **Two power sessions: Mount Vernon and Old Town Alexandria**
- Place-pack download and the power-session banner in the app

**Later:** more power sessions, tier 3 sources inside live research, and community or local-expert contributions to packs.
