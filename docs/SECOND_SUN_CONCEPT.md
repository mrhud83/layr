# Second Sun: game concept

Working title. A real-world game of shadow tag played across your actual city, in the browser, with no install. Light is the enemy, real buildings are your cover, and on a sunny day the game's shadows are the shadows on the pavement.

Tagline: **Stay in the shade.**

---

## 1. Why this direction

The first pass proposed "Line of Sight": a turret can only hit you if no real building stands between you and it. A shadow is the same question asked of a light. Is there a building between you and the light? So one engine does both jobs.

Building the game around light gives it three things the turret version didn't have:

- A rule a child already knows: shadow tag, the floor is lava.
- A look that films well, especially at golden hour, when shadows are long and also easiest to play in.
- A tie to the real sky that no other game has. On a clear day, what the phone draws matches what you see with your own eyes.

---

## 2. The rule

While you stand in light, your **exposure** fills. When it's full, you're caught. Shade drains it again.

Three refinements make it play well:

- **Penumbra.** Every shadow edge has a band about 6 m wide where exposure fills slowly. The band soaks up GPS error, and it's where the tension is: a sliver of shade in a doorway, a crossing timed to the light swinging away.
- **Running makes you flare.** Above about 2.5 m/s (a jog), you glow, and every hunter sees you for 5 seconds wherever you are. That keeps it a stealth game, and it keeps players from sprinting into traffic.
- **Caught players switch sides.** They become Flares and hunt for the light. Nobody sits out, and a game that starts three against one can end two against twelve.

---

## 3. Two suns

| | The real sun | The Second Sun |
|---|---|---|
| What it is | The actual sun, at its true position for your place and time | A light in the sky that only the phone shows, hanging over the city |
| Who moves it | Nobody. It moves about 15° an hour, as it always does | The Keeper player, by dragging on the map, at a capped speed |
| When | Clear days | Any time: night, cloud, indoors on a laptop |
| What it feels like | Your street's real shadows become the board. The game and the pavement agree | Shadows swing around real buildings like a sundial gone wrong, and the Shades scramble |

Daylight mode is the hook and the proof that the game knows your street. The Second Sun is what makes it a contest between people, and what lets you play at 10 pm.

---

## 4. Roles

- **Shades** (phones, on the street). They cross the city through shade to reach objectives: a cache, a message, a door. Objectives are Layr drops, so the prototype's placement, routing and Find it guidance all carry over.
- **The Keeper** (laptop or phone, anywhere in the world). Sees the city from above on the satellite and X-ray map. Moves the Second Sun and places searchlights: ground-level lights whose sight lines stop at buildings, which is the prototype's laser cannon recast. The Keeper can't see into shade.
- **Flares** (caught Shades, plus anyone sent the link). They help the Keeper by watching the map, but they only see what's lit.

The Keeper doesn't have to be in the same city. A friend abroad can play it, and so can a streamer's audience.

---

## 5. Storyline

### Cold open (true)

In spring 1838, Louis Daguerre photographed the Boulevard du Temple in Paris from a window above the street. The exposure took several minutes. The boulevard was busy with carriages and people walking, but none of them appear on the plate, because they kept moving. One man does. He stood still to have his boots polished, and that made him the first person ever recorded in a photograph.

The game opens on that plate. The image is in the public domain.

### Premise

Light keeps what it touches. Every exposure since 1838 has been feeding something that sees by light. In 2027 it gets bright enough to show up on phone cameras, and it rises over every city at once: the Second Sun. Whatever it sees for long enough, it keeps, the way the boulevard kept the man with the boots. Shade is the one place it can't record.

The Shades are the people who worked this out first. In solo play the Keeper is the Second Sun itself. In multiplayer, the Keeper is a player who has chosen the light.

The theme is the right to go unseen, in a decade when everything is filmed. It's a game about hiding that everyone will film, and that irony is part of the pitch.

### Every city gets its own version, built from real map data

- **The Keeper's Tower** is the tallest building in the play area, from OpenStreetMap heights. The Second Sun rises from it.
- **The Glare** is the largest open square or plaza, with no shade at most hours. The worst place to be.
- **Havens** are narrow streets with tall buildings on both sides, where the shade is deepest.
- **Henge days** are the evenings when the sunset lines up with a major street, like Manhattanhenge in New York. They're worked out from each street's bearing and the sun's path, so every city has its own dates.

Players don't learn a generic level. They learn their own city.

### Season one follows the real sky

| Date | Chapter | What happens |
|---|---|---|
| 20 March 2027, the March equinox | First Light | Launch. Day and night are equal everywhere, and the Second Sun rises over every city at once. |
| April to June | Mapping | Players chart each city's shade network. Henge events roll from city to city. |
| 21 June 2027, the June solstice | The Long Noon | The year's shortest shadows in the north make this the hardest chapter. Southern-hemisphere cities have their longest shadows and become strongholds, so north and south swap roles. |
| 2 August 2027, the total solar eclipse across southern Spain, North Africa, Egypt and Arabia | Totality | The finale. For the length of the real totality (over six minutes at Luxor), the Second Sun goes dark in every city at the same moment. Shades worldwide get that one window to reach their Keeper's Tower. |

**The reveal inside the tower:** the city's *plate*, a long exposure of the whole season drawn from every route walked in light. Shades who were never caught are missing from it, like the people on the Boulevard du Temple. Each city's plate is a real generated image, a poster people can look for themselves in, or not find themselves in. That makes it the season's last shareable thing.

---

## 6. What makes it spread

In order of how much each one matters:

1. **A rule that fits in a caption.** "Stay in the shade." A clip makes sense with the sound off.
2. **The proof shot.** The first time you open it on a sunny day, the game's shadow lands exactly on the real one. Three seconds of that says "this knows my street" better than any trailer. Onboarding should steer new players to a clean building shadow to get it.
3. **Clips that make themselves.** The game records the format behind *Jet Lag: The Game* and Minecraft Manhunt videos automatically: the runner's camera on top, the overhead map with the Second Sun's rays below, near-misses slowed down, 9:16, with the city name and a link burned in.
4. **Every clip is a playable link.** Tap the link under a video and you're at that same crossing in the browser within seconds, with no app store in between. That's the web's biggest advantage over a native app, and the main reason to build this on the web.
5. **The audience plays against the streamer.** A streamer crosses a real city while viewers open the link and become Flares or the Keeper's searchlights from their couch. It's audience participation like Twitch Plays Pokémon, except the stakes are a real person ducking behind a real building.
6. **Infection keeps games growing.** Caught players switch sides, and anyone with the link can join as a Flare from anywhere.
7. **Real events people already film.** Each city's henge days, the solstices, and the eclipse. "We found your city's Manhattanhenge" works as a news story even for people who never play.
8. **A daily share.** The Daily Crossing: one route per city per day at a set hour, scored as a Wordle-style strip of light and shade squares.
9. **Something useful left behind.** The shade routes players find add up to a public map of the coolest walk between two places, which has real value in a summer heat wave. It also yields a "shadiest city" ranking that journalists will write about.
10. **Local pride.** City and neighbourhood leaderboards, and cities competing for how much of their map the Shades hold.

---

## 7. One game, start to finish

Four friends meet at 6:40 pm in early May, at golden hour. A fifth, Sam, is the Keeper, playing from a laptop at home 3 km away.

- The Shades open the link and point their phones at the street. Daylight mode draws long shadows from the buildings on the west side, and they line up with the real ones on the pavement. One of them films it.
- Objective: a cache dropped in a courtyard 600 m east, beyond the Glare, a sunlit square with no cover.
- Sam drags the Second Sun from behind the Keeper's Tower. A second set of shadows starts turning around the buildings. The phones buzz as it moves, and the shade the group stands in shrinks.
- Two Shades go north through a haven, a narrow street with five-storey buildings on both sides. One cuts across the square during a gap, as Sam's searchlight sweeps the other way, and gets caught in the penumbra with 90% exposure. Now that player is a Flare, watching Sam's map, calling out lit corners.
- Someone starts jogging to beat the swing, flares, and lights up on Sam's map for five seconds. Caught.
- The last Shade reaches the courtyard by the shade of a church and opens the cache: a message the group's Keeper wrote last week.
- The game puts together a 40-second clip: the near-miss in the square, slowed down, with Sam's overhead view underneath. It's posted before they leave.

---

## 8. Technology, and what's new about it

- **Shadow engine.** Buildings from OpenStreetMap are extruded to their heights: `height` where it's tagged, `building:levels` × 3 m where it isn't, and a default where both are missing. Sun position comes from a standard ephemeris (the SunCalc formulas). A GPU shadow map renders the shadows onto an invisible ground plane in AR. The same buildings act as depth-only occluders, so the Keeper's lights disappear behind real buildings. Game logic does the same test on the CPU: a ray from the player to each light against the building prisms.
- **Every phone.** On iPhone it runs in Safari with no WebXR, using the prototype's camera mode. On Android it uses WebXR with anchors. On Quest, passthrough puts the city on a table in front of the Keeper.
- **Camera shade check (experiment).** WebXR light estimation on Android reports the main light's strength, and direct sun and shade differ a lot. That could confirm "in shade" when GPS isn't sure. It needs field testing and isn't a launch dependency.
- **Multiplayer.** One room per game on a free real-time tier (Supabase Realtime or Cloudflare Durable Objects), sending positions about twice a second.
- **Clip recorder.** Camera and game are drawn into one canvas and recorded with MediaRecorder, with no server. On iPhone camera mode this works directly. On Android it needs WebXR camera access to get the camera picture into the canvas.

---

## 9. Risks

- **GPS error.** Phone GPS is off by 5 to 20 m, and worse between tall buildings, which is where the best shade is. Mitigations: the penumbra band, golden-hour play when shadows are longest, the prototype's step counting and sidewalk snapping, and later the camera shade check. This needs testing in the first week. If it isn't fun with real GPS, nothing else matters.
- **Map gaps.** Many OpenStreetMap buildings have no height, and most cities don't map trees, so real tree shade won't count. The proof shot should always use a building's shadow.
- **Safety.** Location games have put players in traffic and on private land. Rules: objectives never go on roads or private property (filtered on OpenStreetMap access tags), jogging makes you flare, and audio plus haptics guide you so you're not staring at the screen. The prototype's pocket mode already does spoken directions.
- **Noon in low-rise suburbs** has almost no shade. Those areas play at golden hour, or at night with the Second Sun.
- **Name.** Check trademarks before using "Second Sun" publicly.

---

## 10. First build

1. **Shadow engine and map.** Load the buildings around you, draw real-sun shadows on the map and in AR, and scrub through the day. It can be tested on a desktop. This step alone produces the proof shot and the GPS risk check.
2. **Rules, solo.** Exposure, penumbra and flare, against a scripted Second Sun, plus the Daily Crossing.
3. **Multiplayer room.** The Keeper moves the Second Sun from a laptop while Shades play on phones.
4. **Clip recorder.**

After that: the henge calculator and events, infection, and audience mode.
