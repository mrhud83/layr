# Layr History: the research engine and power sessions

> **Status (2026-12-18):** v1 is now a storytelling app; see `HISTORY_V1_SPEC.md`. This doc's pipeline and sources still apply, but v1 hunts for **stories**, not facts (see the spec's story hunt). Power sessions are an extra.

How Layr researches a spot: finding, following and checking sources until it has finds that pass the tests in `HISTORY_FINDS_AND_VOICE.md`. It has to be **efficient** (fast on a phone, light on free APIs), **relevant** (narrowest and best first), and **deep** (it digs past the first paragraph of Wikipedia to things people genuinely don't know).

It also covers **power sessions**: deep, curated digs at famous places such as Mount Vernon and Old Town Alexandria. Everything runs live on the phone.

---

## 1. Everything runs on the phone, in real time

All research happens **live on the iPhone, where you're standing**. Nothing is prepared ahead on a computer. (A Mac is still needed to compile the app and install it on the phone, because that's how Apple's tools work, but it plays no part in the experience.)

There are two depths, both on the phone:

| | **Quick dig** (anywhere, default) | **Deep dig** (power sessions, or "Dig deeper" anywhere) |
|---|---|---|
| Time | First find in ~3 s; the spot is well covered in ~20 s | Keeps going for minutes in the background while you explore |
| Sources | Tier 1 and budgeted tier 2 (section 3) | All tiers, including library, newspaper and survey records |
| Lead-following | 2 hops | 4 hops |
| Cache | Per tile on the phone | Same, kept longer; the next visit opens instantly |

**Research is the show.** Gathering isn't a loading screen. The phone starts telling you about the spot as soon as it has one find worth telling, while it keeps digging (section 7).

**Testing:** the gold-set test (section 4) runs as an Xcode test target against saved responses, and as a **Test this spot** developer screen in the app, so the engine is measured on the phone at real places.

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
 8. CACHE     per tile on the phone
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

Extraction is done by **Claude Haiku 5.5** (Mike's API key) with structured output; deep digs are orchestrated by Claude Opus 5.5. In a deep dig, Claude also follows the heavy leads itself with web search and web fetch, limited to approved source sites (see `HISTORY_STORY_ENGINE.md` section 6).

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
| **1: fast, structured** | OpenStreetMap, Wikidata, Wikipedia GeoSearch and extracts, Commons, Macrostrat, PBDB, Neotoma, GPlates | Quick and deep |
| **2: lead-following** | Wikipedia full-text search, Historic England listings, Wikimedia page views, Native Land, Open Domesday, Pleiades | Quick (budgeted) and deep |
| **3: deep documents** | US National Register nomination forms; **HABS/HAER/HALS** (Library of Congress surveys of historic buildings: measured drawings, photos and written histories, public domain); **Chronicling America** newspapers; LOC photos and **Sanborn maps**; **Founders Online** (letters and diaries of Washington and the other founders, National Archives); state historic-site records; published archaeology reports | Deep dig (on the phone, in the background) |

Every source's licence and terms get checked before use. Copyrighted material, such as a museum's own articles, is linked, not copied.

---

## 4. Measuring "genuine discovery"

- **Gold set:** 10 places where we know the best finds in advance: Mike's street, Old Town Alexandria, Mount Vernon, plus a downtown, a suburb, a park, a rural crossroads, and three places outside the US. For each place, hand-list the 5 finds a great local guide would tell.
- **Recall:** how many of those does the engine find, live and in deep research?
- **Discovery rate:** of the finds Mike rates *great*, how many did he not already know?
- **Precision:** the share of spotlight finds rated *great* or *fine*, and the share that fail fact-checking (target: zero).
- **Speed and cost:** seconds to the first find, requests per spot.

These run as an Xcode test against saved fixtures, so changes to scoring can be compared, and live on the phone from the **Test this spot** screen.

---

## 5. Power sessions

### What they are
For famous, well-documented places, the live engine would only scratch the surface. A **power session** is a deep dig with hand-picked seeds and threads for a defined area, run live on the phone:
- **dozens of finds, most within ring 1 or 2,** so nearly every step has something under it
- **several curated walks** built around threads, of different lengths
- **primary sources throughout:** letters, diaries, survey drawings, newspapers, archaeology
- the same core column, layers and deep time as everywhere else. It's still "under your feet", just much deeper.

### How you meet one
- Inside the site's boundary (or on the map nearby), a banner appears: **"Power session: Mount Vernon · 60 finds · 3 walks"**.
- Tap it and the deep dig starts (see "How a power session works on the phone" below). Finds arrive within seconds and keep coming.
- The Dig screen and walks work as usual, but richer. A small **★ Power session** label appears on its finds.

### Examples to research (to be confirmed by the research, not assumed)
- **Mount Vernon (Virginia):** the estate as a working plantation, what Washington's own letters and diaries say about specific fields, buildings and the river landing, the lives of the enslaved people who lived and worked there, archaeology on the grounds, the Potomac, and the coastal-plain geology beneath it.
- **Old Town Alexandria (Virginia):** block-by-block finds through the 18th–20th-century port town, documented buildings (HABS has many), the waterfront, the Civil War occupation, newspapers, and the river and fall-line geology that put a port there.

**Care and respect:** the history of slavery at places like Mount Vernon is central, not a side note. It gets the same plainness and precision as everything else, built from documented names and records, and it's reviewed with particular care. Sites' own published research is cited and linked, never copied. Layr doesn't use any site's branding and doesn't imply it's endorsed.

### How a power session works on the phone
1. **The app ships with a small list of power-session areas:** a boundary, a title, and a few hand-picked seed sources and threads (e.g. for Mount Vernon: Washington's diaries and letters, the site's building surveys, archaeology reports). That's a few KB per site, not a pack.
2. **When you arrive,** the banner appears and a **deep dig** starts on the phone at once. It works from the seeds and the full source list, and finds keep arriving while you walk. The first finds are ready within seconds.
3. **Everything is cached,** so the second visit, or a friend's on the same phone, opens instantly.
4. **Curated walks** are built live from the seeds' threads and the finds as they arrive, and they improve as the dig goes deeper.
5. **Review on the phone:** every find has a hidden *great / fine / cut* control in the prototype. Mike's marks are saved and tune the scoring.

Because the threads and seeds are chosen by a person, a power session is curated where it matters while still being researched live.

## 7. Real-time discovery: making the gathering exciting

The first minute at any spot is a live excavation.

- **The column fills as you watch.** Deep layers arrive first (they're cached per tile), so the bottom of the column is solid within a second. Human layers then fill from the top as each source answers, and spotlight seams turn gold when a strong find lands.
- **A dig log** runs in one line under the map. It's factual, like a field notebook: *"OpenStreetMap: 14 historic features within 300 m · Wikidata: 6 dated buildings · Following: 'Pruett Street', named after Samuel Pruett…"*
- **Finds surface like objects being uncovered:** each one rises into its layer with a soft haptic tap. Ring 1 finds land dead centre.
- **It starts talking early.** As soon as one find passes the bar, the narrator tells it, while the dig continues underneath. Later, stronger finds queue up next ("There's more under this block").
- **Nearby finds light up around you:** when a strong find is within walking distance, it appears as a bearing marker at the edge of the map and as an AR pointer (see the spec, screen 9).

## 6. What this adds to v1

- `LayrResearch` Swift package with the 8-stage pipeline, running live on the phone: quick dig and deep dig
- Real-time discovery: filling column, dig log, early narration
- Gold-set test as an Xcode test and a Test this spot screen; great / fine / cut on every find
- **Two power sessions, Mount Vernon and Old Town Alexandria:** seeds and threads shipped in the app, deep dig on arrival

**Later:** more power sessions, and contributions from local experts.
