# Layr Games: design

Real-world games played on foot, with the phone as a beacon and a tool. This is the design the first build follows, the decisions made where the brief left a question open, and what is still to decide.

The app is `games/` in this repo. It is separate from the history app.

## Principles

1. **Heads up.** The phone is not something you stare at. Each moment has one big line on screen ("YOU HAVE THE BANNER"), a sound, a spoken sentence for the big events, and a pulse in your hand that speeds up as someone gets closer. You should be able to play with the phone at your side.
2. **You cannot see other players.** Enemies are never drawn on the map and their positions never reach your phone at all. You get a four-step warning instead: nobody near, someone near (60 m), close (30 m), right on you (15 m). Teammates are shown, unless the captain turns that off.
3. **Quick or deep.** Every game works as plain tag with no reading required. The full game adds health, tools, battles and classes on top of the same rules.
4. **It grows with you.** Experience, levels, ranks, challenges and a collection carry across all three games.
5. **A modern role-playing game, laid over the real world.** The scene is the ground you are standing on: a tilted 3D satellite view, darkened, with territories, fences and finds drawn onto it. Around it sits the kit of a current action RPG: your crest and health top left, a small map top right, a compass strip, diamond item slots and a ring of actions under the right thumb. Dark, forged-metal frames, gold hairlines, one serif display face (Marcellus). The first build used 90s pixel art; that was dropped as feeling too old.

## The three games

### Capture the Flag

Two to four territories, one per team, cut like slices of a pie around the middle of the field. Each team has a base with its flag on it. Take an enemy flag and carry it to your own base to score. First to the target (default 3), or the most when time runs out (default 20 minutes), wins.

- **Catching.** You can only be caught on someone else's land, and only by a defender whose land it is, when they get within reach (8 m). On your own land you are safe from tagging.
- **Taking a flag.** Walk within 8 m of it. If you are caught carrying it, the flag goes back to its stand (the captain can instead have it lie where it fell for 30 seconds).
- **Scoring.** Carry it within 10 m of your own base.

**What happens when you are caught** (the open question in the brief). The captain picks one of two:

- *Go to jail* (default). You walk to the jail and serve your time there. **The clock only starts once you are standing in the jail**, and stops if you wander off. Optional *jailbreak* rule: a free teammate who reaches the jail lets everyone on their team out.
- *Walk home.* You walk back to your own base and wait there. Better for small groups, since the jail takes someone out of the game for longer.

Either way you cannot tag, grab or be tagged on the way, and for 20 seconds after release nobody can catch you, so you are not caught again on the jail's doorstep.

**Leaving the field.** Step outside the boundary and a 10-second warning starts (3 m of slack is allowed for GPS drift). Stay out and you are sent to jail like anyone caught.

**The full game adds:**

- *Health.* On enemy land you take fire whenever a defender is within 25 m (4 health a second) and, more slowly, near their flag stand. At zero you are down: walk back to your base and wait a minute to recover.
- *Head to head.* Within 25 m of an enemy you can strike. Damage falls off with distance and depends on your class.
- *Tools*, scattered around the field and found with the scanner:

| Tool | What it does |
| --- | --- |
| Bomb | Thrown up to 35 m. After 4 seconds it stuns and hurts everyone in the blast. You are told who it caught. |
| Wire | Collect three, then set two posts up to 40 m apart to string a fence. Enemies who cross it are stunned. |
| Cutters | Take down one enemy fence nearby. |
| Medkit | Restores health. |
| Shield | Soaks up the next hits for a minute. |
| Cloak | Hides you from enemy warnings for 45 seconds. |
| Radar | Shows where enemies are for 10 seconds, the one exception to the no-map rule. |
| Decoy | Plants a false "someone is near" for a minute. |

- *Stunned means stay put.* The stun only counts down while you stay within 9 m of where you were hit. Walk away and the clock stops.

### Zombie Apocalypse

One field, no territories. Survivors try to last until rescue (default 10 minutes); hunters try to turn them all.

- Survivors get a 30-second head start.
- A hunter within 7 m bites. By default a bite starts a 45-second clock: find an antidote or you turn and join the hunt. The captain can make bites instant.
- Survivors are not fighters. They can **shove** everything within 10 m, stunning it for a few seconds, but only once every 30 seconds. Everything else has to be scavenged: antidotes, flares, barricade wire, cloaks, decoys.
- **Radio parts** are hidden around the field. Each one found brings rescue 40 seconds closer.
- Played alone, the horde grows over time, faster on harder settings.
- You can also play as a hunter.

### Wander

No teams, no clock, no field. The world around you is filled from your location, in 90 m squares, the same for everyone who stands there:

- **Relics**: twelve kinds, five grades of rarity. They stay where they are until you take them.
- **Spirits**: small creatures, each one unique, that change every day.
- **Caches** of experience, also daily.
- **Waystones**: fixed landmarks to walk to.
- Three small **quests** each day (walk a distance, find relics, reach waystones).

Everything found goes into the journal.

## The scanner

Not camera AR. Hold the phone up and turn on the spot, like a star map: each hidden thing within about 70 m shows as a beam in its real direction. Far away it is only an unknown signal; closer, you learn what it is and how far. **You have to walk right up to it (about 7 m) before you can take it.**

## Characters

Five classes, each with a clear strength and a clear weakness, renamed in each world:

| Class | Good at | Weak at |
| --- | --- | --- |
| Guard | Health and a long reach for tagging | Easy to notice |
| Scout | Senses danger from further off | Fragile |
| Shadow | Hard to notice | Short reach |
| Tinker | Bigger blasts, cheaper fences, carries more | Weak strikes |
| Striker | Hits hard and often | Carries little |

You also design a coat of arms (shape, metal, colour, marking), which stands in for your portrait until the game has real character art. Three worlds re-skin every name and every tile: **Realm** (fantasy), **Neon** (future) and **Waste** (after the fall).

## Difficulty and group size

Five settings when playing against the computer: Boot camp, Easy, Normal, Hard, Nightmare. They change how fast opponents move, how far off they notice you, how quickly they react and how hard they hit. Boot camp also hands you one of every tool so you can try them.

Field sizes run from 90 x 55 m (a small park, 2 to 4 players) to 460 x 280 m (a big group). More players should mean a bigger field and, from about eight up, a third and fourth territory.

## Progress

Experience comes from everything: distance walked, flags, tags, tools found, minutes survived, relics. Levels lead to ranks. Fourteen challenges ("Win on Hard", "Survive three apocalypses") give a bonus each.

## Safety

These games send people running around outdoors looking at a phone as little as possible, which is the point, but the app should say so plainly:

- The captain should pick open ground with no roads, water, drops or fences across it. The field screen says this.
- Before the first game the app shows four short safety notes (eyes up, pick safe ground, no game is worth it, an adult sets up games for younger players) and asks the player to agree.
- Spoken warnings and hand pulses exist so that nobody has to read while moving.

## What is built, and what is not

**Built:** all three games against computer opponents, the first-run safety notes, the captain's setup (difficulty, world, rules, field size, shape, position, rotation, moving bases and the jail), the scanner, characters, progress, the journal, sounds, speech and pulses, and a practice mode that walks with an on-screen thumb stick.

**Not built yet:**

1. **Playing with other people.** The rules were written from the start so the same code can run a shared game, with each phone only ever sent what its player is allowed to know. What is missing is the connection between phones. There are two ways to do it, and it is a real choice:
   - *Apple's Game Center.* No server of ours to run or pay for, invitations and friends come free, iPhone only. One phone (the captain's) runs the game.
   - *Our own small game server.* Works for Android later, survives the captain's phone dying, costs a little to run and needs an account set up.
2. **A privacy policy page**, needed for App Store review.
3. **Training missions** that teach one idea at a time, beyond Boot camp.
4. **Character art.** The reference for the look is a painted or 3D hero on every screen. Nothing in this repo can produce that, so a coat of arms stands in for each player. Real portraits or models (made in Blender or bought as a pack) slot in where the crest is drawn.
5. **Mixed reality.** Nothing here blocks a later headset version: the rules and art are separate from the screens.

## Open questions

- Should a caught player's jail time grow each time they are caught?
- Should teammates in the full game be able to heal or revive each other?
- Wander has no other people in it yet. Should you see traces of other players (a relic someone left, a spirit they named)?
- Balance numbers (reach distances, fire damage, how fast the horde grows) are first guesses checked only against computer players. They need a few real games in a real park.
