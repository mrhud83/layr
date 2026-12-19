# Layr iPhone app (Phase 0)

Native Swift app for Layr. Phase 0 proves two things before we build the real player:

1. **Triggers work.** A walk's stops fire at the right places, tested with a simulated walk at your desk and a real walk around your street.
2. **Precise positioning works.** Google's ARCore Geospatial API (VPS) can pin a 3D marker to a spot, and the marker comes back to the same spot later. Passing means it lands within about 1 m.

The web prototype in `/prototype` is untouched.

## What's here

| Path | What it is |
| --- | --- |
| `LayrCore/` | Swift package with no UI: the experience format, geo math, the trigger engine and the simulated walk. Fully unit tested. |
| `Layr/Sources/` | The SwiftUI app: home screen, walk map, stop card, positioning test. |
| `Layr/Resources/test-walk.json` | A five-stop loop (about 250 m) that moves to wherever you are. |
| `project.yml` | XcodeGen spec. The `.xcodeproj` is generated, not committed. |
| `Config.xcconfig` | Shared settings. Pulls in your `Secrets.xcconfig` if it exists. |
| `Secrets.example.xcconfig` | Template for your API key and bundle ID. |

## One-time setup on your Mac

You need a Mac with Xcode 16 or newer and an iPhone that can run ARKit (iPhone XS or newer).

1. Install XcodeGen: `brew install xcodegen` (needs [Homebrew](https://brew.sh)).
2. Get an ARCore API key:
   - In Google Cloud Console, create a project and enable the **ARCore API**.
   - Create an API key under *APIs & Services > Credentials*. Restrict it to iOS apps with your bundle ID.
   - The Geospatial API has a free tier. If Google asks for a billing card, stop: Phase 0 shouldn't need one.
3. Copy `Secrets.example.xcconfig` to `Secrets.xcconfig` and fill in your key and a unique bundle ID, such as `com.yourname.layr`. This file is git-ignored, so the key never reaches the public repo.
4. Generate and open the project:
   ```
   cd ios
   xcodegen generate
   open Layr.xcodeproj
   ```
5. In Xcode, select the **Layr** target > *Signing & Capabilities* and pick your team (your free Apple ID works).
6. Plug in your iPhone, select it as the run destination, and press Run. The first time, approve the developer profile on the iPhone under *Settings > General > VPN & Device Management*.

A build from a free Apple ID stops opening after 7 days; just run it from Xcode again.

## The two tests

**Test walk around you.** The walk moves to your location when the screen opens.
- *Simulated:* press Walk to watch a GPS-like dot walk the loop with realistic noise. Stops fire as it enters each circle.
- *Live GPS:* walk the loop for real. Stop 3 only fires when you face north, and stop 4 only after you stand still for five seconds.

**Precise positioning test.** Needs the ARCore key. Go outside on a street with Street View coverage.
1. Point the camera at buildings and signs until the position meter shows about ±1.5 m or better and heading ±5° or better (it turns green).
2. Stand over a spot you can find again (a crack in the sidewalk, a corner of your driveway) and tap **Place 2 m ahead**. A pin appears 2 m in front of you and the spot is saved.
3. Close the app fully, walk away, come back, reopen the test, wait for green, and tap **Restore**.
4. **Pass:** the pin lands within about 1 m of the same physical spot. Try it a few times and at different times of day.

## How triggers decide (LayrCore)

A stop counts as in range when `distance − accuracy ≤ radius`, so a fuzzy fix that could be inside the circle still counts. Fixes worse than 25 m (or a stop's own `maxAccuracy`) are ignored, so a bad fix can't fire a small stop. Leaving needs `distance > radius + exitBuffer`, which stops flicker at the edge. Stops can also require a facing direction, a dwell time, a previous stop, or time-of-day hours.

## Build checks

`.github/workflows/ios.yml` runs on every pull request that touches `ios/`: it runs the LayrCore tests and builds the app for iPhone (unsigned, without a key) on GitHub's Mac machines. The repo is public, so these runs are free.
