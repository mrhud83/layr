# Layr: History Under Your Feet, first prototype plan

**Idea (Mike):** a history lesson for the ground under your feet, as specific to the exact GPS coordinate as the data allows. You scrub through eras from recent to deep time and any place becomes a virtual museum. Draw a walk on the map; Layr knows how long it takes, builds an audio tour that fits, and fills the app with stories and background along the way.

**Refocused on 2026-12-18:** v1 is a **historical storytelling app**: an incredible true story about where you are, every time you open it, from an era you pick or a surprise. See `HISTORY_V1_SPEC.md`. Sections 4 and 5 below describe the earlier map-and-walk design, which is now an extra.

**Constraints:** native iPhone app, free tools wherever possible; the Claude API on Mike's key is the one paid service. No server to run.

**This is a separate app** from Layr's AR drops (`docs/MVP_PLAN.md`): its own Xcode project, bundle ID, name and App Store listing, with no shared code or backend. It needs no AR, so it is plain SwiftUI rather than Unity. "Layr History" is a working name until it gets its own. The plan lives in this repo for now; move it to its own repository when the Xcode project is created (see section 9).

---

## 1. What the prototype must prove

1. **Can it find incredible stories at ordinary places?** Not just facts: stories with people, stakes, a turn and a consequence, true and sourced.
2. **Can it tell them well?** Would Mike tell it to a friend?
3. **Can it have one ready every time the app opens?**

**Done means:** at 8 of the 10 gold-set places, Mike opens the app and is greeted by a number one story he scores 4 or 5 for power (mind-blowing, fascinating or moving), it starts within 3 seconds (from the shelf), and none of its claims fail the source check.

## 2. Free toolchain

| Need | Tool | Cost and notes |
|---|---|---|
| IDE and build | Xcode 26 on Mike's Mac | Free. Only for compiling and installing the app on the iPhone; everything the app does runs on the phone. |
| Run on iPhone | Free Apple ID ("Personal Team") signing | Free. Builds expire after 7 days; re-run from Xcode. TestFlight needs the $99/year program, so skip it until outside testers. |
| UI | SwiftUI | Free. |
| Map, drawing, walking routes | MapKit for SwiftUI, `MKDirections` (walking) | Free, no key, no quota at prototype scale. |
| Location and triggers | Core Location (`CLLocationUpdate`, `CLMonitor` circular conditions) | Free. Background location so the tour keeps playing with the screen locked. |
| Story writing, extraction, deep reading | **Claude API** with Mike's key: **Opus 5.5 orchestrates** deep digs and walk plans, **Sonnet 5.5 writes**, **Haiku 5.5 extracts**; streaming, structured output, web search and web fetch for the deep dig | Pay-per-use on Mike's API account (not free). Called over HTTPS from Swift with `URLSession`; there's no official Swift SDK. The key is typed into the app once and kept in the iPhone Keychain, never in the repository. Before anyone else gets the app, calls move behind a small proxy so the key isn't on other people's phones. Offline fallback: plain templates. |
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

## 6. Build plan (solo, evenings and weekends; about 5 to 6 weeks)

### Phase 0: the story hunt (1 to 2 weeks)
- A bare app on the phone: gather sources around where Mike stands, spot story seeds (Haiku 5.5), give each a power score from 1 to 5, keep only 4s and 5s and plan the number one story plus the best per era (Opus 5.5), write it (Sonnet 5.5), and show it as text with its sources.
- Run it at the 10 gold-set places. Mike gives every story and wild fact his own power score (1 to 5) and marks anything wrong. Compare his scores with the app's to tune the scoring prompt.
- **Go/no-go:** a number one story Mike scores 4 or 5 at 8 of the 10 places, with zero claims failing the source check.
- Measure time and cost per story.
- Voice check: Kokoro through two Swift packages on Mike's phone.

### Phase 1: the storyteller (2 weeks)
- Open to a ready story; era chips with Surprise me; Play (Kokoro, sound bed, archival image pans, captions, Lock Screen) and Read; Another story; Sources; My stories; settings.
- The story shelf: 3 to 5 ready stories per era, refilled in the background and on arriving somewhere new.
- First-open experience with live progress.

### Phase 2: Go deeper, and field test (1 to 2 weeks)
- Go deeper chapters with follow-up chips; Where it happened map.
- A week of real use: Mike opens it wherever he goes, rates every story, and the ratings tune the ranking and the prompt's examples.

After v1, extras from `HISTORY_EXTRAS_SPEC.md` are added in whatever order the stories suggest.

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
1. Mike: install Xcode 26 on the Mac (only for installing the app) and have a Claude API key ready to paste into the app.
2. Create a new repository for the app (for example `layr-history`), move these docs into it, and create the Xcode project there (SwiftUI, iOS 26, its own bundle ID), signed with the Personal Team.
3. Build Phase 0: the story hunt, showing stories as text with sources, on the phone.
4. Mike tries it at the 10 gold-set places. Make the go/no-go call together before building the storyteller screens.
