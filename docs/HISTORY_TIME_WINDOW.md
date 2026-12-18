# Layr History: the Time Window

> **Status (2026-12-18):** v1 is now a storytelling app; see `HISTORY_V1_SPEC.md`. This doc describes an extra for after v1.

The app's main view: a **window into the past that you look around in by moving your phone.** It shows an **illustrated view of the real land around you, drawn in the style of each era**, with the stories of that era placed exactly where they happened. Swipe to slide further back in time. Turn to find where the stories are. Look down for the story of the ground you're standing on. Any story can be followed deeper.

**Priorities for v1:** (1) it holds still as accurately as AR, (2) the illustration overlay for each era, (3) a story for each layer, and (4) a deeper dive into any story. 3D objects of the past (buildings, animals) come later.

---

## 1. What you see and do

| Gesture | What happens |
|---|---|
| **Move the phone around** | The view turns with you, all the way round, up and down, locked to the real world (section 2). |
| **Swipe down / up** | Slide one layer further back in time, or forward toward today. The illustration redraws in that era's style and the **layer story** begins (section 4). |
| **Point at a marker** | Its line and distance appear: *"Pruett's mill dam · 1834 · 240 m"*. |
| **Tap a marker** | Opens that **find's story**: Play or Read, **Go deeper**, or **Show me** the way there. |
| **Look down** | The ground opens into the core column under your feet, with the **overview of where you're standing**. |
| **Overview button** | The same overview any time, without looking down. |
| **Camera button** | Shows the live camera instead of the illustration. Markers stay exactly where they are (section 5). |
| **Map button** | The map view, for walks and routes. |

A thin **era strip** runs down the right edge, showing the layers as coloured bands. The current layer is lit, spotlight layers have a gold seam, and a tick marks layers that have stories in the direction you're facing. Tap a band to jump to it.

---

## 2. Accurate as AR: things stay in place

The Time Window **runs on the same tracking as AR, even when you can't see the camera.**

- **An ARKit session is always running** underneath. The illustration is drawn from the camera's exact pose, and only the camera image is hidden. ARKit's visual-inertial tracking holds orientation and position to within centimetres and fractions of a degree, so the view doesn't drift, swim or jitter as you move.
- **Layr's principle applies:** GPS and the compass are used to *find* where things are, then *holding* them in place is left to ARKit. Each marker becomes an anchor in the AR session. Once placed it's never moved by GPS noise again, only refined if a much better fix comes in.
- **Pointing in the true direction:**
  1. **Geo tracking** (ARKit location anchors) where Apple supports it, mostly larger cities, which likely includes the DC area (to confirm in Phase 0). This gives sub-metre, few-degree accuracy.
  2. Elsewhere, world tracking aligned to gravity and compass heading, with heading smoothed over time.
  3. **Skyline lock** (Phase 0 experiment): the camera's view of the horizon is matched against the skyline computed from elevation data, which corrects the heading automatically where there are hills or buildings.
  4. **Manual nudge:** one sideways drag lines up a visible landmark. It's saved for that spot.
- **The illustration and the camera share one pose**, so switching between them changes nothing about where things are.

---

## 3. The illustration overlay

Each era gets an **illustrated rendering of the real land around you**, drawn from elevation data and map data, not 3D models.

### What's drawn
- **The real skyline and terrain.** Hills, ridges, valleys and mountains, from the free AWS Terrain Tiles, drawn as layered illustrated bands that recede into the distance, like a landscape print. The near ground is drawn at your feet; far ridges sit faint and high on the horizon. They line up exactly with the real ones.
- **Water and shorelines** for that era: today's rivers and coasts, the lower Ice Age sea level, the ancient sea where the rock says there was one.
- **The sky** of the era, and the sun at its real position for the time of day.
- **Era-specific big shapes, from data only:**
  - **Ice Age:** if your spot was under ice, a white horizon of ice above you, with its reconstructed height; otherwise the ice front on the horizon if it was within view.
  - **Ancient seas:** a water surface above you and light from above when your spot was under the sea.
  - **Deep time:** today's skyline fades to a faint dotted line labelled *"today's hills"*, because those mountains didn't exist yet. The era's colours and atmosphere carry the scene.
- **Finds as illustrated markers:** each marker is a small illustrated vignette in the era's style, made from the find's own picture where there is one (a photo, a survey drawing, a map fragment, a fossil specimen) filtered into the era's look, or else an icon of what it was.

### Styles by era

| Layer | Style |
|---|---|
| Living memory | Clean linework, muted colour |
| The industrial age | Engraving: cross-hatching, sepia |
| Settlers and empires | Woodcut, earth tones |
| First peoples | Soft natural painting |
| The Ice Age | Cold watercolour |
| The age of mammals | Naturalist plate |
| The age of dinosaurs | Scientific paleo-art palette |
| Before the dinosaurs | Old copperplate engraving |
| Deep origins | Sparse, high-contrast |

Built with stylized shaders (ink outlines, hatching, paper grain, a palette per era) in RealityKit. The same shaders filter the find images so everything belongs to one picture.

### Honesty
A small corner label says *"Illustrated from elevation and records"*. The terrain and markers are real positions; the style is interpretation. No buildings or creatures are invented in v1.

### Later: 3D objects
Buildings, ships, animals and plants placed from the records (the mill, the ice-age mammoth) come in a later phase, using Blender-made kits. Section 8 in the previous version of this doc (git history) has the full idea.

---

## 4. A story for every layer

Stories come at three levels, and every one of them can go deeper.

| Level | When | What it is |
|---|---|---|
| **Overview of this spot** | Look down, or the Overview button | The spot across all eras: the narrowest find first, then down through the spotlight layers to the rock. About 1 to 2 minutes. |
| **Layer story** | Each time you swipe into a layer | **What this exact place was in this era**, in 30 to 60 seconds: the land, who was here, what was happening, and which of the era's finds are around you ("Three things from this time are around you: the mill dam to the east, the ferry landing behind you, and…"). It's built from that layer's spotlight finds and the walk or session's thread. It turns the markers into one picture of the era. |
| **Find story** | Tap a marker | The find itself: the line, the evidence, the scene, the frame, the trace (see `HISTORY_FINDS_AND_VOICE.md`). |

- **Play or Read** applies to all three, following the Listen / Look / Both setting.
- **Swiping mid-story** stops at the end of the current sentence and starts the next layer's story. A **Resume** chip remembers where you were.
- **Quiet layers** (with little at this spot) get a short layer story focused on the deep-time or regional picture, and say so plainly.

---

## 5. Camera view (AR markers)

The camera button shows the live camera instead of the illustration.
- The **same markers, in the same places**, over the real view. Nothing moves, because it's the same AR session and pose.
- **Swiping still changes era**, which changes which markers are shown and which layer story plays.
- **Show me** works the same here, with a glowing path on the ground for Walk me there.

---

## 6. Going deeper into any story

Every story (overview, layer story or find) has **Go deeper**. This is where the app becomes bottomless for curious people.

- **What happens:** a focused **deep dig on that one subject**. Opus 5.5 plans the leads (the people involved, what came before and after, the wider forces, primary sources); Haiku 5.5 reads them on the approved source sites; Sonnet 5.5 writes the results.
- **It arrives as chapters**, each one a few minutes long and following the same documentary rules. The first chapter starts within seconds while the rest are still being researched.
- **Follow-up chips** after each chapter, generated from the leads that were actually found: *"Who was Samuel Pruett?"* · *"What happened to the mill?"* · *"Why was the town built here?"* · *"Read the 1834 deed"*. Each chip is another Go deeper. You can follow a thread as far as the sources go.
- **Primary sources** are offered to open in full: letters, records, newspaper pages, survey drawings.
- **It stops honestly:** when the sources run out, it says so ("That's everything the records we can reach say about the mill"), rather than padding.
- **It stays tied to the place:** chapters keep pointing back to what's around you, and new places mentioned (where Pruett's house stood) become new markers in the window.
- **Saved:** everything dug up is cached and added to the spot's finds, so the next visit, and the overview, are richer.

---

## 7. Practical notes
- **Performance:** a 30 fps cap and terrain level of detail. Neighbouring eras' styles are kept ready so swiping is instant.
- **Battery:** the view dims and lowers its frame rate when the phone is still. In Listen mode in a pocket, it stops rendering, but the AR session keeps markers anchored while it can.
- **Live:** markers fade into the window, with a soft tap, as the dig finds them. Layer stories update if a stronger find lands.
- **Offline:** terrain, finds and stories for this spot are cached.

---

## 8. In v1 and later

| In v1 | Later |
|---|---|
| Time Window on an always-on ARKit session; geo tracking where available, heading smoothing, manual nudge | Skyline lock as a default, if the Phase 0 experiment works |
| Illustrated terrain, water, sky and era shapes (ice, seas) in 9 styles | 3D objects from records: buildings, ships, animals, plants |
| Illustrated find markers made from the finds' own images | Hand-painted backdrops for power sessions |
| Overview, layer stories, find stories: play or read | Sound positioned in 3D |
| **Go deeper** on any story: chapters, follow-up chips, primary sources, honest ending | Free questions about any story ("Ask about this") |
| Camera view with the same markers | Historic maps draped onto the terrain |
