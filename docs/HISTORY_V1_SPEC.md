# Layr History v1: what the app does on the phone

Plain-language spec for sign-off before building. It assumes the recommended choices in `HISTORY_EXPERIENCE_DESIGN.md`: the core-sample metaphor, walks that go deeper in time, and deep time included. Working name: Layr History.

**Status: waiting for Mike's okay. No build work until then.**

---

## The app in one line
Open it anywhere and drag down through the ground under your feet to see what was here, from today back millions of years. Or draw a walk and hear it as an audio tour that goes back in time as you go.

---

## Screens

### 1. First open
- **I see:** a request for location ("Layr uses your location to tell you the history of exactly where you're standing"), then a short wait while it looks around ("Digging…").
- **Then:** one big sentence about this exact spot, e.g. *"300 million years ago, this spot was the floor of a warm, shallow sea."*
- **I tap:** "Dig deeper ↓". It goes to the Dig screen.
- After the first time, the app opens straight to Dig, still with a new first sentence for wherever I am.

### 2. Dig (home screen)
- **I see:** the map in the top half with my blue dot in the middle. The bottom half is a column of ground layers under the dot, like a cut through the earth. The top layer is labelled **Today**.
- **I drag the column down** to go back in time. The phone clicks gently as I cross each era, and harder at the big ones (before written records, the ice age, deep time). Push up to come back.
- **As I move through eras:**
  - A headline at the top changes, e.g. *"1890s: This street was a dirt road to the mill."*
  - The map changes: today's map → old maps of the area → ice age (ice sheet and old coastline) → a globe showing where my spot sat on Earth back then, drifting as I go deeper.
  - **Finds** show up as small icons in the layer: buildings, plaques, people, events, fossils, the rock itself.
- Each find has a closeness mark: **● right here**, **◐ on this block**, **○ nearby**.
- **I can tap:**
  - a find → opens the Find card (screen 3)
  - a different spot on the map → digs there instead (the "Back to me" button returns)
  - **Walk** → draw a walk (screen 4)
  - **Listen** → reads the current layer's headline story aloud

### 3. Find card
- **I see:** a sheet sliding up with a title, era and year, closeness mark, a picture if there is one, and a short story (about 3 short paragraphs).
- **I tap:**
  - **Listen** → the story is read aloud
  - **Sources** → where every fact came from (Wikipedia, OpenStreetMap, the geology survey and so on), with links
  - **Swipe down** → back to Dig

### 4. Draw a walk
- **I see:** the map full screen with "Draw your walk with one finger."
- **I do:** trace a route. It snaps to paths and streets. I can undo or clear.
- **It shows straight away:** distance and time ("1.6 km · about 22 min"). I can pick a pace: Stroll, Walk or Brisk.
- **Then:** a preview strip of the walk with its layers underneath and the stories marked along it ("9 stories · 5 eras · ends 300 million years ago").
- **I tap:** **Start the time walk**. It takes a few seconds to prepare the audio, then goes to Walking.

### 5. Walking
- **I see:** a big depth gauge showing how far back in time I am, the current era, and "Next story in 180 m". The map shows my route and the story spots.
- **Audio:** stories play by themselves when I reach each spot. Between stories, a quiet sound bed for the era (cart wheels, wind over ice, the sea) plays under the voice and fades in and out.
- **Phone in pocket:** it keeps playing with the screen locked. The Lock Screen shows the era, the current story, and play, pause and skip.
- **I can tap:** Pause, Skip, **Tell me more** (a longer version of the current story), or **End walk**.
- **If I go off the route:** it pauses and asks: "Get back on route" or "Just tell me about here".

### 6. Walk complete
- **I see:** *"You walked 1.6 km and 300 million years."* and a list of every story I heard, each one opening its Find card.
- **I tap:** **Done** → back to Dig. The walk stays in a simple **History** list (screen 7).

### 7. History list
- My past walks and places I dug, newest first. Tap one to see its stories again.

---

## A walk from start to finish (example)

1. I open the app at my front door. It says: *"20,000 years ago, a mile of ice sat above this house."*
2. I tap Walk and trace a loop to the park and back: **1.6 km, about 22 min.** The preview says 9 stories across 5 eras. I tap Start.
3. **0 min, my street:** "This street was laid out in 1954 on what had been the Miller dairy farm…" (sound: quiet street).
4. **4 min, the corner church:** "Look right. This church was built in 1911…" Then a story about the town in the 1800s (sound: horses, a bell).
5. **9 min, the creek:** "This creek once powered a sawmill…" Then the people who lived here before European settlers.
6. **14 min, the park:** the ice age. "The hill in front of you was left by the glacier…" (sound: wind over ice).
7. **19 min, heading home:** fossils found nearby, then deep time: the shallow sea and the drifting continent (sound: water).
8. **22 min, back at my door:** *"You walked 1.6 km and 300 million years. Look down."* The final story: the rock under my house. Then the Walk complete screen.

(The facts in this example are made up for illustration. Real stories come only from sourced facts.)

---

## In v1
- First-open sentence about my exact spot
- Dig screen: the layer column, haptic clicks, era headlines, finds with closeness marks
- The map changing by era: today, ice age and the drifting globe; old maps where free ones exist (mainly the US)
- Find cards with Listen and Sources
- Drawing a walk with distance, time and pace
- Time-walk audio tour: automatic stories at each spot, going deeper in time as I walk, with era sound beds
- Locked-screen playback with Lock Screen controls
- Walk complete summary and a simple history list
- On-device story writing, with a plain-text fallback

## Deferred (after v1)
- **Then and now:** old photos faded over the live camera
- **Cabinet of core samples** and share cards for Messages and Stories
- Dynamic Island / Live Activity depth gauge (Lock Screen controls are in v1)
- Suggested walks ("I have 30 minutes")
- AR views of the past (Unity, Unreal and Blender come in here, not in v1)
- Accounts, sharing walks with friends, user-submitted stories
- Offline download of whole areas
- Android, recorded human narration, other languages

## Needs checking on your phone
- **The iPhone must be a 15 Pro Max or later** for the on-device story writer (Apple Intelligence on iOS 26). Older models get the plain-text stories.
- The Mac needs Xcode 26 (free).
