# Layr History v1: what the app does on the phone

Plain-language spec for sign-off before building. It assumes the recommended choices in `HISTORY_EXPERIENCE_DESIGN.md`: the core-sample metaphor, walks that go deeper in time, and deep time included. Working name: Layr History.

**Status: waiting for Mike's okay. No build work until then.**

---

## The app in one line
Open it anywhere and look around: the phone becomes a **Time Window**, an illustrated view of the land around you as it was, on the real terrain. Swipe to slide further back in time, from today to the dinosaurs and beyond. Turn to see where the historical finds are around you, and look down to learn about the ground you're standing on. Then go deeper in one of two ways:
- **Explore here:** a deep audio exploration of the exact spot you're standing on. It starts with the smallest, most specific detail and widens out to the bigger story of the time.
- **Walk:** a planned walk (suggested or drawn) whose audio tour adjusts to where you actually go.

**What makes it special is precision and discovery.** Every story starts from the narrowest true detail Layr can find for this exact spot: a date on a building, a street named after someone, a plaque, the rock under you. It then shows how that detail fits the bigger picture: the politics, the economy, the environment and the people of the time. How that works is in `HISTORY_STORY_ENGINE.md`.

**Voice:** a natural, open-source AI voice (Kokoro) generated on the phone, so the tour can be rewritten on the fly as you move. No internet voice service, no cost.

### Listen, Look, or both
Every part of the app works in three ways. A switch in the Time Window (also on the Lock Screen controls) sets it, and the app remembers my choice:
- **Listen:** audio-first, eyes up. Finds are narrated, the phone can stay in my pocket, and the screen can be off. Era sound beds play underneath. A gentle tap tells me a new find is starting.
- **Look:** silent and visual, for museums, quiet places, or when I just want to read. Nothing is spoken. Each find appears as a **visual story**: the line in large type, then the evidence, scene, frame and trace as short panels I swipe or that advance as I walk, each over a slow pan and zoom of its old photo, map, survey drawing or paleo-globe. Quotes appear as quotes, with the source under them. New finds arrive with a haptic tap and, with the screen locked, a notification showing the line.
- **Both (default):** narration with the same visual story on screen, and the spoken words shown as captions.

Look mode doesn't generate any audio, which saves battery. Switching mid-find carries on from the same point: from audio to the matching panel, or from a panel to the matching sentence.

---

## Screens

### 1. First open
- **I see:** a request for location ("Layr uses your location to tell you the history of exactly where you're standing"), then a short wait while it looks around ("Digging…").
- **Then:** one big sentence about this exact spot, e.g. *"300 million years ago, this spot was the floor of a warm, shallow sea."*
- **I tap:** "Look around". It opens the Time Window.
- After the first time, the app opens straight to the Time Window, still with a new first sentence for wherever I am.

### 2. Time Window (home screen)
Full details are in `HISTORY_TIME_WINDOW.md`.
- **I see:** an illustrated, 360° view of where I'm standing, drawn over the real terrain, so the hills, valleys and mountains on the horizon are exactly where they really are. It isn't the camera, but it runs on the same AR tracking, so **nothing drifts or swims**: markers stay locked to their real places as I turn and walk.
- **I move the phone around** and the view turns with me, like looking through a window.
- **I swipe down** to slide one layer further back in time. The illustration redraws in that era's style (an engraving for the 1890s, cold watercolour for the Ice Age), with that era's water, sky and big shapes: the ice sheet above me, or the sea over my head when the rock says it was sea. Swipe up to come back. An **era strip** on the right edge shows where I am.
- **Each layer tells its story:** when I arrive in a layer, a 30 to 60 second **layer story** tells me what this exact place was in that era, and points out the finds around me ("the mill dam to the east, the ferry landing behind you…"). Play or read.
- **Markers** are small illustrated vignettes in the real direction and distance of each find in that era, made from the find's own photo, drawing or map. Point at one to see its line and distance. Tap it for the find's story, **Go deeper**, or **Show me** the way there. Spotlight finds glow gold.
- **I look down** and the ground opens into the core column under my feet, with the **overview of where I'm standing**, to play or read. The **Overview** button gives the same thing at any time.
- **Go deeper on anything:** the overview, a layer story or a find opens a focused deep dig on that subject, as chapters, with follow-up chips (*"Who was Samuel Pruett?"*, *"What happened to the mill?"*) built from what the research actually found. It keeps going as far as the sources go, then says so.
- **Camera button:** the live camera replaces the illustration; the markers stay exactly where they were.
- **Map button:** the map view (screen 2b), for walks and routes.
- **Everything fills in live:** markers fade in as the dig finds them.

### 2b. Map view (with the core column)
- **I see:** the map in the top half with my blue dot in the middle. The bottom half is a column of ground layers under the dot, like a cut through the earth. The top layer is labelled **Today**. The column goes all the way down: living memory, the industrial age, settlers, first peoples, the Ice Age, the age of mammals, **the age of dinosaurs**, before the dinosaurs, and the oldest rock on Earth (full list in `HISTORY_LAYERS.md`).
- **It digs live, in front of me.** Within a second the deep layers fill in at the bottom. Then the human layers fill from the top as each source answers, finds rise into their layers with a soft tap, and spotlight seams turn gold. A one-line **dig log** under the map says what it's checking: *"OpenStreetMap: 14 historic features within 300 m · Following 'Pruett Street', named after Samuel Pruett…"*
- **It starts telling me straight away.** As soon as there's one strong find, the narrator tells it while the dig carries on. Stronger finds queue up after it.
- **Spotlight layers:** the 4 to 6 eras with the best stories for this exact spot are thicker and have a gold seam. The dinosaur age is always one of them.
- **I drag the column down** to go back in time. The phone clicks gently as I cross each era, and harder at the big ones (before written records, the ice age, deep time). Push up to come back.
- **As I move through eras:**
  - A headline at the top changes, e.g. *"1890s: This street was a dirt road to the mill."*
  - The map changes: today's map → old maps of the area → ice age (ice sheet and old coastline) → a globe showing where my spot sat on Earth back then, drifting as I go deeper.
  - **Finds** show up as small icons in the layer: buildings, plaques, people, events, fossils, the rock itself.
- Each find has a closeness mark: **● right here**, **◐ on this block**, **○ nearby**.
- **In the dinosaur layer** I see where my spot was on the globe, what it was like (sea, swamp, desert), the nearest dinosaur or sea-reptile fossil with its distance, and the asteroid day: how far my spot was from the impact.
- **Missing pages:** if the rock from an era was worn away here, the column shows a jagged gap. Tapping it tells what erased it.
- **I can tap:**
  - a find → opens the Find card (screen 3)
  - a different spot on the map → digs there instead (the "Back to me" button returns)
  - **Explore here** → a deep audio exploration of this spot (screen 3b)
  - **Walk** → choose a suggested walk or draw my own (screen 4)
  - **Listen** → reads the current layer's headline story aloud
- **Hidden history pins:** small gold markers on the map for nearby spots with a surprising story that most people walk past. Tap one to see its teaser and **Show me** (screen 9).
- **Nearby finds** also sit as small arrows on the edge of the map, pointing the way, with their distance.

### 3. Find card
- **I see:** a sheet sliding up with a title, era and year, closeness mark, a picture if there is one, and a short story (about 3 short paragraphs).
- **I tap:**
  - **Listen** → the story is read aloud
  - **Sources** → where every fact came from (Wikipedia, OpenStreetMap, the geology survey and so on), with links
  - **Swipe down** → back to Dig
- **Share** → makes a 15 to 30 second clip (slow pan over the old photo, map or globe, with the narration and the line as a caption) and a still card. It names the neighbourhood or town, not my exact spot, unless I choose otherwise.
- Every find has the same shape: **the line** (one sentence that stands alone) → **the evidence** (the plaque, record or newspaper, quoted word for word) → **the scene** (exactly what was here, with measurements) → optionally **the frame** (why it happened, from the forces of the time) → **the trace** (what I can still see). The tone is a documentary: plain and exact, never telling me how to feel. See `HISTORY_FINDS_AND_VOICE.md`.

### 3b. Explore here (deep audio exploration of this spot)
- **I tap Explore here** and choose a length: **5, 15 or 30 minutes**.
- **I see:** a full-screen "now playing" view with the core column on the side. Its chapters are listed as layers, and the current one glows. I can tap any chapter to jump to it.
- **What I hear:** it opens on the single most specific thing about this exact spot, then works outward and downward. It moves from the detail to the street, the town, the region and the world of the time, and from today to deep time. Each chapter ties back to where I'm standing ("Look at the slope of the road in front of you…").
- **If I wander:** it notices. If I move more than about 50 m, the next chapter switches to whatever is now closest to me ("You've just stepped onto what was the mill yard…"). The bigger-picture thread carries on, so it still feels like one story.
- **I can tap:** Pause, Skip chapter, **Go deeper** (more on this chapter), **Stop**. It plays with the screen locked, like a walk.

### 4. Walk: suggested or my own
The Walk screen opens on **Suggested walks**, with **Draw my own** as a tab beside it.

#### 4a. Suggested walks
- **I see:** 3 to 5 walk cards near me, best first. Each card has:
  - a title that teases the surprise without giving it away, e.g. *"The creek that built the town"* or *"Where the ice stopped"*
  - a small map of the route
  - the length and time ("2.1 km · 28 min · loop from here")
  - the eras it covers, shown as a thin strip of layer colours
  - one line on why it's worth it: *"Passes a plaque almost nobody reads and the spot where a mammoth tooth was found."*
- **Filters across the top:** time (15 / 30 / 60 min), **From here** or **Worth a short trip** (walks that start somewhere else nearby), and loop or one-way.
- **I tap a card** → it opens the same preview strip as a drawn walk, with **Start the time walk**. I can also tap **Change it** to drag the route and make it my own.
- **How Layr picks them:** it looks for places near me with real, sourced stories that are **not famous**. Places with few Wikipedia page views, OpenStreetMap plaques and historic spots with no Wikipedia article, archaeological sites, fossil finds, and the edges of geological features score highest. It then links them into a walk of the chosen length that goes past as many as possible, with the deepest one at the end. Famous landmarks can be on the route, but they never headline it.
- **If nothing qualifies nearby,** it says so and offers walks a short trip away, or a "ground under you" walk where geology and the ice age carry the stories.

#### 4b. Draw my own
- **I see:** the map full screen with "Draw your walk with one finger."
- **I do:** trace a route. It snaps to paths and streets. I can undo or clear.
- **It shows straight away:** distance and time ("1.6 km · about 22 min"). I can pick a pace: Stroll, Walk or Brisk.
- **Then:** a preview strip of the walk with its layers underneath and the stories marked along it ("9 stories · 5 eras · ends 300 million years ago").
- **I tap:** **Start the time walk**. It takes a few seconds to prepare the audio, then goes to Walking.

### 5. Walking
- **I see:** a big depth gauge showing how far back in time I am, the current era, and "Next story in 180 m". The map shows my route and the story spots.
- **The tour adjusts to where I go.** Layr writes and voices the next few stories just ahead of me rather than all at the start, so it can change course without a gap.
- **Audio:** stories play by themselves when I reach each spot. Between stories, a quiet sound bed for the era (cart wheels, wind over ice, the sea) plays under the voice and fades in and out.
- **In Look mode** the walk is a silent visual tour: the next find's line and panels appear as I reach each spot, with a tap on the wrist or phone, and the map shows where the next one is.
- **Phone in pocket (Listen or Both):** it keeps playing with the screen locked. The Lock Screen shows the era, the current story, and play, pause and skip.
- **I can tap:** Pause, Skip, **Tell me more** (a longer version of the current story), or **End walk**.
- **If I go off the route:** it doesn't nag. It re-plans the rest of the walk from where I am to fit the time I have left, swaps in stories along the new way, and tells me in one line ("New plan: we'll pass the old rail bridge instead"). If I keep going somewhere else, it follows me.
- **If I linger** somewhere for more than a minute, it offers **Go deeper here**, which runs a short Explore here at that spot and then resumes the walk.
- **Wander mode** (an option at the start): no route at all. It tells me about what I'm passing as I go and now and then suggests a turn: "Turn left here, there's something good 200 m away." 

### 6. Walk complete
- **I see:** a plain summary (*"1.6 km. 9 finds. The oldest: the 450-million-year-old limestone under the bridge."*) and a list of every story I heard, each one opening its Find card.
- **I tap:** **Done** → back to Dig. The walk stays in a simple **History** list (screen 7).

### 7. History list
- My past walks and places I dug, newest first. Tap one to see its stories again.

### 8. Power sessions (famous places)
- **When I'm at or near a famous place** that has one (v1: **Mount Vernon** and **Old Town Alexandria**), a banner appears: *"Power session: Mount Vernon · 60 finds · 3 walks"*.
- **I tap it:** a deep dig starts right there on the phone. The first finds arrive in seconds and more keep coming as I explore, as Claude reads letters, survey records and old newspapers for each lead. It shows the session's walks (e.g. 20 / 45 / 90 min), a filling map of finds, and Explore here.
- **What's different:** many more finds, almost all within a few steps; curated walks around threads; primary sources such as letters, diaries, survey drawings and old newspapers read out word for word. Finds carry a small ★ label.
- **What's the same:** the same Dig column, layers, deep time, Find cards, sharing and walking screens.

### 9. Show me: AR pointer to a nearby find
For a strong find that's nearby but not right here.
- **I tap Show me** (on a Time Window marker, a hidden-history pin, a nearby-find arrow, or a Find card). It opens in whichever view I was using: the Time Window illustration, or AR markers mode with the camera.
- **I see:** a marker floating in the exact direction of the site, with its name, its era and the distance ("Pruett's mill dam · 1834 · 240 m"). If it's off screen, an arrow at the edge shows which way to turn. As I turn and walk, the marker stays fixed on the site.
- **I choose how to get there:**
  - **Walk me there:** a walking route on the map, along streets and paths, with a glowing path on the ground in the camera view.
  - **Straight there:** just the bearing and distance, so I pick my own way.
  - **Not now:** back to where I was. It stays as an arrow on the map edge.
- **As I head there, the story goes deeper** (approach mode). It's told in stages by distance, so each stage fits the walk. In Listen mode each stage is narrated; in Look mode it appears as the next panel, pinned under the AR marker or on the map:
  - **Setting off:** the line: one sentence on what it is and why it matters.
  - **On the way:** the evidence and the scene, read as I go: the record, the quote, what stood there and who was there.
  - **Getting close:** the frame: its significance and how it fits the politics, economy and environment of its time. In a deep dig, Claude keeps reading about it in the background while I walk, so this part can include what it just found.
  - **Arriving:** the trace: what to look at, exactly where it is ("The east footing of the dam is in the bank below the willow, two metres to your left").
  - If I turn away, the narration pauses after its current sentence. If I come back to it, it picks up where it stopped.
- **I can tap:** **Tell me now** (play the whole story at once), **Stop guiding**.

---

## A walk from start to finish (example)

1. I open the app at my front door. It says: *"20,000 years ago, a mile of ice sat above this house."*
   (Or I tap **Explore here** for 15 minutes. It starts: "The street you're on is named for Ezra Miller, whose dairy herd grazed this slope until 1954…" Then it widens to why small dairies vanished across the state in the 1950s: refrigerated trucks, new highways, the post-war housing boom that built my street. It ends deep under my feet.)
2. I tap Walk. The top suggestion is *"The creek that built the town"*, a loop to the park and back: **1.6 km, about 22 min**, 9 stories across 5 eras. I tap it, then Start. (Or I switch to Draw my own and trace it myself.)
3. **0 min, my street:** "This street was laid out in 1954 on what had been the Miller dairy farm…" (sound: quiet street).
4. **4 min, the corner church:** "Look right. This church was built in 1911…" Then a story about the town in the 1800s (sound: horses, a bell).
5. **9 min, the creek:** "This creek once powered a sawmill…" Then the people who lived here before European settlers.
   I turn off toward the coffee shop instead of the park. The tour says "New plan: we'll take Mill Road back" and swaps in the story of the old schoolhouse on Mill Road, still 22 minutes in total.
6. **14 min, the park:** the ice age. "The hill in front of you was left by the glacier…" (sound: wind over ice).
7. **19 min, heading home:** fossils found nearby, then deep time: the shallow sea and the drifting continent (sound: water).
8. **22 min, back at my door:** the final find: the rock under my house, its age and how it formed. Then the Walk complete screen.

(The facts in this example are made up for illustration. Real stories come only from sourced facts.)

---

## In v1
- First-open sentence about my exact spot
- **Time Window:** illustrated 360° view over real terrain, held in place by an always-on AR session; swipe through all layers in 9 era styles; a layer story for each era; illustrated markers in real directions; look down for the core column and overview; camera view with the same markers
- **Go deeper** on any story: a focused deep dig delivered as chapters, with follow-up chips and primary sources
- (3D objects of the past come after v1)
- Map view: the full layer column down to the oldest rock, spotlight layers, haptic clicks, era headlines, finds with closeness marks
- The dinosaur layer (where my spot was, what it was like, nearest finds, the asteroid day), the Ice Age layer, and missing pages
- The map changing by era: today, ice age and the drifting globe; old maps where free ones exist (mainly the US)
- Find cards with Listen, Sources and **Share a find** (clip and card, privacy-safe place name)
- Documentary-style writing with an automatic style check (no "imagine", no "amazing", no rhetorical questions)
- **Suggested walks** built around lesser-known history near me (15 / 30 / 60 min, from here or a short trip away), plus hidden history pins on the map
- Drawing a walk with distance, time and pace
- **Explore here:** a 5 / 15 / 30 minute audio exploration of my exact spot that adjusts if I wander
- Time-walk audio tour: automatic stories at each spot, going deeper in time as I walk, with era sound beds
- **Adapts as I go:** re-plans the walk when I leave the route, offers "Go deeper here" when I linger, and has a Wander mode with no route
- Stories built from the narrowest local detail out to the bigger picture of the time, with sources for every fact
- Open-source AI voice (Kokoro) generated on the phone; Apple's built-in voice as a backup
- **Listen, Look or Both** for everything: narrated, silent visual stories with panels over archival images, or both with captions
- Locked-screen playback with Lock Screen controls
- **Live dig:** filling column, dig log, narration that starts with the first strong find
- **Show me:** AR pointer to nearby finds with direction and distance, Walk me there or Straight there, and approach mode that goes deeper as I get closer
- Walk complete summary and a simple history list
- Story writing and deep reading by **Claude** (Mike's API key), streamed so narration starts within seconds; plain-text fallback offline
- Live research engine on the phone: precision rings, lead-following, claim checking, scoring (see `HISTORY_RESEARCH_ENGINE.md`)
- **Power sessions for Mount Vernon and Old Town Alexandria**, researched and reviewed in advance

## Deferred (after v1)
- **Then and now:** old photos faded over the live camera
- **Cabinet of core samples** (sharing single finds is in v1)
- Dynamic Island / Live Activity depth gauge (Lock Screen controls are in v1)
- Suggested walks curated by people or locals, and walks in places I've never been ("plan a walk for my trip to York")
- AR views of the past (Unity, Unreal and Blender come in here, not in v1)
- Accounts, sharing walks with friends, user-submitted stories
- Offline download of whole areas
- Android, recorded human narration, other languages
- Old newspaper, survey and fire-insurance-map details in **live** research. They're used in power sessions from v1, but are too slow for the phone.
- More power sessions, and contributions from local experts
- More expressive voices and multiple narrators (testing them is in the plan's Week 0)

## Needs checking on your phone
- **Claude API key:** typed into the app's settings once, kept in the iPhone Keychain. Haiku 5.5 reads and extracts, Sonnet 5.5 writes, and Opus 5.5 only plans deep digs and walks. Each use costs a little on Mike's API account; settings show a running total and a monthly cap.
- The Mac is only for installing the app on the phone, with Xcode 26 (free). Everything else happens on the phone.
