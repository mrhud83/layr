# Layr History: the story engine

> **Status (2026-12-18):** v1 is now a storytelling app; see `HISTORY_V1_SPEC.md`. The voice, the Claude setup and the honesty rules still apply. The "pin to panorama" structure is replaced by the story shape in the spec.

How Layr finds the narrowest true detail about an exact spot, weaves it into the bigger picture of its time, and turns it into audio on the phone. Companion to `HISTORY_V1_SPEC.md` (what the user experiences) and `HISTORY_PROTOTYPE_PLAN.md` (how it's built).

**The rule:** start as narrow as possible, then widen. A small, true, hyper-local detail is the hook; the bigger picture is the reward. Every fact in both comes from a source.

---

## 1. Finding the narrowest detail: the precision ladder

For any point, Layr searches outward in rings and **stops widening as soon as it has good material**. It always leads with what's closest.

| Ring | Radius | Typical finds |
|---|---|---|
| 1. Right here | ≤ 25 m | The building you're touching and its construction year; a plaque's inscription; the street's namesake; the rock unit under you |
| 2. This spot | ≤ 100 m | Listed and historic buildings, old mill sites, former rail lines, a fossil find, an archaeological site |
| 3. This block | ≤ 300 m | Wikipedia and Wikidata places and events, old photos taken here |
| 4. Neighbourhood | ≤ 1 km | Wider events, people who lived here |
| 5. Town, county, region | admin areas | Only as **context** (section 3), never as the headline |

### Hyper-local sources (free and open)

| Source | The hyper-local detail it gives | Coverage | v1? |
|---|---|---|---|
| OpenStreetMap: `start_date`, `historic=*`, `memorial=plaque` + `inscription`, `old_name`, `name:etymology:wikidata` | Building ages, plaque text, former names, **who the street is named after** (a great hook: everyone is standing on a street) | Worldwide, uneven | Yes |
| Wikidata: items with coordinates plus heritage IDs (US National Register P649, Historic England P1216, and others), inception and demolition dates, named-after links | Dated, listed buildings and sites; links to people and events | Worldwide, strong in US/UK/EU | Yes |
| Wikipedia GeoSearch + article text | The story of a specific building, bridge, mill, battle | Worldwide | Yes |
| Historic England listing text (Open Government Licence) | Architectural history of a specific listed building | England | Yes, for England |
| Wikimedia Commons geotagged photos with dates | "This is what this corner looked like in 1912" | Worldwide, uneven | Yes |
| Macrostrat | The rock unit at the exact point: name, age, how it formed | Worldwide (best in N. America) | Yes |
| Paleobiology Database | Fossils found near the point | Worldwide | Yes |
| GPlates Web Service | Where the exact point was on Earth at any past time | Worldwide | Yes |
| US National Register nomination forms (public domain, NPS) | Pages of research on one building or district: owners, builders, uses | US | Later: long PDFs, needs a preprocessing step |
| Chronicling America (Library of Congress, public domain, 1770–1963) | Old newspaper mentions of this street or building: a fire, a sale, a scandal | US | Later: noisy OCR text; search by town + street name |
| Sanborn fire insurance maps (LOC) | Lot-by-lot: what each building was, and what it was made of, from 1867 to 1970 | US towns | Later: map layer plus image reading |

Licences and API terms are checked in the plan's Week 0 spike. Every fact keeps its source and licence.

### Scoring a detail: what makes it hyper-relevant
- **Closeness:** steep distance decay. 10 m beats 200 m almost every time.
- **Specificity:** an exact year, a named person, a number or an object you can see beats a vague statement.
- **Visibility:** can the listener look at it right now (a building, a slope, a plaque, the creek)? That's a big bonus.
- **Surprise:** low fame (Wikipedia page views), unusual for the area, or a clash with what's there now ("a slaughterhouse where the playground is").
- **Confidence:** source quality and whether two sources agree.

---

## 2. Widening out: the bigger picture

A detail alone is trivia. Layr's value is showing **why** it happened, by connecting the detail to the forces of its time. Context is gathered for the detail's **place** and its **date**:

- **Place chain:** Wikidata's "located in" links (P131) go street → neighbourhood → town → county → state or region → country. The *History* sections of those Wikipedia articles give the local-to-national story around the date.
- **Era topics:** the links from those history sections and from the detail's own article (the railway, the war, the industry, the migration, the law) give the forces at work.
- **Environment:** climate and landscape events of the period (droughts, floods, the Little Ice Age, glaciers, sea level) from Wikipedia and the geology sources.
- **Theme lenses** that each story tries to use, choosing the one or two with the strongest sourced material:
  - **Politics and law:** who governed, what changed, who gained and lost
  - **Money and work:** industries, trade, booms and busts
  - **Environment:** climate, water, land, disease
  - **Technology and transport:** railways, roads, power, refrigeration
  - **People:** migration, displacement, everyday life, notable residents

The bigger picture comes from these **sources**, not from the AI model's own memory, so it can be checked too.

---

## 3. Weaving it together: "pin to panorama"

Every story uses the same four beats:

1. **The pin.** The exact detail, pointing at something real. *"The stone above the door of number 14 says 1887."*
2. **The moment.** What was happening right here, and who was involved. *"It was built as a boarding house for workers at the new rail yard."*
3. **The panorama.** How it fits the bigger picture through one or two lenses. *"The railway reached town in 1884, part of a national building boom fuelled by land grants. In three years the town's population tripled, mostly with families arriving from Ireland and Germany…"*
4. **Back to the pin.** Return to what the listener can see now, with a hook forward. *"Look at the chimney: it's the only original one left on the street. The rail yard it served is where we're heading next."*

### Threads across a walk or exploration
A tour isn't a list of unrelated facts. While planning, Layr picks **one or two threads**, big-picture forces that recur across the stops (*the railway*, *the ice*, *the creek*). Each story's panorama moves its thread on a step, so by the end the listener has heard one connected story of the place told through its details. This also gives each walk its title ("The creek that built the town").

### Explore here, the structure
A deep exploration of one spot is the same engine with time instead of distance:
- **Chapter 1:** the narrowest pin (ring 1), with its moment and panorama.
- **Next chapters:** further pins from rings 1 to 3, ordered from recent to deep, each widening the panorama a little.
- **Last chapter:** the rock and deep time at the exact point. The narrowest place and the widest time, together.
- If the listener moves more than ~50 m, the next chapter re-picks its pin from the new position while keeping the thread.

---

## 4. Writing the story text

- **Input to the model:** only the selected pin facts, context facts and the thread, each with an ID, plus instructions (four beats, length, second person, point at visible things, tone rules for hard history).
- **Output:** the script, with each sentence tagged with the fact IDs it uses.
- **Check:** every name, date and number in the script must appear in its tagged facts. If the check fails, the model gets one retry, then Layr falls back to a template that stitches the source sentences together.
- **Which model: Claude through Mike's Claude API key, for the prototype.** It writes the finds, extracts claims from long texts, and runs the deep dig's reading (section 6).
  - **Three models, each for the job it's cheapest at:**

    | Job | Model | Why |
    |---|---|---|
    | **Orchestrate** the deep dig: choose which leads to chase, pick the threads, judge significance, plan walks and Explore here chapters | **Claude Opus 5.5** (`claude-opus-5-5`) | The judgement calls. It runs a few times per deep dig or walk plan, not per find, and only in deep digs and walk planning |
    | **Write** every find's script and approach-mode stages | **Claude Sonnet 5.5** (`claude-sonnet-5-5`), low to medium effort | Good, plain prose at about half Opus's price; most calls are this |
    | **Extract** claims from texts, tag them with dates and places, and do quick scoring | **Claude Haiku 5.5** (`claude-haiku-5-5`) | High-volume reading at a small fraction of the cost |

  - **Quick digs don't use Opus at all:** Haiku extracts, the phone's own scoring ranks the finds, and Sonnet writes. Opus only joins for a deep dig (power sessions, "Dig deeper") and for planning walks.
  - **Rough cost** (to be measured in Phase 0, not yet checked): a written find is around one US cent with the cached prompt. A quick dig of a spot is a few cents. A deep dig with Opus orchestrating and web reading is likely tens of cents, plus web search fees. The app shows a running total in settings, with a monthly cap.
  - Opus and Sonnet requests go out with server-side refusal fallbacks switched on (`fallbacks: "default"`).
  - **Streaming:** the script streams back sentence by sentence, so Kokoro starts voicing the first sentence while the rest is still being written. That's what makes the narrator start talking within seconds.
  - **Structured output** (`output_config.format`) returns the script with fact IDs per sentence, so the fact check is mechanical.
  - **Prompt caching:** the long, unchanging part (the voice rules, the before/after examples, the output schema) sits first in the prompt and is cached, so each find only pays for its own facts.
  - **Fallback:** with no connection or no key, finds use the plain template (or Apple's on-device model where available).
- **Ahead-of-time:** stories are written and voiced 2 to 3 stops ahead of the listener, so re-planning never leaves a silence.

---

## 5. The voice: open-source TTS on the phone

**Choice: Kokoro-82M** (Apache 2.0), running on the iPhone's Neural Engine through Core ML.
- It's the open model most often rated best for its size: natural narration, dozens of voices, about 330 MB.
- It runs much faster than real time on recent iPhones, so a tour can be re-written and re-voiced while you walk. That's what makes adaptive tours and Wander mode possible.
- Swift packages already exist (Core ML and MLX ports), so there's no Python on the phone.
- Fully offline and free, with no per-minute cost ever.

**Fallback:** Apple's `AVSpeechSynthesizer` with a Premium voice, if Kokoro fails on a device or OS version.

**Tested in Week 0, not committed to:**
- More expressive open models (e.g. Chatterbox, Orpheus, Higgs Audio V2) for warmth and emotion. They're larger and mostly don't run on a phone yet, so they're out for v1 unless one runs fast enough on Mike's phone. Check each model's **weights** licence, not just its code licence.
- Ports differ in iOS stability (one Kokoro pipeline reportedly crashes on newer iOS versions), so the spike compares at least two packages on Mike's phone.

**Pronunciation:** a small dictionary for local place names, fed from Wikidata's IPA pronunciations where they exist, so "Worcester" and "Schuylkill" come out right.

**Era sound beds:** CC0 recordings (e.g. Freesound) mixed quietly under the voice. Generated ambience (e.g. Stable Audio Open on the Mac) is optional, after checking its licence.

---

## 6. Claude in the deep dig

For power sessions and "Dig deeper", Claude can do the reading the phone can't do quickly. **Opus 5.5** plans the dig and hands each lead to a **Haiku 5.5** reader; **Sonnet 5.5** writes what comes back. It uses Anthropic's **web search and web fetch tools**, which run on Anthropic's servers, not on the phone:
- **Leads:** the phone sends a lead (a building, a person, a street name, a heritage ID) plus the list of approved source sites (Library of Congress, National Archives / Founders Online, Chronicling America, NPS, Wikipedia, state historic registers). Claude searches and reads only those sites (`allowed_domains`).
- **What comes back:** atomic claims as structured output, each with the source URL and the verbatim quote it came from, which become facts like any other.
- **Why it matters:** long survey records, nomination PDFs and newspaper pages are exactly where hyper-local details live, and this lets the phone use them live without downloading or parsing them.
- **Budget:** each deep-dig lead has a cap on searches and fetches; the phone runs several leads in parallel and shows them in the dig log.

## 7. Honesty rules
- Lead with the closest detail and say how close it is ("right here", "on this block").
- Never upgrade precision: if a fact is about the town, the story says "in this town", not "here".
- Mark uncertainty from the source ("probably", "local tradition says") rather than smoothing it over.
- Sources are one tap away for every story.
