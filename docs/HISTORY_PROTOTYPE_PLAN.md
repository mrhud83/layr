# Layr: History Under Your Feet, first prototype plan

**Idea (Mike):** a history lesson for the ground under your feet, as specific to the exact GPS coordinate as the data allows. You scrub through eras from recent to deep time and any place becomes a virtual museum. Draw a walk on the map; Layr knows how long it takes, builds an audio tour that fits, and fills the app with stories and background along the way.

**Constraints:** native iPhone app, free tools only, no paid APIs, no server to run.

**This is a separate app** from Layr's AR drops (`docs/MVP_PLAN.md`): its own Xcode project, bundle ID, name and App Store listing, with no shared code or backend. It needs no AR, so it is plain SwiftUI rather than Unity. "Layr History" is a working name until it gets its own. The plan lives in this repo for now; move it to its own repository when the Xcode project is created (see section 9).

---

## 1. What the prototype must prove

Three questions decide whether the idea works. The prototype answers them and nothing else.

1. **Is there enough history at an ordinary spot?** A random suburban street corner, not only a famous downtown. Can free open data fill at least 5 eras within 1 km, and say something true at the exact point?
2. **Does a drawn walk turn into a good audio tour?** It should fit the walk's length, play the right story at the right place, and not leave long silences or pile stories on top of each other.
3. **Can the stories be engaging without being made up?** Every claim must trace back to a source.

**Done means:** Mike draws a 20 to 30 minute walk in his own neighborhood, walks it with the phone in his pocket, and hears about 8 to 12 stories that cover at least 4 eras, with no factual errors found when the sources are checked.

---

## 2. Free toolchain

| Need | Tool | Cost and notes |
|---|---|---|
| IDE and build | Xcode 26 on a Mac | Free. A Mac is required for iOS builds; this cannot be built on Linux or in the cloud container. |
| Run on iPhone | Free Apple ID ("Personal Team") signing | Free. Builds expire after 7 days; re-run from Xcode. TestFlight needs the $99/year program, so skip it until outside testers. |
| UI | SwiftUI | Free. |
| Map, drawing, walking routes | MapKit for SwiftUI, `MKDirections` (walking) | Free, no key, no quota at prototype scale. |
| Location and triggers | Core Location (`CLLocationUpdate`, `CLMonitor` circular conditions) | Free. Background location so the tour keeps playing with the screen locked. |
| Story writing | Apple Foundation Models framework (on-device LLM, iOS 26); an open-weights model via MLX Swift is tested against it in Week 0 | Free, offline, private. Needs an Apple Intelligence iPhone (15 Pro or later). Fallback: templated text from source extracts. See `HISTORY_STORY_ENGINE.md`. |
| Voice | **Kokoro-82M** open-source TTS (Apache 2.0) on the Neural Engine via a Core ML Swift package; `AVSpeechSynthesizer` Premium voice as fallback | Free, on-device, faster than real time, so adaptive tours can be re-voiced while walking. Plays in background with an audio session. |
| Local storage and cache | SwiftData | Free. Caches fetched places, stories and tours so a second visit is instant and offline. |
| Source control and CI | GitHub, GitHub Actions (macOS runner builds) | Free for this repo's usage. CI is optional for the prototype. |

No backend. The app calls public open-data APIs directly and caches the results on the phone. Add a server only if rate limits or curation require it.

---

## 3. Where the history comes from (all free, no paid keys)

The idea's hook is "exact coordinate". The data varies in how exact it is, so Layr queries in rings and is honest about distance ("right here", "on this block", "in this neighborhood", "in this valley").

| Era band | Source | What it gives | Precision |
|---|---|---|---|
| Recent (last ~50 years) | OpenStreetMap via Overpass API: `start_date`, `historic=*`, `memorial`, `building` tags, demolished/`was:` tags | Buildings, memorials, plaques, former railways, mills | The exact point to tens of metres |
| Modern history (1800 to now) | Wikipedia GeoSearch API (`list=geosearch`, 10 km max radius) plus page extracts | Articles about places, events, buildings, people tied to coordinates | Point of the article, usually within 1 km |
| Modern and early modern | Wikidata SPARQL: items with coordinates (P625) and dates (P571 inception, P576 dissolved, P585 point in time) | Dated facts to place items on the timeline | Point |
| Historic plaques | OSM `historic=memorial` + `memorial=plaque` with `inscription` | Often the most local, hyper-specific text | Exact |
| Historic maps | USGS topoView historical topo maps (US), OpenHistoricalMap | "What this spot looked like" overlays per era | Map-level |
| Archaeology and Indigenous history | Wikipedia/Wikidata archaeological sites; OSM `historic=archaeological_site`; Native Land Digital (free API key) for territories | Earlier peoples on this land | Region |
| Ice age and fossils | Paleobiology Database API (`occs/list` by bounding box) | Fossils found nearby, with age and taxon ("mammoths were found 3 km from here") | Find locality |
| Deep time: the rock under you | Macrostrat API (`geologic_units/map?lat=&lng=`) | The rock unit at this exact point, its age, how it formed | The exact point |
| Deep time: where this spot was | GPlates Web Service (`reconstruct_points`) | Where this coordinate sat on Earth 100, 250, 500 million years ago ("near the equator, under a shallow sea") | The exact point |

Notes:
- The geology and plate data is the one place the "exact coordinate" promise holds everywhere on Earth, and it is the most surprising content. Lead with it in demos.
- Coverage is best in the US and Europe. The prototype targets Mike's area first, then tests three contrasting places (a big city, a suburb, the countryside).
- Every fetched fact keeps its source URL and licence (Wikipedia CC BY-SA, OSM ODbL, Wikidata CC0, Macrostrat CC BY). The app shows sources on every story card.
- Check the free-use rules for each API during the spike: Wikipedia and Overpass want a descriptive User-Agent and low request rates; Native Land needs a free key.

---

## 4. Core experience

### 4.1 The place view ("museum of here")
- Open the app: a map at your location with a **Time scrubber** along the bottom.
- The scrubber uses a log scale from now to 4 billion years ago with labelled stops: *Today, 1950, 1900, 1800, 1600, 1000 CE, 0, 10,000 BCE (Ice Age), 66 Ma, 250 Ma, 500 Ma, deep time*.
- Scrubbing changes three things together: the story cards shown, the map overlay (historic map, old coastline, paleo position globe), and a one-line "here, then" headline: *"300 million years ago, this spot was a coal swamp just south of the equator."*
- Story cards are ranked by distance from the point, then by quality. A distance chip ("12 m away", "in this neighborhood") keeps it honest.

### 4.2 Draw a walk
- Tap **Draw a walk**, then drag a finger on the map (freehand) or tap waypoints. Snap to footpaths with `MKDirections` walking legs between sampled points.
- Show distance and time immediately: `MKDirections.expectedTravelTime`, or distance ÷ 1.3 m/s for freehand. Let the user set a pace (Stroll, Walk, Brisk).
- **Suggested walks (v1):** Layr proposes 3 to 5 walks near you built around lesser-known history. A spot's "hidden" score favours strong sourced content with low fame: low Wikipedia page views (free Wikimedia Pageviews API), OSM plaques and `historic=*` features with no Wikipedia article, archaeological sites, fossil localities and geological boundaries. A route is built by chaining the best spots with `MKDirections` walking legs to fit 15 / 30 / 60 minutes, as a loop from you or from a start a short trip away. See `HISTORY_V1_SPEC.md` screen 4a.

### 4.3 Build the audio tour
1. **Collect.** Query all sources in a corridor 150 m wide along the route, plus the point sources (geology, plate position) at a few samples.
2. **Score.** Each story candidate gets a score for distance to the route, how specific it is, how surprising it is (a simple heuristic: era rarity and "unusual" keywords), and source quality.
3. **Fit to time.** Total walk time T. Speech runs at about 150 words per minute. Reserve about 70% of T for narration and leave the rest quiet. Pick stories greedily by score, each anchored to its nearest point on the route, without overlapping in time at walking pace.
4. **Fill gaps with deep time.** Stretches with nothing local get the "ground under you" stories (rock, ice age, plate drift), which are true everywhere. These are the tour's connective tissue.
5. **Order the arc.** Open with "where you're standing" today, then let the eras drift deeper as the walk goes, and end with the deep-time reveal. It is a guideline that location can override.
6. **Write.** For each story, Foundation Models gets only the fetched facts and writes a 30 to 90 second script in a guide's voice. The prompt forbids adding facts not in the input. A cheap check compares names, numbers and dates in the output against the input; on failure, use the templated version.
7. **Speak.** Pre-render the text and queue it. A `CLMonitor` circular condition (about 30 m) at each anchor triggers playback. If two are due at once, queue them. If the user walks off the route, pause and offer "Back on track" or "Just tell me about here".

### 4.4 While walking
- A Lock Screen Now Playing card shows the current story. Pocket mode is the default.
- "Tell me more" (or a double tap on AirPods) extends the current story from the next source.
- Every heard story goes into a **Collection** for the walk: a scrollable museum with images (Wikimedia Commons), sources, and the era timeline. This is the shareable artifact after the walk.

---

## 5. App architecture

```
LayrHistory/
  App/                 LayrHistoryApp.swift, root navigation
  Features/
    PlaceView/         Map + TimeScrubber + StoryCards
    RouteDraw/         freehand capture, snapping, duration
    Tour/              TourBuilder, TourPlayer, geofence triggers
    Collection/        post-walk museum view
  Sources/             one adapter per API, all conform to HistorySource
    WikipediaSource, WikidataSource, OverpassSource,
    MacrostratSource, PaleoDBSource, GPlatesSource
  Stories/             StoryCandidate, Scorer, Writer (FoundationModels + template fallback)
  Audio/               Narrator (AVSpeechSynthesizer, audio session, Now Playing)
  Storage/             SwiftData models, cache with TTL
  Fixtures/            recorded API responses for 3 test places (offline dev and tests)
```

Key model:

```swift
struct HistoryFact {           // one sourced claim
  let text: String; let date: EraDate; let coordinate: CLLocationCoordinate2D?
  let precision: Precision    // .exactPoint, .block, .neighborhood, .region
  let source: SourceRef       // name, URL, licence
}
struct Story {                // what the user hears and sees
  let title: String; let era: Era; let anchor: CLLocationCoordinate2D
  let script: String; let facts: [HistoryFact]; let imageURL: URL?
}
struct Tour { let route: MKPolyline; let duration: TimeInterval; let stops: [TourStop] }
```

`HistorySource` is a protocol: `func facts(near: CLLocationCoordinate2D, radius: Double) async throws -> [HistoryFact]`. Adding a source never touches the tour logic.

---

## 6. Build plan (solo, evenings and weekends; about 4 to 5 weeks)

### Week 0: spike the content question (3 to 4 days)
No app UI yet. A Swift command-line target or Playground that takes a lat/lng and prints every fact from every source, grouped by era.
- Run it for 5 places: Mike's front door, a downtown, a suburb, a park, the countryside.
- **Go/no-go:** at least 5 eras with real content at 4 of the 5 places. If modern history is thin in suburbs, deep time and OSM have to carry it, and the product pitch should lean into "the ground under you".
- Save the responses as fixtures.
- **Precision check:** for each place, what is the narrowest detail found (ring 1 = within 25 m)? Target: a ring 1 or ring 2 detail at 4 of the 5 places.
- **Weaving check:** hand-write the "pin to panorama" input for 3 details and run it through Foundation Models and one open-weights MLX model. Pick the writer that weaves best and passes the fact check.
- **Voice check:** run Kokoro through two Swift packages on Mike's phone (speed, stability, quality). Listen next to Apple's Premium voice and one more expressive open model rendered on the Mac.

### Week 1: place view
- SwiftUI app, MapKit map, current location, time scrubber, story cards from fixtures and then live APIs.
- Template writer only (no LLM yet). Sources sheet on each card.

### Week 2: draw a walk and build the tour
- Freehand drawing, snapping, duration and pace.
- TourBuilder (collect, score, fit, order) with unit tests on fixtures: "a 20 minute route gives 8 to 12 stops, no overlaps, narration below 75% of the time".

### Week 3: audio and walking
- Narrator, background audio and location, `CLMonitor` triggers, Now Playing, pocket mode.
- Walk test #1 in the real world. Log every trigger: when it fired, the distance to the anchor, and whether the story was late or early.

### Week 4: stories that are a pleasure to hear
- Foundation Models writer with the fact-grounding prompt and output check; template fallback.
- Era drift arc, deep-time filler, Collection view, Wikimedia images.
- Walk tests #2 and #3 in contrasting places. Fact-check every story heard against its sources.

### Week 5 (buffer): fix what the walks showed; record a demo video.

---

## 7. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Thin history at ordinary spots | The core promise fails | The Week 0 spike decides early. Deep time and geology work everywhere. Be honest with distance chips. |
| LLM invents facts | Trust is gone for a history app | Facts-in, story-out prompting; check names, dates and numbers; template fallback; sources on every card. |
| Foundation Models needs a recent iPhone | Some testers have no LLM | The template writer is a full fallback. Optional later: a free-tier hosted model behind a tiny server. |
| Free API rate limits (Overpass, Wikipedia) | Slow or failed tour builds | Cache aggressively in SwiftData, batch corridor queries, and use polite User-Agents. Precompute a tour once, then play it offline. |
| GPS jitter triggers stories early or late | Story about the church plays before you see the church | 30 m trigger radius plus a heading check ("the church will be on your left"). Tune it with the walk logs. |
| 7-day free signing | Re-install every week | Fine for one tester. Pay $99 only when outside testers are needed. |
| Licences (CC BY-SA text, images) | Attribution required | Store the licence per fact and show attribution in the Sources sheet and Collection. |
| Sensitive history (Indigenous land, tragedies) | Tone and respect | Hand-written tone rules in the writer prompt; use Native Land's own wording; easy reporting of problems. |

---

## 8. Out of scope for this prototype
- Accounts, sharing, social, user-submitted stories.
- AR view of the past ("see the 1890 street here"). A possible later feature; it would be built fresh in this app, not shared with Layr's AR drops.
- Android.
- Recorded human narration and music.
- Global coverage tuning beyond the US and Europe.

## 9. First steps
1. Mike: confirm there is a Mac with Xcode 26 and an Apple Intelligence iPhone (15 Pro or later) for testing.
2. Create a new repository for the app (for example `layr-history`), move this plan into it, and create the Xcode project there (SwiftUI, iOS 26, its own bundle ID), signed with the Personal Team. The layout in section 5 is the repository's root.
3. Build the Week 0 spike: six source adapters and a printer by era, run at 5 places.
4. Review the spike output together and make the go/no-go call before building UI.
