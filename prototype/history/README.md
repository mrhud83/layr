# Layr history prototype

A phone web app that shows the history of the ground you are standing on, from today back to bedrock. It is separate from the Layr drops prototype in the folder above and shares nothing with it.

No build step. Open `index.html` over HTTPS (GPS, the compass and the sign-in all need it). GitHub Pages serves it at `/history/`.

## What it does

- **Sign-in.** The first visit on a device creates a username and password. There is no server: the password derives a key (PBKDF2, AES-GCM) that encrypts your Claude API key in the browser's storage. Someone who opens the link on another device has no key and cannot spend your credits.
- **Map.** Your position, a five-mile ring, and every dated record inside it. Drag the time dial and the map redraws for that period: colours, relief and paper change, today's streets thin to drawn lines and fade, and each pin appears only in the years it existed. Buttons: 3D (terrain and buildings), today's streets on or off, show the whole radius, centre on me.
- **Time dial.** Steps of decades near the present, then centuries, then thousands and millions of years, ending at the age of the bedrock mapped under you. Dots on the dial show where the records are.
- **Ground view.** A 360° illustrated panorama you aim with the phone (or drag). Bearings are true, the skyline is cut from real elevation data, and the sun is where it is now. Finds stand on the ground at their real bearing; farther ones are smaller and nearer the horizon. Tap one for a short card, then Read more or Route.
- **Field report.** Tap the place name: what is at your position, a survey of the radius, the periods this ground went through, and every find nearest first.
- **History where you are.** A narrated story of the spot, told backwards; the dial and the map travel back in time as it is read.
- **The land before the map.** Past the end of the last ice age the map and ground view stop restyling today's terrain and show the setting the rock column records for each stretch of time (sea, coast, lake, swamp, river plain, desert, ice). Where no rock of an age survives, it says so and shows no landscape.
- **Era styling.** Map, pins, controls and lettering change with the period: a street map today, a survey sheet around 1900, an engraved chart in the 1700s, woodland before that.
- **Routes and audio tours.** Walk, drive or straight line to any find. For walks under two miles, an audio tour is written for what the path passes and each part plays as you reach it.

## Where the facts come from

| What | Source |
|---|---|
| Located records, text, pictures | Wikipedia geosearch |
| Dates, heritage listings, records without an article | Wikidata |
| Bedrock under you, and the rock column that gives the prehistoric settings | Macrostrat |
| Fossil collections | Paleobiology Database |
| Map | OpenStreetMap via OpenFreeMap vector tiles |
| Terrain and skyline | Mapzen terrain tiles |
| Routes | OpenStreetMap routing (FOSSGIS) |
| Place names | Nominatim |

With a Claude API key (Settings), one request writes the overview, the report, local names for each period and a dated, curated list of finds, from those records. Longer stories and tours are written when you ask for them. The prompt holds the model to the records for anything about a specific spot and marks anything it locates itself as approximate. Without a key the app shows the records as they are.

## Files

- `js/time.js` time scale, period palettes, when a find is on stage
- `js/sources.js` record lookups, ranking, routes, skyline, sun
- `js/narrator.js` Claude requests, plain fallbacks, speech
- `js/auth.js` device sign-in and key encryption
- `js/mapview.js` MapLibre style driven by the dial
- `js/ground.js` the panorama
- `js/dial.js` the time dial
- `js/icons.js` the symbol for each kind of place
- `js/paleo.js` prehistoric settings read from the rock column, and their map textures
- `js/main.js` state and interface
- `vendor/` MapLibre GL JS 5.24.2 and the Anthropic SDK 1.23.0 bundled for the browser

## Not done yet

- Historic map sheets (USGS, Sanborn) as a layer.
- Web search during research, for places thin on Wikipedia.
- A recorded narrator voice; it uses the phone's voice now.
- Native iOS build.
