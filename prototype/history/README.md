# Layr history prototype

A phone web app that shows the history of the ground you are standing on, from today back to bedrock. It is separate from the Layr drops prototype in the folder above and shares nothing with it.

No build step. Open `index.html` over HTTPS (GPS, the compass and the sign-in all need it). GitHub Pages serves it at `/history/`.

## What it does

- **Sign-in.** The first visit on a device creates a username and password. There is no server: the password derives a key (PBKDF2, AES-GCM) that encrypts your Claude API key in the browser's storage. Someone who opens the link on another device has no key and cannot spend your credits.
- **Map.** Your position, a five-mile ring, and every dated record inside it. Drag the time dial and the map redraws for that period: colours, relief and paper change, today's streets thin to drawn lines and fade, and each pin appears only in the years it existed. Buttons: 3D (terrain and buildings), today's streets on or off, show the whole radius, centre on me.
- **Period sheets.** From about 2000 back to the 1880s the map is replaced by the US Geological Survey sheet that was current in the year on the dial: the scan itself, set to the ground, changing from one survey to the next as you go back. The credit line at the foot of the map names the sheet and switches between it and the drawn map. The report lists every survey of the spot.
- **Dated streets and buildings.** Where OpenHistoricalMap has them, the streets, buildings, piers and walls recorded as standing in the year on the dial are drawn in ink, and where that record is full (lower Manhattan back to 1621, central London, Boston) it replaces the faded modern plan. Used for the years before the first survey sheet and outside the United States.
- **Deep-time position.** Past fifteen million years the readout gives the latitude this ground lay at, and the report lists where it has been, from the GPlates plate model (a reconstruction, labelled as one).
- **Time dial.** Steps of decades near the present, then centuries, then thousands and millions of years, ending at the age of the bedrock mapped under you. Dots on the dial show where the records are.
- **Ground view.** A 360° illustrated panorama you aim with the phone (or drag). Bearings are true, the skyline is cut from real elevation data, and the sun is where it is now. Finds stand on the ground at their real bearing; farther ones are smaller and nearer the horizon. Tap one for a short card, then Read more or Route.
- **Field report.** Tap the place name: where the place came from, what happened here, the larger story it belongs to, what is under your feet from the surface down, the surveyed sheets, the land before the map, what lived here, and every find nearest first. Without a Claude key it is assembled from the records and says so at the top; passages from the Wikipedia article about the place are quoted and credited.
- **Life of the time.** Before the located records begin, the map and ground view carry the animals and plants recorded in the rocks of the wider region (Paleobiology Database). No record ties them to a spot inside the radius, so each is set down at an arbitrary point near you, labelled as placed for exploring, with the distance and direction to where the fossil was found.
- **One true story.** One thing about this ground worth telling someone, found and told as a story. With a Claude key the app sends the located records to Claude with web search turned on (up to eight searches) so it can read local histories, marker texts, newspapers and archives for the exact spot, pick one event, and write 350 to 500 words that open inside the moment and are placed from where you stand. The page shows each search as it is made and the text as it is written. It ends with where to look, what is left, what the account rests on and the pages used. Listen reads it aloud; Take me there turns the dial to the day and shows the place; Another story asks for a different one, and with the dial moved off today, one from about that time. Without a key it quotes the record that most looks like an event and says it is not a story. If the key's organisation has web search turned off, the story is written from the located records alone and says so.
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
| Fossil collections, and the animals and plants of the wider region | Paleobiology Database |
| The article about the town or neighbourhood (origin, name, setting) | Wikipedia |
| Dated streets, buildings and shorelines | OpenHistoricalMap vector tiles (CC0 data) |
| Where the ground sat in deep time | GPlates Web Service, PALEOMAP model |
| Period map sheets, 1880s to 2000s (United States) | USGS Historical Topographic Map Collection, public domain, read from the Survey's public bucket |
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
- `js/topo.js` period sheets: finds the surveys covering a spot, reads the part of a scan around it with ranged requests, and sets it to the ground from the sheet's own projection
- `data/topo/` one small index file per degree square (103,158 sheets), built by `data/build_topo_index.py` from the Survey's `topomaps_all.csv`
- `js/paleo.js` prehistoric settings read from the rock column, and their map textures
- `js/main.js` state and interface
- `vendor/` MapLibre GL JS 5.24.2 and the Anthropic SDK 1.23.0 bundled for the browser; `vendor/fonts/` Archivo and Newsreader variable fonts (SIL Open Font License)

## Design

One solid panel anchored to the bottom edge holds the controls; nothing floats over the map but the title, lettered straight onto it. The year is the largest thing on the screen, and its typeface, width and weight change with the period (wide grotesque today, condensed around 1900, a serif for the printed-map centuries, light and wide in deep time). Colour comes from the period's palette; the one accent is kept for the selected thing and the next action. Reference points were the 2026 Apple Design Award winners and finalists and Flighty's airport-board rule of one line per fact.

## Not done yet

- Period sheets cover one quadrangle at a time: near a sheet's edge the neighbouring sheet is not fetched, and the drawn map shows beyond it. Outside the United States there are none yet.
- Old shorelines: today's water is still drawn under the dated streets, so made land (Battery Park City, Boston's Back Bay) shows as land in years before it existed.
- Ancient coastlines from GPlates as a map layer; only the latitude is used now.
- Sanborn fire-insurance sheets for town centres.
- Web search is used for the one story only; the field report is still written from the located records.
- The story request has only been run against a simulated API, not with a real key.
- A recorded narrator voice; it uses the phone's voice now.
- Native iOS build.
