# Layr Games

Real-world games for iPhone: **Capture the Flag**, **Zombie Apocalypse** and **Wander**. What the games are and why they work the way they do is in [`docs/GAMES_DESIGN.md`](../docs/GAMES_DESIGN.md).

## What's here

| Path | What it is |
| --- | --- |
| `rules/` | The game rules, in plain JavaScript with no dependencies: fields, tagging, flags, jail, tools, zombies, the Wander world, computer players, experience. Tested with `npm test`. |
| `rules/tools/` | Scripts that pack the rules into one file for the app, write the sample data the Swift tests read, and generate the sound effects. |
| `ios/GameCore/` | Swift package, no screens: runs the packed rules inside the app, works out what the screen should say, and runs one game session. Tested with `swift test`. |
| `ios/LayrGames/` | The SwiftUI app: title, character, setup, field map, lobby, play, results, journal. `Style.swift` holds the look (colours, type, frames, buttons, crests); the game scene is the game's own 3D world (`WorldScene.swift`, drawn by the files in `World/`), with Apple's map as the other choice and the fallback. |
| `ios/project.yml` | XcodeGen spec. The `.xcodeproj` is generated, not committed. |
| `world/` | The game world: turns open map data for any place into a 3D scene in the game's style. `npm run build` packs it into `ios/LayrGames/World/`. Tested with `npm test`. |
| `server/` | The game server for playing with friends: a Cloudflare Worker that runs one shared game per five-letter code. Tested with `npm test`. |

The rules live in one place and are used twice: the app runs them on the phone for games against the computer, and the server runs the very same file for a shared game.

## Run it on your iPhone

You need a Mac with Xcode 16 or newer.

1. Install XcodeGen (needs [Homebrew](https://brew.sh)):
   ```bash
   brew install xcodegen
   ```
2. Generate and open the project:
   ```bash
   cd games/ios && xcodegen generate && open LayrGames.xcodeproj
   ```
3. In Xcode, select the **LayrGames** target, open *Signing & Capabilities* and pick your team. A free Apple ID is enough to run on your own phone.
4. Plug in your iPhone, choose it at the top of the window, press Run.

To keep your own bundle ID and team between runs, create `games/ios/Secrets.xcconfig` (it is git-ignored):

```
LAYR_GAMES_BUNDLE_ID = com.yourname.layrgames
LAYR_DEVELOPMENT_TEAM = ABCDE12345
```

**First thing to try:** pick a game, make a character, and switch on *Practice at my desk*. You walk with an on-screen thumb stick, so you can learn every rule before going outside. Then switch it off and play in a park.

## Playing with friends

Shared games need the game server running. It fits Cloudflare's free plan and takes a few minutes to put up, once.

1. On your Mac, with [Node.js](https://nodejs.org) installed:
   ```bash
   cd games/server && npm install
   ```
2. Sign in to Cloudflare (this opens your browser):
   ```bash
   npx wrangler login
   ```
3. Put the server up:
   ```bash
   npx wrangler deploy
   ```
   The last lines it prints include the server's address, like `https://layr-games.yourname.workers.dev`.
4. Check that it can run a game (two pretend phones play for a few seconds):
   ```bash
   node test/live.mjs https://layr-games.yourname.workers.dev
   ```
5. Tell the app where the server is. Either type the address into the app (*With friends* on the setup screen, or *Join a game*), or build it in so nobody has to: add this line to `games/ios/Secrets.xcconfig`, the name only, with no `https://`:
   ```
   LAYR_GAME_SERVER = layr-games.yourname.workers.dev
   ```

**To play:** one person picks Capture the Flag or Zombie Apocalypse, chooses *With friends*, sets the game up and presses *Open a lobby*. Everyone else presses *Join a game* on the front screen and types the five-letter code. For a first try, switch on *A desk game* so everyone can play from a chair.

Every phone in a game needs the same build of the app and the same server address. Anyone who has the address can open games on it, so share it only with the people you play with for now.

## Getting it onto the App Store

1. Join the Apple Developer Program (99 USD a year). A free Apple ID cannot publish.
2. In App Store Connect, create the app with the bundle ID you chose.
3. In Xcode: *Product > Archive*, then *Distribute App > App Store Connect*.
4. Use TestFlight first. It lets up to 100 people install the build from a link without review, which is the right way to run the first real games.
5. For review you will need: a privacy policy web page, screenshots, an age rating, and answers about location use. The app asks for location only while in use, keeps following you when the phone is locked during a game (so it carries the *location* background mode), and can speak warnings with the screen off (the *audio* background mode). Apple will ask why; the reasons are in the design doc.

Things to settle before submitting: a name (Layr is a working title) and the privacy policy.

## Changing the rules

```bash
cd games/rules && npm install && npm test
```

After changing anything in `rules/src`, repack so the app picks it up:

```bash
npm run build
```

This rewrites `ios/GameCore/Sources/GameCore/Resources/rules.js` and the sample data under the Swift tests. Commit both. The build check fails if they are out of date.

## Build checks

`.github/workflows/games-ios.yml` runs on GitHub's machines for every push that touches `games/`:

- the rules tests;
- the game world's tests, and that the copy inside the app is up to date;
- the game server's tests, then a real local server with two pretend phones playing a game over WebSockets;
- the Swift core tests on a Mac, including a whole game played through the rules as the app runs them;
- an unsigned build of the app for iPhone;
- a run in the iPhone simulator that photographs every screen (download the *screens* file from the run's page).

What these cannot check: real GPS, the compass, sound, pulses, a shared game between real phones on a mobile network, and how any of it feels in a field. That needs phones outdoors.
