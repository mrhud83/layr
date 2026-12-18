# Layr History v1: a storyteller for wherever you are

**One idea:** every time you open the app, it tells you an incredible, true story from the place you're standing. It isn't a list of facts. It's a story with real people, something at stake, and a turn you didn't see coming, the kind that changes how you see the street, the river or the ground under you. Choose an era if you want, or let it surprise you.

Everything else from earlier designs (the Time Window, walks, the dig column, AR, power sessions, sharing) is an **extra** for later. It's kept in `HISTORY_EXTRAS_SPEC.md` and the other `HISTORY_*` docs.

**Status: waiting for Mike's okay. No build work until then.**

---

## 1. What makes a story worth telling

Layr only tells a story if it passes the **story test**. Facts are raw material; the story is the product.

| The story has… | Means | Not enough on its own |
|---|---|---|
| **Someone at the centre** | A real person (or people, or an animal) we follow, ideally named | "The town grew" |
| **Something at stake** | A choice, a danger, a conflict, a mystery, a bet | "A mill was built" |
| **A turn** | The moment it goes somewhere you didn't expect | Things going as planned |
| **A consequence** | What it changed, ideally something you can still see or feel here, or a new way of seeing the world | "And that was that" |
| **Truth** | Every event is in the sources. Where sources disagree or go silent, the story says so | Legend presented as fact |
| **A tie to here** | It happened here, or nearby, or it's why this place is the way it is. The distance is always stated | A great story with no link to where you are |

**Wildness wins.** Between two stories that pass, Layr tells the one that's more surprising: the stranger turn, the bigger consequence, the less-known people. The famous story everyone already knows only goes first if it has a twist nobody knows.

### The quality bar: an example to aim for
In August 1939, five young Black men walked into the new public library on Queen Street in Alexandria, each asked for a library card, were refused, then each took a book from the shelves and sat down to read. They'd been sent by a 26-year-old local lawyer, Samuel Tucker, who had planned it as a legal test. Police arrested them. Over 20 years before the lunch-counter sit-ins, it was one of the first organized sit-ins in the country, and it happened in a building you can still walk into.

*(A real story the app should be able to find in Old Town. The details are from memory and must be checked against sources before use; the point is the shape: real people, stakes, a turn, a consequence, and a place you can stand in.)*

---

## 2. How a story is told

Still the documentary voice from `HISTORY_FINDS_AND_VOICE.md`: plain, exact and never telling you how to feel. Ken Burns is a storyteller; the drama comes from what happened, not from adjectives. The shape:

1. **Cold open:** drop straight into a moment. *"On the morning of August 21, 1939, five young men walked up the steps of the new library on Queen Street."*
2. **Who:** the people, and what they wanted.
3. **The stakes:** what could go wrong, and what it would cost them.
4. **The turn:** what happened that nobody expected.
5. **The outcome:** how it ended, in their own words where a source quotes them.
6. **The reveal:** why it matters here and now. What it changed, what's still here to see, how it changes the way you look at this place. Stated plainly, then silence.

**Length:** about **4 minutes** by default. A **Short** option (about 90 seconds) and **Long** (8 to 10 minutes, more people, more primary sources) are in settings.

**Primary voices:** where letters, diaries, court records or newspapers quote the people involved, their words are read out as quotes.

---

## 3. The screens

### 3.1 Open the app: a story is waiting
- **I see:** one story, ready. Its title, its era and year, how far away it happened (*"Queen Street · 1939 · 600 m from here"*), and a one-line opening that pulls me in, without giving away the turn.
- **Underneath:** a big **Play** button and **Read**.
- **Era chips** run along the top: **Surprise me** (selected by default) · Living memory · 1800s · Colonial · First peoples · Ice Age · Dinosaurs · Deep time. The eras adapt to the region. Tapping one swaps in the best story from that era. Each chip shows a dot if it has stories ready nearby.
- **Every open is a new story.** It never repeats one I've heard, unless I ask.

### 3.2 Listening or reading
- **Play:** the story is narrated (Kokoro voice) with a quiet era sound bed. The screen shows the title, a slow pan over an archival image (a photo, map, drawing or record) where one exists, and captions. It keeps playing with the screen locked, with Lock Screen controls.
- **Read:** the same story as text, set beautifully, with the images in place and quotes set as quotes. Sources at the bottom.
- I can switch between them mid-story and it carries on from the same point.

### 3.3 When the story ends
Three choices:
- **Another story:** the next one, by the same era choice or a surprise.
- **Go deeper:** the rest of this story. What happened to the people afterwards, what came before, the bigger forces. Delivered as chapters, with follow-up chips built from what the research actually found (*"What happened to Samuel Tucker?"*, *"What did the newspapers say?"*). It stops when the sources run out, and says so.
- **Where it happened:** a small map with the spot, and the distance. (Directions are an extra.)
- Plus **Sources**: every claim's source, one tap away.

### 3.4 My stories
- Every story I've heard, newest first, with where I was. Tap to hear or read again.
- Stories I starred go to the top.

### 3.5 Settings
- Story length (Short / Standard / Long), voice, sound beds on or off.
- How far to look: **Close** (walking distance, about 2 km), **Around here** (default, the town or area, about 10 km), **The region** (when I want the best story within reach). The distance of every story is always stated.
- Claude API key (kept in the Keychain), the running cost and a monthly cap.

---

## 4. The story hunt (under the hood)

The research engine (`HISTORY_RESEARCH_ENGINE.md`) still does the gathering, but it hunts for **stories**, not facts.

1. **Gather** (Haiku 5.5 and the phone): nearby sources from the precision rings, widened to the chosen distance: Wikipedia, Wikidata, OpenStreetMap, heritage records, fossil and geology databases, and in deeper digs, newspapers, letters and survey records.
2. **Spot story seeds** (Haiku 5.5): passages with a person, an event, conflict or surprise. *"Arrested for sitting in the library"*, *"the ferry sank"*, *"the dam broke"*, *"the trial"*, *"the escape"*, *"the hoax"*, *"the bones turned out to be"*.
3. **Pick and plan** (Opus 5.5): score the seeds on the story test, choose the best per era, then chase the leads that make the story complete: who the people were, what happened next, first-hand quotes. It produces a **beat sheet**: the six story beats, each with its sources.
4. **Write** (Sonnet 5.5): the script from the beat sheet, in the documentary voice, streamed so narration starts within seconds. The style check and fact check from the story engine doc run on every script.
5. **Keep a shelf ready:** the hardest part of a great story is the research, which can take a minute or two. So Layr keeps **3 to 5 finished stories ready per era** for the current area. It refills in the background after each story, and when I arrive in a new area (iOS significant location change). Opening the app is then instant.
6. **First ever open, in a new place:** the first story takes up to about a minute. The screen says plainly what it's doing (*"Reading about Queen Street… found a court record from 1939…"*), and the story starts the moment its opening is written.

**If the area is thin:** Layr widens the distance and says so (*"The best story near you happened 14 km away, on the same river"*), or tells a deep-time story from the rock and fossils under you, which exist everywhere.

---

## 5. In v1

- Open to a ready story, every time, never repeated
- Era chips with **Surprise me**
- Play (Kokoro voice, sound bed, archival images, captions, Lock Screen) or Read
- Another story, Go deeper (chapters and follow-up chips), Where it happened (small map), Sources
- My stories, with stars
- The story hunt: Haiku gathers and spots seeds, Opus picks and plans, Sonnet writes; story test, style and fact checks
- A story shelf kept ready in the background
- Settings: length, voice, distance, API key, cost cap

## 6. Extras (after v1)
Everything in `HISTORY_EXTRAS_SPEC.md`: the Time Window, the dig column and layers, walks and Explore here, the AR pointer and Show me, power sessions, sharing, and 3D illustrations.

## 7. What's needed
- **The Mac** with Xcode 26 (free), only to install the app on the iPhone.
- **Mike's Claude API key**, typed into the app once.
- **Phase 0 test:** can the story hunt find a story that passes the test, at the 10 gold-set places (including Old Town and Mount Vernon), within the default distance? Mike rates each one: *would you tell this to a friend?*
