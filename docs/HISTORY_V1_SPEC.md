# Layr History v1: a storyteller for wherever you are

**One idea:** you open the app and you're greeted by **the most interesting thing there is to know about where you are.** True, surprising, and something you'd be dying to tell someone, because it changes the way you see the place. Then the next most interesting thing, and the next. Choose an era if you want, or let it surprise you.

Everything else from earlier designs (the Time Window, walks, the dig column, AR, power sessions, sharing) is an **extra** for later. It's kept in `HISTORY_EXTRAS_SPEC.md` and the other `HISTORY_*` docs.

**Status: waiting for Mike's okay. No build work until then.**

---

## 1. What makes a story worth telling

Layr only tells a story if it passes two questions. Everything else is a means to them:

1. **Would you be dying to share it?** You'd stop a friend, text someone, bring it up at dinner.
2. **Does it change how you see where you are?** After hearing it, the street, the hill, the river or the ground looks different.

It also has to be **true** (every claim in the sources, with doubts said out loud) and **tied to here**: it happened here, or it's why this place is the way it is. The distance is always stated.

### What gets a story there
A story can be any of these, and the best ones combine them:

| Kind | Example of the shape (illustrative) |
|---|---|
| **A human drama:** people, stakes, a turn | Five young men sit down in a whites-only library and refuse to leave |
| **A revelation about the land** | The quiet hill in the park is a 19th-century rubbish dump; the creek once ran the other way; you're standing where the coastline was |
| **A hidden layer** | The street follows the line of a trail older than the town; the car park is a filled-in canal; a river runs in a pipe under the road |
| **A scale shock** | The ice above your house was taller than any building on Earth today |
| **A strange chain of cause and effect** | A war on another continent is why this neighbourhood's streets have these names |
| **A mystery or near-miss** | The town was nearly somewhere else; the thing everyone believes about the place is wrong, and here's what really happened |
| **Deep time made personal** | The stone in the church wall is the sea floor of an ocean that no longer exists |

**Ranking:** for each place, Layr ranks every story that passes by how much it would surprise someone who lives there, how much it changes the view, how close it is, and how strong the sources are. **Locals-know-it-already** stories are pushed down unless they carry a twist nobody knows.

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
2. **Spot story seeds** (Haiku 5.5): anything that could make someone see the place differently. A human event (*"arrested for sitting in the library"*, *"the ferry sank"*), a hidden layer (*"built on the filled-in canal"*, *"the stream was put in a culvert in 1910"*), a land revelation (*"the hill is a former landfill"*), a scale or deep-time fact, a surprising cause.
3. **Pick and plan** (Opus 5.5): score the seeds on the two questions and the ranking in section 1, keep a ranked list for the place and the best per era, then chase the leads that make the story complete: who the people were, what happened next, first-hand quotes. It produces a **beat sheet** in the shape that suits the story (section 2), each beat with its sources.
4. **Write** (Sonnet 5.5): the script from the beat sheet, in the documentary voice, streamed so narration starts within seconds. The style check and fact check from the story engine doc run on every script.
5. **Keep a shelf ready:** the hardest part of a great story is the research, which can take a minute or two. So Layr keeps **3 to 5 finished stories ready per era** for the current area. It refills in the background after each story, and when I arrive in a new area (iOS significant location change). Opening the app is then instant.
6. **First ever open, in a new place:** the first story takes up to about a minute. The screen says plainly what it's doing (*"Reading about Queen Street… found a court record from 1939…"*), and the story starts the moment its opening is written.

**If the area is thin:** Layr widens the distance and says so (*"The best story near you happened 14 km away, on the same river"*), or tells a deep-time story from the rock and fossils under you, which exist everywhere.

---

## 5. In v1

- Open to the place's number one story, then the next best each time, never repeated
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
- **Phase 0 test:** can the story hunt find a story that passes the test, at the 10 gold-set places (including Old Town and Mount Vernon), within the default distance? Mike rates each place's number one story: *would you be dying to share it? Does it change how you see the place?*
