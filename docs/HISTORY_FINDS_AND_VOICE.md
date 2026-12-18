# Layr History: finds and voice

> **Status (2026-12-18):** v1 is now a storytelling app; see `HISTORY_V1_SPEC.md`. The voice rules here still apply. The "find" anatomy is replaced in v1 by the story shape in the spec.

Every unearthed detail, a **find**, should be strong enough to stop someone in the street and make them send it to a friend. The wonder comes from the fact itself and from how precisely it is placed under your feet, never from the narration telling you to feel it.

**Tone reference:** Ken Burns documentaries and the best nature documentaries. Plain, exact sentences, real names, numbers and dates, primary sources read aloud, and room for silence. A tour guide for anywhere and everywhere, who knows exactly what happened on this spot and tells you straight.

This doc overrides earlier tone notes in `HISTORY_EXPERIENCE_DESIGN.md` and the beat structure in `HISTORY_STORY_ENGINE.md` where they differ.

---

## 1. What makes a great find

A find goes into the spotlight only if it passes the **"would you text this to someone?" test**, scored on five things:

| Test | Means | Weak | Strong |
|---|---|---|---|
| **Specific** | A name, a number, a date, an object | "This area has a long industrial history" | "In 1902 the Hendricks tannery on this lot processed 400 hides a week" |
| **Located** | As close to the listener as the sources allow, and the distance is stated | "In this region…" | "Under the car park behind you…" |
| **Surprising** | A contrast with what's here now, or something few people know | "Farmers grew crops here" | "This school playground was a cemetery until 1931; the graves were moved to Elm Hill" |
| **Picturable** | Concrete enough that the listener sees it without being asked to imagine | "Life was hard" | "The water in the mill race ran 2 metres deep, along the line of this sidewalk" |
| **True and traceable** | Each claim backed by a source one tap away | No source | A census entry, a plaque, a newspaper, a fossil record |

**Fewer, better.** A spot with 3 great finds beats one with 12 ordinary ones. Finds below the bar don't get read aloud by default. They go in a "More from this layer" list.

---

## 2. Anatomy of a find

1. **The line.** One sentence, under about 25 words, that stands alone. It's the headline on screen, the caption when shared, and the first thing spoken. *"In 1923, a circus elephant was buried under what is now the car park behind you."*
2. **The evidence.** Said or shown plainly: where we know it from. A plaque read word for word, a newspaper line quoted, a photo, a fossil record. Primary voices are the heart of the Ken Burns style, so **quote the source verbatim whenever there is one.**
3. **The scene.** A precise description of this spot at that moment, from the sources: what stood here, how big, what it was made of, who was here, what it sounded like if a source says so. Measurements and comparisons to things present now carry the scale.
4. **The frame** (optional). One or two sentences on why it happened, from the wider forces of the time (politics, money, environment, technology). Only include it if it's sourced and adds something.
5. **The trace** (if one exists). What is still here to see: the date stone, the dip in the road, the shale in the cutting, the line of trees along the old rail bed.

Spoken length: **20 to 60 seconds** (about 50 to 150 words). Explore here chains finds into chapters and the frame threads them together, but every find still stands on its own.

---

## 3. Writing rules

**Do**
- Lead with the fact. The first sentence carries the find.
- Use concrete nouns, numbers, names, dates and measurements.
- Use short declarative sentences. Past tense for human history; present tense is fine to set a deep-time scene ("Eighty million years ago, this spot is under sixty metres of water.").
- Give scale in terms of what's in front of the listener: "The ice above this spot was about a kilometre thick, roughly ten times the height of the church spire across the road."
- Give directions only to orient: "behind you", "under the street", "across the creek".
- State uncertainty plainly: "probably", "the record doesn't say", "local tradition holds".
- Leave a pause after the line and after the most striking fact.
- Name people. Ordinary people from census records, newspaper notices and plaques are often more striking than the famous.

**Don't**
- Tell the listener how to feel: *amazing, incredible, fascinating, remarkable, breathtaking, awe*.
- Say "imagine", "picture this", "close your eyes", "step back in time", "journey".
- Use AI and travel-brochure words: *tapestry, testament, echoes, whispers, nestled, rich history, hidden gem, steeped in, bustling, delve, vibrant*.
- Use rhetorical questions, teasers ("what if I told you…", "little did they know"), exclamation marks or jokes.
- Use poetic padding or metaphors where a measurement would do.
- Moralise. For hard history (displacement, violence, disaster), state what happened, who it happened to, and the source, and let it stand.

### Before and after
These examples are illustrative, not real facts.

> ✗ *"Imagine standing here 80 million years ago, as the whispers of an ancient sea wash over this incredible place, teeming with life…"*
>
> ✓ *"Eighty million years ago this spot was under about sixty metres of seawater. The sea floor was grey mud. Shells and bones that settled into that mud are now the shale under this street, three hundred metres down. A mosasaur skull was found in the same shale in 1968, eleven kilometres north of here."*

> ✗ *"This charming street holds a fascinating secret from the past that will leave you amazed."*
>
> ✓ *"The stone above the door of number 14 is cut with the year 1887. The house was built for workers at the rail yard four hundred metres east. In the 1890 census, eleven people lived in it: two families and three lodgers, all of them listed as railway labourers."*

> ✗ *"Little did they know their humble mill would shape the destiny of a town!"*
>
> ✓ *"In 1834 Samuel Pruett dammed the creek forty metres upstream from this bridge and built a sawmill. Within ten years there were nineteen houses around it. The town took its name from the mill. The dam is gone; the stones of its east footing are still in the bank, below the willow."*

---

## 4. How the writer is held to this

- **The prompt** carries these rules and two or three before/after pairs, plus the source facts with their verbatim text.
- **Prefer the source's own words.** Plaque inscriptions, newspaper lines and record entries are read verbatim and marked as quotes. The model writes the connective sentences around them.
- **Automatic style check** on every script, before the fact check:
  - Reject any banned word or phrase from section 3.
  - Reject exclamation marks, rhetorical questions and "imagine".
  - Flag too many adjectives and adverbs per sentence.
  - Require at least one number, name or date in the first sentence.
- If either check fails, regenerate once, then fall back to the templated version, which is plain by design.
- **Human review in the prototype:** Mike reads and listens to every find from the walk tests and marks each one *great / fine / cut*. Those marks tune the scoring and become new before/after examples for the prompt.

---

## 5. The voice performance

- **Voice:** a calm, lower, unhurried Kokoro voice, chosen by listening tests in Week 0. Not bright, not salesy.
- **Pace:** about 140 words a minute, slower than conversation.
- **Pauses:** a 1-second pause after the line and after the key number. They're inserted by Layr, not left to the TTS.
- **Sound:** era ambience stays low and steady. No music swells, stingers or sound effects that punctuate a "reveal".
- **Quotes:** read in the same voice, introduced plainly ("The plaque reads:"), with a short pause before and after.

---

## 6. Each find as a shareable moment

Because each find stands alone, each one can be shared. This moves **Share a find** into v1.

- **Share button on every Find card.** It makes a vertical **15 to 30 second clip**: a slow pan and zoom over the archival photo, old map or paleo-globe (the Ken Burns effect), with the narrated line and evidence and the line as a caption. Rendered on the phone with AVFoundation. A still card for messages is made too.
- **The card shows:** the line, the era and year, the distance ("38 m from here"), the place name, and the source.
- **Location privacy:** shared finds name the **neighbourhood or town by default**, not the exact point, because a find "under your house" would reveal a home address. Exact location is an opt-in for public places.
- **What makes it travel:** the same structure as the find itself. A precise, true, surprising fact anchored to a real place the friend may know.

---

## 7. Changes this makes elsewhere

- **Story structure:** the find anatomy here replaces the "pin to panorama" four beats as the unit. Panorama becomes the optional **frame**, and threads still connect finds across a walk.
- **Finales and transitions** are plain facts too: *"This walk covered 1.6 kilometres. The oldest rock under it is 450 million years old."* Not "Look down."
- **Spotlight scoring** (`HISTORY_LAYERS.md`) uses the five find tests from section 1.
