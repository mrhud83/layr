# Layr History: experience design

> **Status (2026-12-18):** v1 is now a storytelling app; see `HISTORY_V1_SPEC.md`. This doc describes an extra for after v1.

Companion to `HISTORY_PROTOTYPE_PLAN.md`. That plan covers how to build it. This one covers what it should feel like, and which moments should make people say "wait, *here*?"

---

## 1. The big idea: take a core sample of where you stand

Geologists learn the history of a spot by drilling straight down and pulling up a **core sample**: a column of layers, newest on top and oldest at the bottom. That is exactly Mike's idea, and it gives the app one image to build everything around.

> **You are standing on top of a column of time. Pull it up and look.**

- **Down means back.** One gesture runs the whole app: drag down to dig into the past, push up to come back.
- **The place stays still and time moves.** Your dot never moves. The map, the ground, the coastline, even the continent change underneath it. Keeping the spot fixed is what makes the history feel like it is *about you*.
- **The bottom layer is real.** The deepest band is the actual rock under your feet (Macrostrat), in its real colour and with its real name and age. The fantasy has a true floor.

Every other feature hangs off this metaphor: a walk is a trench, your collection is a drawer of core samples, and a story is a find in a layer.

---

## 2. The wow moments, in the order a person meets them

### 2.1 The first sentence (first 5 seconds)
Before any map, tutorial or sign-in, the app takes your location and shows one true, specific, astonishing line:

> *"Right where you're standing, 20,000 years ago, there was a mile of ice above your head."*
>
> *"300 million years ago, this exact spot was the floor of a warm, shallow sea just south of the equator."*

Deep-time content exists for every coordinate on Earth, so this always works, even on the dullest street. It's the hook. Below it: **"Dig deeper ↓"**.

### 2.2 The dig (the signature interaction)
- The screen shows a cutaway of the ground under your dot: a tall column of strata.
- Drag down and the column scrolls through the eras. Each boundary gives a **haptic click**, like a tooth of a gear, and heavier clicks mark big transitions (written history → prehistory → ice age → deep time).
- As each layer passes the "now line", three things change together:
  1. **The headline** ("1890s — The street is a dirt road to the mill").
  2. **The map** changes to that era (see 2.3).
  3. **The finds** in that layer appear as small objects embedded in the band: a building, a plaque, a fossil, a person. Tap one to open it.
- **Layer thickness follows content, not years.** A linear scale would make the last 200 years invisible. Each band gets height by how much there is to see there, with year ticks along the side, so the column is honest about time but every layer is easy to explore.

### 2.3 The map transforms beneath your dot
This is the most visual wow and it uses only free data:

| Layer | What the map becomes |
|---|---|
| Today | Normal Apple map |
| 1880s–1950s | Historical USGS topo map of the area, cross-fading in. Roads that no longer exist, old shorelines, farms where suburbs now stand |
| Ice age (~20,000 years ago) | The ice sheet slides in from the north and covers your dot (ice-sheet outlines from published reconstructions). Sea level drops ~120 m and coastlines move out |
| Deep time (millions of years) | The map pulls back to a globe. The continents drift (GPlates) while **your dot rides along on them**, ending up in an ocean, a swamp, or next to the equator |

Watching your own location sail across a moving globe is the screenshot people will share.

### 2.4 Honest "how close?"
Data isn't equally precise, and pretending otherwise ruins trust. Every find carries a **closeness mark**:

- ● **Right here** (within ~30 m), e.g. a plaque, a building, the rock
- ◐ **On this block** (within ~300 m)
- ○ **Nearby** (in this neighbourhood or town)

The finds that are right here glow and sit dead centre in the column. Nearby ones sit faded at the edges. The column becomes a picture of how much history this exact spot holds, which makes people want to move a few steps and take another core.

### 2.5 "Then and now" (stretch: big wow, more work)
For finds that have an old photo (Wikimedia Commons, Library of Congress), a **Stand here** button guides you to where the photographer stood. Hold the phone up and the old photo fades over the live camera, and a slider blends between 1910 and now. It's the most emotional moment in the app, but it depends on photo coverage, so it comes after the core prototype.

### 2.6 The time walk (the audio tour, redesigned around the metaphor)
Drawing a walk is **digging a trench**: a dig along a line instead of one hole.

- Draw the route with a finger. The app says how long it takes ("24 min walk") and shows a preview strip: the walk laid out left to right, with its layers underneath like a trench wall, and the stories as finds embedded in it.
- **The walk travels back in time.** The tour starts in the present and goes deeper as you walk, ending on the deep-time reveal at the last stop. Local stories that are tied to a spot play when you reach it, whatever their era. The overall arc still goes deeper.
- **Era soundscapes.** Under the narration a soft ambient bed changes with the era: horses and cart wheels, wind over ice, the hush of a shallow sea (free CC0 sounds). It's cheap to make and turns a voice reading Wikipedia into an *experience*.
- **Pocket-first.** On the Lock Screen and Dynamic Island: the current era, a thin depth gauge, and "next find in 180 m". One tap for "Tell me more".
- **The finale.** At the last stop: a plain fact such as "This walk covered 1.6 kilometres. The oldest rock under it is 450 million years old." Then the deepest story.

### 2.7 Your cabinet of core samples
Every place you dig and every walk you take is saved as a **specimen**: a slim, beautiful core sample with its place name, date and the finds you heard. They line up in a wooden cabinet drawer.

- Tap one to dig it again.
- **Share** turns it into a tall image card (the strata column, the first-sentence fact and the place) that fits Stories and Messages. That's the organic growth loop: "I'm standing on a 300-million-year-old coral reef 🪸" with a picture of the column.

---

## 3. The screens

```
1. Reveal        First sentence about your spot → "Dig deeper ↓"
2. Dig           Map on top (½), core column below (½); drag the column
3. Find card     Bottom sheet: title, era, closeness mark, 3-paragraph story,
                 image, "Listen", "Stand here" (if photo), Sources
4. Walk          Draw on map → trench preview → "Start the time walk"
5. Walking       Big depth gauge + era + next find; Lock Screen Live Activity
6. Cabinet       Drawer of your core samples; share card
```

The whole app is about 6 screens. The dig screen is where the design work goes.

### Visual language
- **Earth, not tech.** Strata colours (sand, ochre, clay, slate, basalt) on a warm off-white (day) or deep soil-brown (night). No neon.
- **Serif for history, sans for UI.** A characterful serif for headlines and stories (New York, built into iOS, free), SF for controls.
- **Era-tinted map.** Each era's map is tinted in its stratum's colour, so the map and the column always visibly match.
- **Motion with weight.** The column has inertia and settles into a layer with a soft spring. Nothing snaps or bounces playfully, because this is the ground.

### Tone of voice
Superseded by `HISTORY_FINDS_AND_VOICE.md`: Ken Burns and nature-documentary plainness. The fact carries the wonder, with no telling the listener how to feel.

---

## 4. What goes in the first prototype

Ranked by wow per unit of effort:

| # | Feature | Wow | Effort | Prototype? |
|---|---|---|---|---|
| 1 | First sentence (deep time at your exact spot) | ★★★ | Low | **Yes** |
| 2 | The dig: core column, drag, haptic layer clicks | ★★★ | Medium | **Yes**: this is the product |
| 3 | Finds in layers with closeness marks | ★★ | Medium | **Yes** |
| 4 | Map morph: today → historic topo → ice sheet → drifting globe | ★★★ | Medium-high | **Yes**, start with today + ice + globe, add historic maps if time allows |
| 5 | Time walk audio tour with the deeper-as-you-walk arc | ★★★ | High | **Yes**, the second half of the prototype |
| 6 | Era soundscapes | ★★ | Low | **Yes**: cheap, big lift |
| 7 | Lock Screen / Dynamic Island Live Activity | ★★ | Medium | Basic version |
| 8 | Cabinet + share card | ★★ | Medium | Later (after the prototype proves the core) |
| 9 | Then and now photo overlay | ★★★ | High | Later |

---

## 5. How we'll know it delights

Test with 5 people who didn't build it, at their own homes, with no explanation:

- **The first sentence lands.** They say something out loud ("no way", "really?") within 10 seconds.
- **They dig without being told how.** They discover pulling down by themselves within 30 seconds.
- **They move.** They walk somewhere and dig again without being asked. This is the strongest signal.
- **They want to show someone.** They ask how to share, or turn the phone to the person next to them.
- **They trust it.** Asked "is that true?", they can tap through to a source.

---

## 6. Decisions to make together

1. **Is the core sample the metaphor?** (Recommended: it fits "Layr", it's unique, and it makes the deep-time content shine.) The alternative is a timeline slider, which is simpler but generic.
2. **Should the walk always go back in time,** or follow the place's order? Recommended: the arc goes deeper overall, and spot-tied stories play on arrival.
3. **How deep do we go?** Stopping at human history makes the app weaker in plain suburbs. Recommended: keep deep time, since it's the guaranteed wow.
4. **Name.** "Layr History" is a working name. The metaphor suggests names like *Core*, *Strata*, *Underfoot* and *Bedrock*, so check them for availability.
