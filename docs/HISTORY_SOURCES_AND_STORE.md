# Layr history: sources, and a shared store that grows

Written 2026-12-18 for the prototype in `prototype/history`. Two questions: which sources are worth wiring in, and how reports should be stored so they are written once and get richer as people use the app.

Where a line says "checked", I confirmed it against the source's own documentation or a live request on that date. Where it says "to confirm", it is from general knowledge and needs a check before we build on it.

## 1. Sources

The app needs facts that are **located** (a coordinate, not a town), **dated**, and **quotable**. Ranked by how much each adds.

### In the prototype now (all checked with live requests)

| Source | Gives | Limits |
|---|---|---|
| Wikipedia geosearch | Every article with coordinates in the radius, intro text, a picture | Rate limits bursts hard (429). One request at a time. CC BY-SA text |
| Wikidata | Dates, heritage listings, and listed places that have no article | Many listed places have no date. CC0 |
| Macrostrat | The bedrock unit mapped at the exact point, with age and rock type | CC BY |
| Paleobiology Database | Fossil collections with coordinates and ages | Coordinates are often only to the nearest minute; the record says so and the app marks those approximate |

### Added since: period maps and the life of the region

- **USGS Historical Topographic Map Collection** (public domain). 103,158 scanned sheets, 1879 to 2006, as GeoTIFFs on the Survey's public bucket `prd-tnm.s3.amazonaws.com`, which answers ranged, cross-origin requests. The app keeps a small index per degree square (`prototype/history/data/topo/`, built from the Survey's `topomaps_all.csv`), picks the newest sheet not later than the year on the dial, fetches only the JPEG tiles around the reader (about 1 MB), and sets them to the ground from the projection written in the file (Polyconic, Transverse Mercator or Lambert Conformal Conic, mostly on the 1927 datum). Checked against live files; the projection code agrees with PROJ to the centimetre. Known faults: a few files carry a wrong scale (detected, and the survey before is used instead), and a sheet stops at its own edge.
- **Paleobiology Database, wide search.** Occurrences within 70 km (widening to 200 km) grouped by genus give the animals and plants of each period; birds and dinosaurs are told apart with a second query, because the database files both under Reptilia. They carry no position inside the radius, so the app says so and places them near the reader.
- **Wikipedia article for the place.** The full text of the nearest town or neighbourhood article supplies origin, name and setting. Quoted with credit when there is no Claude key; given to Claude as source when there is.

- **OpenHistoricalMap vector tiles** (`vtiles.openhistoricalmap.org/maps/ohm/{z}/{x}/{y}`, cross-origin allowed, checked live). Layers `transport_lines`, `buildings`, `water_areas`, `other_lines` filtered on `start_decdate` and `end_decdate` to the year on the dial. Coverage is uneven: 431 dated streets and 416 dated buildings in one lower-Manhattan tile, one railway at Princeton.
- **GPlates Web Service** (`gws.gplates.org/reconstruct/reconstruct_points`, PALEOMAP model, cross-origin allowed, checked live). Nine requests give the latitude of the spot from 20 to 500 million years ago. It is a model result and is labelled as one.

### Add next, in this order

1. **OpenStreetMap `historic=*` features (Overpass).** Memorials, ruins, milestones, boundary stones, archaeological sites, old rail beds, often with `inscription` and `start_date`. This is the most precise layer available anywhere and it is global. ODbL. To confirm: query cost for a five-mile box.
2. **National Register nomination files.** Wikidata tells us a place is listed; the nomination form holds the actual account: builder, dates, who lived there, why it was listed. NPS publishes the locations as a public map service (`mapservices.nps.gov/.../cultural_resources/nrhp_locations/MapServer`, data to August 2024, checked that it exists; to confirm that its layers can be queried by point). The forms are PDFs in NPGallery, keyed by the reference number Wikidata already holds.
3. **Chronicling America and the loc.gov API.** Digitised newspapers, searchable by place and date. This is where verbatim quotations come from ("The fire began in Mr. Olden's barn at ten o'clock"). Any loc.gov page returns data with `?fo=json` (checked in LoC's documentation). Public domain for pre-1929 papers.
4. **Period maps as a layer.** Two sources, and both would make the map morph into the real thing instead of a restyled modern map:
   - **USGS Historical Topographic Map Collection**: done, see "Added since" above. Still to do: fetch the neighbouring sheet at a sheet's edge.
   - **Sanborn fire insurance maps**: almost 700,000 sheets at the Library of Congress showing every building's footprint, material and use, 1867 to the 1950s. Metadata is public domain (checked). Sheets are not georeferenced, so they would open as a document, not a map layer, at first.
5. **OpenHistoricalMap.** (Now in: see "Added since".) A sister project to OpenStreetMap where every street and building carries a start and end date. Its vector tiles carry `start_decdate` and `end_decdate`, and there is a MapLibre plugin that filters by date (checked). Where a town has been mapped, the dial could show the streets that existed that year. Coverage is patchy, so it is an enhancement where present, never the base.
6. **Native Land Digital.** Territories, languages and treaties for a coordinate. Checked: every request needs an API key, and their Data Sovereignty Treaty asks that the data **not be stored or redistributed** without permission, with attribution always. So this one is queried live, shown with credit, and kept out of the shared store unless they agree.
7. **Historical Marker Database (hmdb.org).** Marker inscriptions with coordinates, which are exactly the short located texts this app wants. I found no public API and could not confirm the licence. Ask the editors before using it; do not scrape.

### Worth a look later (all to confirm)

- **General Land Office survey notes and plats (BLM).** The first surveyors walked every section line and wrote down trails, villages, springs and the trees they blazed. The best source for the land before settlement, west of the original colonies.
- **GPlates web service.** Computes where a coordinate sat on the globe at a given age, which gives the deep end of the dial a fact ("this spot was 8 degrees north of the equator").
- **Wikimedia Commons geosearch** for dated photographs taken near the point.
- **USGS GNIS** for historical place names, and state historic preservation office inventories, which list far more than the National Register but have no common interface.
- Outside the US: Historic England's list, national registers through Wikidata's heritage property, Europeana.

## 2. What is wrong with how it works today

Each phone does everything itself: fetches the records, asks Claude to write the report, and caches the result in that browser. Three costs:

- The same spot is researched and paid for again by every person and every device.
- Nothing accumulates. A story written for a house today is thrown away.
- Sources that cannot be called from a browser (PDF nomination forms, newspaper search at volume, anything needing a secret key) are out of reach.
- Wikipedia throttles traffic that does not identify itself. During testing from a cloud address it answered "too many requests" after a handful of calls, and the app fell back to Wikidata alone (fewer descriptions, pictures and dates). A phone on a home or mobile connection should fare better, but a server that fetches once, identifies itself as Wikimedia asks, and stores the result removes the problem.

## 3. A shared store

Your idea is right, with one refinement: **store facts and writing separately, and key everything to the ground, not to the user.**

### Three layers

1. **Records.** One row per real thing: a house, a battle, a fossil bed. Keyed by its source's own ID (Wikidata QID, National Register number, OSM ID, PBDB collection). Holds coordinates, date range, the verbatim source text, the source link, the licence and the date fetched. The same house found through three sources becomes one record with three citations; Wikidata IDs join most of them, and name plus distance catches the rest.
2. **Cells.** The world cut into small hexagons (H3, about a third of a mile across). Each cell remembers whether it has been researched, when, and from which sources. A five-mile circle is a known list of cells, so the phone asks for those cells by name and gets every record at once. No search, and each cell is a small file that can be cached at the network edge.
3. **Writing.** Kept apart from records so it can be rewritten without losing facts:
   - a **story** per record, written once and read by everyone who taps that pin;
   - a **report** and one-minute script per standing spot (a finer cell, about a city block, because "where you stand" changes street by street);
   - a **tour** per route.
   Each piece of writing lists the record IDs it was written from.

### How it grows

- **First visit to an area** costs what it does today, and fills its cells.
- **Second visitor** standing two blocks away gets all the records and stories instantly. Only their own "where you stand" paragraph is new.
- **Deepening.** A cell that people keep visiting earns a slower pass in the background: nomination forms, newspapers, period maps. New records join the cell. A report is rewritten only when the records under it have changed enough to matter, and the old version is kept.
- **People.** Later, a visitor can add a photograph, a correction or a family account to a record. These go in as their own source, labelled, and reviewed before they reach the narration.

### What this requires

- **Writing must move off the phone.** If phones wrote Claude's output into a shared store, anyone could put anything in it. A small server function has to do the research and writing, and it holds the API key.
- **That also fixes the sign-in properly.** The lock I added today protects your key on your device. With a server, the key never reaches any phone, accounts are real, and each account can have a daily limit.
- **Every sentence stays traceable.** Stories keep their record IDs, so a claim can be traced to a source, and anything from the model's general knowledge stays marked as background, as it is now.
- **Licences are respected per source.** Wikipedia text is stored with attribution; Native Land Digital is never stored.

### Recommended build

A separate Supabase project for this app (not the drops one): accounts, a Postgres database with the three layers, and server functions for research and writing. It is one service to run, and its geographic extension handles the "same house, different source" matching. Cloudflare Workers with D1 would also do; I would only pick it if cost at scale becomes the concern.

Order of work:

1. Accounts and a server function that holds the key and writes the report. The phone stops holding the key.
2. Records and cells. The phone reads cells first and only asks for research on empty ones.
3. Stories and reports stored and reused.
4. New sources, starting with OpenStreetMap historic features and National Register forms, feeding the same record table.
5. The background deepening pass.

Steps 1 to 3 change nothing the user sees except speed. Step 4 is where the history gets visibly richer.

## Sources consulted

- [Native Land Digital API docs](https://api-docs.native-land.ca/) and [API key and treaty](https://api-docs.native-land.ca/get-and-use-your-api-key)
- [USGS topographic map access points](https://www.usgs.gov/index.php/the-national-map-data-delivery/topographic-map-access-points) and [topoView overlay service](https://ngmdb.usgs.gov/arcgis/rest/services/topoview/ustOverlay/MapServer)
- [National Register dataset on Data.gov](https://catalog.data.gov/dataset/national-register-of-historic-places) and [NPS nrhp_locations service](https://mapservices.nps.gov/arcgis/rest/services/cultural_resources/nrhp_locations/MapServer)
- [OpenHistoricalMap reuse](https://wiki.openstreetmap.org/wiki/OpenHistoricalMap/Reuse), [OHM Overpass](https://wiki.openstreetmap.org/wiki/OpenHistoricalMap/Overpass), [maplibre-gl-dates](https://cdn.jsdelivr.net/npm/@openhistoricalmap/maplibre-gl-dates@1.3.0/README.md)
- [HMDB about page](https://hmdb.org/about.asp)
- [loc.gov JSON API requests](https://www.loc.gov/apis/json-and-yaml/requests/), [Sanborn collection](https://www.loc.gov/collections/sanborn-maps/about-this-collection/), [Sanborn data package](https://data.labs.loc.gov/sanborn/README.html)
