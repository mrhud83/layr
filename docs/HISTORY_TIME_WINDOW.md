# Layr History: the Time Window

The app's main view: a **window into the past that you look around in by moving your phone.** It isn't the camera and it isn't AR. It's an **illustrated, real-terrain panorama of where you're standing, drawn as it was in each era.** Swipe to slide further back in time. Turn to find where the historical gems around you are. Look down to learn about the ground under your feet.

---

## 1. What you see and do

| Gesture | What happens |
|---|---|
| **Move the phone around** | The view turns with you, like looking through a window: left and right all the way round, up to the sky, down to the ground. The phone's motion sensors and compass drive it, so it always faces where you're facing. |
| **Swipe down** | Slide one layer further back in time. The scene changes era: the new layer rises up from the ground like sediment and redraws the world. Swipe up to come back toward today. |
| **Look at a marker** | Finds sit in the scene in their real direction and distance. Point the phone at one and it shows its line and distance. Tap it to open the find. |
| **Look down** | The ground opens into the **core column**: the cross-section under your feet. The **overview of where you're standing** appears with it: the spot's story across all eras. |
| **Look up** | The sky of that era (see section 3). |
| **Overview button** | The same overview of this spot, at any time, without looking down. |
| **Play / Read** | Every find and the overview can be played (narrated) or read (the visual story panels). This follows the Listen / Look / Both setting. |
| **Camera button** | Switches to **AR markers**: the live camera replaces the illustration, and only the markers stay, pinned to the same real directions (section 5). |
| **Map button** | Switches to the map view, for walks and drawing routes. |

A thin **era strip** runs down the right edge: the layers as coloured bands, with the current one lit and spotlight layers marked with a gold seam. You can tap a band to jump straight to it.

---

## 2. The real terrain, in every era

The panorama is built on the **real shape of the land** around you, so the hills, valleys, ridges and mountains are where they really are on the horizon.

- **Elevation:** the free AWS Terrain Tiles (the same source as Layr's AR prototype). A mesh is built around you: detailed for the first 2 km, coarser out to about 15 km, plus far ridgelines for the skyline out to about 40 km where there are mountains.
- **Today's features:** water, roads, building footprints and named peaks from OpenStreetMap, simplified into the illustration style.
- **The terrain changes honestly with time:**

| Era | The land |
|---|---|
| Today back to the Ice Age | Today's terrain. Hills and valleys are mostly the same on this timescale. Rivers, shorelines and sea level change where the data says so. |
| The Ice Age (if your spot was under ice) | You stand on the **surface of the ice sheet**. Today's terrain is buried below it, and the ice surface sits at its reconstructed height, often hundreds of metres to a kilometre above you. Peaks that poked through the ice (nunataks) stand out. |
| The Ice Age (ice-free) | Today's terrain, with tundra or steppe, lower sea level and the ice front on the horizon if it was within view. |
| The age of mammals and earlier | Today's mountains mostly didn't exist yet, so the land is **not** today's terrain. It's drawn procedurally to match the environment the rock and paleogeography say: a sea floor, a coastal plain, a river delta, dunes. Today's skyline shows only as a faint dotted line, so you can still orient yourself, labelled *"today's hills"*. |

---

## 3. How each era is illustrated

Each layer has its own **illustration style** and its own **procedural world**, built from real data where it exists and filled in generically where it doesn't.

| Layer | Style | What the world contains |
|---|---|---|
| Living memory | Clean modern linework, muted colour | Today's buildings, but only those that existed then; demolished buildings from the finds return as outlines |
| The industrial age | Engraving and lithograph: cross-hatching, sepia | **Only buildings with a construction date before the era** (from OpenStreetMap and Wikidata dates); railways, mills, bridges and factories from the finds, placed where the records say; fields where farms were |
| Settlers and empires | Woodcut, earth tones | Early farms, roads and buildings from the finds; mostly open land and forest |
| First peoples | Soft natural painting | Pre-settlement vegetation for this region; known sites and trails from the finds |
| The Ice Age | Cold watercolour | The ice sheet, or tundra and steppe; mammoths, mastodons and other megafauna found nearby, at a distance, in silhouette |
| The age of mammals | Naturalist plate | Forests or grasslands for the environment, with animals from the nearby fossil record |
| The age of dinosaurs | Scientific paleoart | The environment the rock shows: **under the sea** (the surface far above, light from above, ammonites, sea reptiles), a fern and conifer floodplain, dunes; animals from the nearest finds, at a distance |
| Before the dinosaurs | Older engraving | Coral reefs and trilobite seas, coal swamps of giant club mosses, early forests |
| Deep origins | Sparse, high-contrast | Bare volcanic rock, early oceans, microbial mats |

**The sky** follows the era too: today's sun position at the real time of day, sepia skies for the industrial age, a pale Ice Age sky, a hazy Cretaceous sky. Under the sea, "up" is the water surface.

### Real or illustrated: being honest about it
- Things placed **from records** (a mill, a church, the ice-sheet edge, a fossil animal) are drawn crisply and have a marker you can tap for the find.
- **Generic filler** (trees, fields, waves, ferns) is drawn softer, to set the scene.
- A small label in the corner says *"Illustration based on records and the local environment"*, and every placed object links to its source.

### Making the illustrations
- **Rendering:** RealityKit with a virtual camera (no AR session), driven by Core Motion attitude referenced to true north. Stylized materials (ink outlines, hatching, paper grain, limited palettes per era) are built as shader graphs in Reality Composer Pro, which is free with Xcode. If RealityKit's stylization isn't enough, the fallback is Metal shaders, or Unity embedded in the app.
- **Asset kits:** about 10 small low-poly kits made in **Blender** (Mike has it), drawn to match the styles: buildings by era (house, church, mill, barn, factory, rail line, fort, ship), vegetation by biome, ice and water, and animal silhouettes. Kits are reused everywhere, so any place on Earth can be drawn from the same parts.
- **Placement from finds:** when Haiku extracts a claim, it also tags *what the thing was* (building type, rough size, material, use). The scene builder uses that tag to pick the asset and place it at the find's location. *"A two-storey brick boarding house, 1887"* becomes a brick house at that spot in the industrial-age layer.

---

## 4. Markers: finding the gems around you

- Each find is a **marker in its real direction**, placed on the terrain at its real distance. Markers far away appear smaller and higher on the horizon. A small ring under each one shows its closeness: ● right here, ◐ on this block, ○ nearby.
- **Spotlight finds** have a soft gold glow, so they're easy to spot as you turn.
- **Point at a marker** (it crosses the centre of the screen) and its line and distance appear: *"Pruett's mill dam · 1834 · 240 m"*.
- **Tap a marker** to open the find, then:
  - **Play** or **Read** it
  - **Show me**: walk there with the route or straight-line options, and approach mode (see the spec, screen 9)
- **Markers can be hidden by hills.** A find behind a ridge shows as a dotted outline through the terrain, so you know it's there.
- **Markers belong to their era.** Swipe to the Ice Age and the marker for the mammoth tusk appears; swipe back to 1890 and the mill appears. A faint tick on the era strip shows which layers have markers in the direction you're facing.

**Compass accuracy:** phone compasses can be off by 10 to 20 degrees. The illustration doesn't suffer from this, because it turns with you. For markers, Layr steadies the heading using the motion sensors. You can also **nudge the view**: drag sideways once to line up a visible landmark, such as a hill or the church spire, and it's saved for this spot.

---

## 5. AR markers mode

The **camera button** switches from the illustration to the live camera.
- The terrain and illustration disappear. **The markers stay** in the same real directions and distances, over the real view, along with the find lines and distances.
- It uses the same AR overlay approach as Layr: ARKit world tracking aligned to compass heading, with positions from GPS, and the heading nudge above.
- **Swiping still changes era**, which changes which markers are shown.
- **Show me** works the same here, with the glowing ground path for Walk me there.
- One tap switches back to the illustration.

---

## 6. Looking down: the overview of where you're standing

Tilting the phone toward the ground opens the earth beneath you into the **core column**, in the current era's style, with the current layer highlighted.
- **The overview card** comes up with it: the story of this exact spot across all eras, built like Explore here's opening chapter. It starts with the narrowest find and widens out, then moves down through the spotlight layers to the rock.
- **Play** narrates it, **Read** shows it as panels, and **Explore here** turns it into the full 5, 15 or 30 minute exploration.
- Tilting the phone back up returns to the panorama, in the same era.

---

## 7. Practical notes
- **Performance:** a 30 fps cap, terrain level of detail, and the scene for each era built in the background as research comes in. The next and previous eras are kept ready so swiping is instant.
- **Battery:** the window dims and drops to a low frame rate after a few seconds with no movement. In Listen mode with the phone in a pocket, it stops rendering entirely.
- **Live building:** the scene fills in as the dig finds things. A newly placed object fades in with a soft tap, so the window itself shows the dig happening.
- **Offline:** terrain and each era's scene for this spot are cached with the dig results.

---

## 8. In v1 and later

| In v1 | Later |
|---|---|
| Illustrated panorama on real terrain, turning with the phone | Animated scenes: smoke from the mill, moving water, animals walking |
| Swipe through all 11 layers with an era strip | Hand-painted backdrops for power sessions (Mount Vernon in 1790, drawn from records) |
| One style per layer, from a shared asset kit made in Blender | Sound positioned in 3D (the mill to your left) |
| Find-driven placement of records-based objects; only buildings that existed in the era | Historic maps draped onto the terrain |
| Ice-sheet surface, sea level, and deep-time environments | Full AR reconstruction of the past |
| Markers with closeness, spotlight glow, hidden-by-hills outlines, heading nudge | |
| Look down for the core column and overview; overview button | |
| AR markers mode with the camera | |
