# Layr History v1: a storyteller for wherever you are

**One idea:** you open the app and it tells you **the most incredible thing that happened right where you are**, in this very narrow area, not the town or the region. *"Right here, on this spot…"* True, surprising, and something you'd be dying to tell someone, because it changes the way you see the place. Then the next most incredible thing, and the next. Choose an era if you want, or let it surprise you.

Everything else from earlier designs (the Time Window, walks, the dig column, AR, power sessions, sharing) is an **extra** for later. It's kept in `HISTORY_EXTRAS_SPEC.md` and the other `HISTORY_*` docs.

**Status: waiting for Mike's okay. No build work until then.**

---

## 1. The bar: only powerful stories belong

**The main criterion is how powerful the story is.** Is it mind-blowing, fascinating, or deeply moving? If not, it doesn't belong in the app: not as the main story, not as a wild fact, not anywhere.

Every candidate gets a **power score** from 1 to 5:

| Score | Means | In the app? |
|---|---|---|
| **5** | Mind-blowing or deeply moving. You'd remember it in a year and you'd be dying to tell someone | Yes: these lead |
| **4** | Genuinely fascinating; it changes how you see the place | Yes |
| **3** | Interesting | **No** |
| **1–2** | Trivia, dates, "the building was built in…" | **No** |

**Only 4s and 5s are ever shown.** Fewer, better: a spot with one 5 and two 4s shows exactly that. If nothing close by reaches 4, Layr looks further out and says so honestly. It never lowers the bar to fill the screen.

**Also required** of everything shown:
- **True:** every claim in the sources, with doubts said out loud.
- **Tied to here:** it happened on this spot or nearby, or it's why this place is the way it is. The distance is always stated.

**Ranking among the 4s and 5s:** power first. Then closeness (*right here* beats *1 km away* when power is equal), then how little-known it is to people who live there. Closeness can't lift a weak story over the bar.

### What gets a story there
A story can be any of these, and the best ones combine them:

| Kind | Example of the shape (illustrative) |
|---|---|
| **The people who lived here first** | The Native people who lived on this exact ground: their names for it, how they lived here through the seasons, and what happened to them, told from the records and in their own words where they exist |
| **Someone who grew up here** | A famous (or forgotten) person who lived on this street or went to the school on the corner, and the incredible thing that happened to them *here* |
| **What ruled this spot** | The animals that lived on this exact patch of ground: the dinosaurs or sea reptiles in the rock under you, the mammoths of the Ice Age, said honestly (*"found 4 km away, in the same rock that's under your feet"*). See `HISTORY_LAYERS.md` for how this stays true to the spot |
| **A human drama:** people, stakes, a turn | Five young men sit down in a whites-only library and refuse to leave |
| **A revelation about the land** | The quiet hill in the park is a 19th-century rubbish dump; the creek once ran the other way; you're standing where the coastline was |
| **A hidden layer** | The street follows the line of a trail older than the town; the car park is a filled-in canal; a river runs in a pipe under the road |
| **A scale shock** | The ice above your house was taller than any building on Earth today |
| **A strange chain of cause and effect** | A war on another continent is why this neighbourhood's streets have these names |
| **A mystery or near-miss** | The town was nearly somewhere else; the thing everyone believes about the place is wrong, and here's what really happened |
| **Deep time made personal** | The stone in the church wall is the sea floor of an ocean that no longer exists |


### The quality bar: one example to aim for
In August 1939, five young Black men walked into the new public library on Queen Street in Alexandria, each asked for a library card, were refused, then each took a book from the shelves and sat down to read. They'd been sent by a 26-year-old local lawyer, Samuel Tucker, who had planned it as a legal test. Police arrested them. Over 20 years before the lunch-counter sit-ins, it was one of the first organized sit-ins in the country, and it happened in a building you can still walk into.

*(A real story the app should be able to find in Old Town. The details are from memory and must be checked against sources before use; the point is the shape: real people, stakes, a turn, a consequence, and a place you can stand in.)*

---

## 2. How a story is told

The documentary voice from `HISTORY_FINDS_AND_VOICE.md`: plain, exact and never telling you how to feel. The surprise comes from what's true, not from adjectives. Each story uses the shape that suits it:

- **Human dramas:** a cold open in the moment, the people and what they wanted, the stakes, the turn, the outcome (in their own words where a source quotes them), and why it matters here.
- **Revelations and hidden layers:** start with what you can see ("The hill behind the playground is twelve metres high"), then the evidence, piece by piece, then what it really is, then how the place got that way.
- **Scale shocks and deep time:** make the scale concrete against what's in front of you, then how we know, then what it means for this spot.

Every story ends the same way: **what it changes about how you see this place**, stated plainly, then a moment of silence.

**Length:** about **3 minutes** by default; **Short** (about 60 seconds) and **Long** (8 to 10 minutes) in settings.

**Primary voices:** where letters, records or newspapers quote the people involved, their words are read as quotes.

---

## 3. The screens

### 3.1 Open the app: the most interesting thing about where you are
- **The very first time** I open it in a place (including at home), I'm greeted by **the single most interesting thing Layr can find about it**: its number one story. The title, how far away it is (*"Under your street · 600 m"*, or *"Right here"*), and one opening line that makes me want to hear the rest, without giving it away.
- A big **Play** button and **Read**.
- **Every time after that,** the next best story about where I am, never one I've heard. At home that works through the place's best stories in order; when I travel, the new place's number one comes first.
- **Era chips** along the top: **Surprise me** (default) · Living memory · 1800s · Colonial · First peoples · Ice Age · Dinosaurs · Deep time. They adapt to the region. Tapping one swaps in the best story from that era.

### 3.1b Wild facts about this spot
Below the story, a scrolling list of **wild facts**: quick, one- or two-sentence hits about this same narrow area, each one true, sourced and surprising.
- Each shows its **era**, **how close** (*"Right here"*, *"80 m"*, *"on this block"*) and a small source mark. For example (illustrative): *"The hill behind the school is made of the rubble from the 1910s demolition of the old market. · 1910s · 150 m"*
- **Tap one** to see its source and a short paragraph. If there's more to it, a **Tell me the whole story** button turns it into a full story.
- They come from the same story hunt: seeds that score **4 or 5 for power** but don't need three minutes. Nothing below that appears, so a spot's list may be short. The list grows as the hunt finds more, with a soft tap when a new one arrives.
- The era chips filter the list too. Facts I've seen are marked, and new ones go to the top.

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
- **How narrow:** stories are about **right here** first: within about 100 m. Only if nothing great is that close does Layr look further, step by step (this block, this neighbourhood, this town), and it always says how far (*"This happened 300 m from where you're standing"*). A setting can widen the default if I want the best story in the whole area.
- Claude API key (kept in the Keychain), the running cost and a monthly cap.

---

## 4. The story hunt (under the hood)

The research engine (`HISTORY_RESEARCH_ENGINE.md`) still does the gathering, but it hunts for **stories**, not facts.

1. **Gather** (Haiku 5.5 and the phone): sources from the precision rings, starting at about 100 m and widening only until a story passes: Wikipedia, Wikidata, OpenStreetMap, heritage records, fossil and geology databases, and in deeper digs, newspapers, letters and survey records.
2. **Spot story seeds** (Haiku 5.5): anything that could make someone see the place differently. A human event (*"arrested for sitting in the library"*, *"the ferry sank"*), a hidden layer (*"built on the filled-in canal"*, *"the stream was put in a culvert in 1910"*), a land revelation (*"the hill is a former landfill"*), a scale or deep-time fact, a surprising cause.
3. **Pick and plan** (Opus 5.5): give each seed its **power score** (section 1), drop everything below 4, rank the rest, keep a ranked list for the place and the best per era, then chase the leads that make the story complete: who the people were, what happened next, first-hand quotes. It produces a **beat sheet** in the shape that suits the story (section 2), each beat with its sources.
4. **Write** (Sonnet 5.5): each wild fact as one or two plain sentences with its source, and each story's script from the beat sheet, in the documentary voice, streamed so narration starts within seconds. The style check and fact check from the story engine doc run on every script.
5. **Keep a shelf ready:** the hardest part of a great story is the research, which can take a minute or two. So Layr keeps **3 to 5 finished stories ready per era** for the current area. It refills in the background after each story, and when I arrive in a new area (iOS significant location change). Opening the app is then instant.
6. **First ever open, in a new place:** the first story takes up to about a minute. The screen says plainly what it's doing (*"Reading about Queen Street… found a court record from 1939…"*), and the story starts the moment its opening is written.

**Care with hard histories:** the story of the Native people who lived on a spot is often a story of displacement and loss. It's told plainly and from the evidence: the nation's own name and its own published history where it exists (Native Land Digital, tribal sources), treaties and records, archaeology. It's never told as a curiosity, and never as if they only existed in the past.

**If the spot is thin:** Layr widens step by step and says so (*"The most remarkable story near you happened 1.4 km away, on the same creek"*), or tells the deep-time story of the rock and fossils under your feet, which exists for every spot on Earth.

---

## 5. In v1

- Open to the place's number one story, then the next best each time, never repeated
- **Wild facts list** under the story: quick, sourced one-liners about the same narrow area, filterable by era, each expandable into a full story
- Era chips with **Surprise me**
- Play (Kokoro voice, sound bed, archival images, captions, Lock Screen) or Read
- Another story, Go deeper (chapters and follow-up chips), Where it happened (small map), Sources
- My stories, with stars
- The story hunt: Haiku gathers and spots seeds, Opus ranks and plans, Sonnet writes; style and fact checks
- A story shelf kept ready in the background
- Settings: length, voice, distance, API key, cost cap

## 6. Extras (after v1)
Everything in `HISTORY_EXTRAS_SPEC.md`: the Time Window, the dig column and layers, walks and Explore here, the AR pointer and Show me, power sessions, sharing, and 3D illustrations.

## 7. What's needed
- **The Mac** with Xcode 26 (free), only to install the app on the iPhone.
- **Mike's Claude API key**, typed into the app once.
- **Phase 0 test:** at the 10 gold-set places (including Old Town and Mount Vernon), Mike gives every story and wild fact his own power score from 1 to 5. Phase 0 passes if the app's top story scores 4 or 5 from Mike at 8 of 10 places, and the app's own scores agree with his.
