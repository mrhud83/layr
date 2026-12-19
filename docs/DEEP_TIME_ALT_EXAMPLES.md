# Deep Time engine: what its output should look like at three real spots

Proof for `DEEP_TIME_ALT_WILD_FACTS.md`. These are hand-researched examples of what the engine should return at three very different places. They are the start of the gold set the engine is measured against.

Each spot shows:
- **The screen:** the three facts the engine shows first, in screen order.
- **More:** what appears only if "More" is asked for.
- **Cut:** what was found and thrown out, and why.

Each fact has a title, the reading text, a precision tier with distance, a power score, **How we know** (the evidence line the reader sees on tap), the sources, and a checking note (not shown to the reader).

## How these were checked, and what is still needed

Three research passes ran with web search, one per spot. The session's network blocked direct page loads (city, NPS, USGS, MTA, Dia and Landmarks Preservation Commission sites all refused), so **every claim was checked against the passages web search returned from the named pages, not against the full pages**. Where those passages disagreed, the detail was dropped or written as a range. Anything resting only on Wikipedia or a single blog was cut or moved to the reserve.

Before any of this ships, someone should open each URL once. The ones to check first are marked ⚑. This is the same gap the engine's verify step is designed to close, and it shows why that step has to read the actual source.

Precision follows the engine's rule: tiers come from distance and footprint size (spot ≤ 50 m, block ≤ 150 m, neighbourhood ≤ 1 km, region beyond), never from the wording.

---

## 1. The foot of King Street, Alexandria, Virginia

Reference point: King Street at the Strand, by the water (about 38.8047, −77.0396).

A historic hotspot. The problem here is abundance. Dozens of true things cleared a low bar; eight cleared the real one, and the screen shows three.

### The screen

**1. This ground was river**
> In 1749 the riverbank ran along what is now Lee Street, two blocks west, which was then called Water Street. Everything east of it, including the foot of King Street, is made ground: mudflat and shallow bay, filled in by the 1790s.

- **This spot**, 0 m · power 5
- **How we know:** the city's waterfront histories trace the 1749 shoreline along Lee Street; the land under the north side of lower King Street is recorded as one merchant's 1750s fill, banked out to reach his wharf.
- Sources: [City of Alexandria, waterfront history](https://www.alexandriava.gov/go/1899) ⚑ · [Office of Historic Alexandria, waterfront history of lower King Street (PDF)](https://media.alexandriava.gov/docs-archives/historic/info/history/waterfronthistorylowerking.pdf) · [Alexandria Archaeology trail sign, Waterfront Archaeology (PDF)](https://media.alexandriava.gov/docs-archives/historic/info/archaeology/trailsignwaterfrontarchaeology.pdf)
- Checking note: city sources give the end of filling as about 1798 in one place and 1791 in another, hence "by the 1790s".

**2. Ships inside the land**
> Four 18th-century merchant ships have been found buried in the fill along this waterfront: one in 2015, two blocks south, and three in 2018 between Duke and Wolfe Streets. They were sunk or beached and packed with earth as the framework for the new land.

- **This neighbourhood**, 200 to 450 m south · power 5
- **How we know:** excavations before the Hotel Indigo (2015) and Robinson Landing (2018) developments uncovered the hulls; the three 2018 ships were built in the mid-to-late 1700s and buried before 1798.
- Sources: [City of Alexandria, Four 18th Century Ships](https://alexandriava.gov/go/1900) ⚑ · [Smithsonian, Three 18th-Century Ships Found in Old Town Alexandria](https://www.smithsonianmag.com/smart-news/three-newly-discovered-18th-century-ships-found-buried-alexandria-virginia-180969033/) · [City report, Managing a Derelict Merchant Fleet (2023, PDF)](https://media.alexandriava.gov/content/oha/reports/SiteReport2023ManagingDerelictMerchantFleet.pdf)
- Checking note: the strongest fact here is not on this exact spot, and the engine says so. It still leads the second slot on power.

**3. The waterfront was a hill**
> The town began on high bluffs above a crescent bay. Free and enslaved workers cut the bluffs down and dumped them into the river, about 300,000 cubic yards of earth by a conservative estimate, enough to cover more than 14 football fields 10 feet deep.

- **This neighbourhood**, the bluffs lined the bay within a few hundred metres · power 5
- **How we know:** the city's waterfront archaeology sign gives the volume estimate; the city's port history records that free and enslaved people cut down the bluffs and used the soil as fill.
- Sources: [Alexandria Archaeology trail sign, Waterfront Archaeology (PDF)](https://media.alexandriava.gov/docs-archives/historic/info/archaeology/trailsignwaterfrontarchaeology.pdf) ⚑ · [City of Alexandria, Building a Bustling Port](https://www.alexandriava.gov/go/6339)
- Checking note: bluff height is 15 to 20 ft in some city sources and 10 to 15 ft in another, so no number is given.

### More

**The ship's oak came from New England**
> The hull found two blocks south was built of white oak felled in the Massachusetts region sometime after 1741. It was hauled onto the original shore and built into a wharf.

- **This neighbourhood**, about 200 m south · power 4
- **How we know:** tree-ring dating of the hull timbers.
- Sources: [City of Alexandria, Four 18th Century Ships](https://alexandriava.gov/go/1900) · [Wetland Studies and Solutions, Hotel Indigo dendrochronology (2017)](https://wetland-studies-and-solutions.squarespace.com/vol25no6-hotelindigodendrochronology) · [Archaeology magazine](https://archaeology.org/?p=6067)
- Checking note: the 1741 date is for the Hotel Indigo ship only. The Robinson Landing hulls could not be dated ([city dendrochronology report, 2022](https://media.alexandriava.gov/content/oha/reports/SiteReportRobinsonLandingShipsDendrochronology2022.pdf)). Length is 46 to 50 ft depending on the source, so it is left out.

**Torpedoes, then the captured German records**
> The building on the corner of King and Union was a Navy torpedo plant, begun the day after the 1918 Armistice. After the Second World War, most of the German records captured by the Allies and brought to the United States were stored and processed inside it.

- **This spot**, 50 to 100 m · power 4
- **How we know:** the National Archives' history of the U.S. Naval Torpedo Station; a historian's account of where the captured German documents were held.
- Sources: [National Archives, Prologue blog, U.S. Naval Torpedo Station (2024)](https://prologue.blogs.archives.gov/2024/07/24/u-s-naval-torpedo-station/) ⚑ · [G. Weinberg, German war documents (PDF)](https://centraleuropeanhistory.org/wp-content/uploads/2025/10/WeinbergGermanWarDocuments.pdf)
- Checking note: a marker says Nuremberg trial records were kept here too; unconfirmed, so left out. The year storage began is 1948 or 1950 depending on the source, so no year is given.

**The occupation began at this street end**
> On May 24, 1861, the day Virginia's secession took effect, Union troops came down the river by steamer and landed at the foot of King Street. That morning, four blocks up the same street, Colonel Elmer Ellsworth was shot dead pulling a Confederate flag off the Marshall House hotel.

- **This spot**, 0 m for the landing · power 4
- **How we know:** first-hand accounts of troops arriving "at the foot of King St."; the city's account of the Marshall House incident at King and Pitt.
- Sources: [City of Alexandria, First Person Accounts](https://alexandriava.gov/go/1459) ⚑ · [Smithsonian, First Blood](https://civilwar.si.edu/firstblood_intro.html) · [City of Alexandria, Ellsworth and the Marshall House incident (PDF)](https://media.alexandriava.gov/docs-archives/historic/info/civilwar/ellsworthandthemarshallhouseincident.pdf)
- Checking note: the accounts disagree on the order in which regiments landed. Power 4 only: it changes how the street end reads, but leaves the ground itself unchanged.

**A British fleet emptied these warehouses**
> In August 1814, days after the British burned Washington, a British squadron anchored off this waterfront and the town surrendered without a fight. Over five days they loaded about 16,000 barrels of flour, 1,000 hogsheads of tobacco and 150 bales of cotton from the waterfront warehouses.

- **This block** · power 4
- **How we know:** the city's War of 1812 history and the National Park Service's Star-Spangled Banner Trail.
- Sources: [City of Alexandria, War of 1812](https://www.alexandriava.gov/go/1680) · [NPS, Trouble in Alexandria](https://www.nps.gov/stsp/learn/historyculture/trouble-in-alexandria.htm) ⚑
- Checking note: the number of merchant ships taken is 21 or 22 depending on the source, so it is left out.

**River mud from the age of dinosaurs, 400 feet thick**
> Under the waterfront is up to 125 feet of sand and gravel laid down by the Potomac in the late Ice Age. Below that, as much as 400 feet thick here, is river sediment from the Early Cretaceous, 113 to 131 million years old.

- **This neighbourhood** (the thickness is mapped for the Old Town waterfront) · power 4
- **How we know:** the City of Alexandria Geologic Atlas, dated by microfossils.
- Sources: [Alexandria Geologic Atlas, Plate 4, Potomac Formation (PDF)](https://media.alexandriava.gov/docs-archives/recreation/parks/plate=4=potomac=formation=expanded=explanation.pdf) ⚑ · [Atlas overview](https://www.alexandriava.gov/go/2046)
- Checking note: no dinosaur fossil is recorded in Alexandria. The title's "age of dinosaurs" is a date only; the Potomac Group dinosaur finds are in Maryland.

### Cut
- Robinson Landing ships dated by tree rings: wrong. Only a nearby bulkhead was dated.
- Washington's 1748 plat of the town: true, but the sources give his age as both 16 and 17, and it does not change how the spot looks.
- Enslaved people shipped from the waterfront by Franklin & Armfield: strong, but no source names which wharf. It goes back in if one does.
- A 13,000-year-old Clovis point found in Alexandria: found at a cemetery site, not here.
- King and Union as the town's lowest, most flood-prone point: no source says lowest.
- Alexandria as part of the original District of Columbia: about the town, not this ground (region, power 3 to 4).

---

## 2. A strip-mall parking lot: Springfield Plaza, Springfield, Virginia

Reference point: the Springfield Plaza lot at Old Keene Mill Road and Bland Street, beside I-95 (about 38.779, −77.180; estimated, not checked on a map).

The hard case. There is no archaeology report, no Sanborn map and no plaque. The lesson from this spot: **the strongest fact came from how the lot is used, not from what is under it.**

### The screen

**1. A free ride system nobody planned**
> Since the 1970s, commuters have lined up in this lot to ride free into the Pentagon and Washington with drivers they don't know. The drivers need extra passengers to use the carpool lanes. The line is still called "Bob's", after a Bob's Big Boy that stood here, and local lore puts the first slug line at a Bob's Big Boy in Springfield.

- **This spot**, 0 m · power 5
- **How we know:** the slug-line directory lists the Bob's line at Old Keene Mill Road and Bland Street, running since about 1975; a 2003 local paper names the Springfield line "Bob's (Big Boy restaurant)"; the county has used this lot for commuter parking since the early 1980s.
- Sources: [Sluglines.com, Bob's – Old Keene Mill Rd](https://sluglines.com/slug_pickup/bobs-old-keene-mill-rd/) ⚑ · [Washingtonian, What Is Slugging? (2016)](https://washingtonian.com/2016/01/13/what-is-slugging-washington-dc-free-ridesharing/) · [Connection Newspapers, Slug Finds Fast Track To I-95 (2003)](http://www.connectionnewspapers.com/news/2003/sep/09/slug-finds-fast-track-to-i-95/)
- Checking note: that slugging started here is lore, and the text says so. The 1975 date comes from a community site.

**2. The carpool lane outside was a national test**
> In September 1969 the Shirley Highway's reversible lanes, beside this lot, became one of the first bus-only lanes on an American interstate. In December 1973 they opened to cars carrying four or more people, which is what made strangers start sharing rides here.

- **This neighbourhood**, the highway is beside the lot; the 1969 bus lane began about 4 km north · power 4
- **How we know:** the Federal Highway Administration's history of the Shirley Highway busway.
- Sources: [FHWA By Day, September](https://highways.dot.gov/highway-history/fhwa-by-day/september) ⚑ · [Roads to the Future, Shirley Highway Busway/HOV](https://roadstothefuture.com/Shirley_Busway.html) · [Alexandria Out of the Attic, Shirley Highway (2013, PDF)](https://media.alexandriava.gov/docs-archives/historic/info/attic/2013/attic20130124shirleyhighway.pdf)
- Checking note: New Jersey's Lincoln Tunnel bus lane dates from the same years, hence "one of the first". The causal link to slugging rests on the dates and on press accounts.

**3. The interstate traces the edge of an ancient coast**
> I-95 here runs close to the edge of the Atlantic Coastal Plain. East of it the ground is Cretaceous river sand and clay, thickening toward the southeast to about 600 feet; west of it is weathered Piedmont bedrock. The eastern clays swell when wet and shrink when dry, and they have cracked foundations in Springfield neighbourhoods.

- **This neighbourhood** · power 4
- **How we know:** the county's marine clay maps, which place it mainly east of I-95 and I-395; a USGS bulletin on the Cretaceous Potomac deposits in Fairfax County.
- Sources: [Fairfax County, Marine Clay](https://www.fairfaxcounty.gov/landdevelopment/marine-clay) ⚑ · [USGS Bulletin 1556](https://pubs.usgs.gov/publication/b1556) · [Connection Newspapers, Geologic Jarring May Indicate Marine Clay (2003)](https://connectionnewspapers.com/news/2003/nov/24/geologic-jarring-may-indicate-marine-clay)
- Checking note: which side of the line this lot is on needs the county's mapped marine clay GIS layer. Until that is checked, it stays "neighbourhood" and says "close to".

### More

**The town's centre followed the highway**
> "Springfield" was a railroad stop on Henry Daingerfield's Springfield Farm, about 2 km north, from the 1850s. In 1953 the post office moved about 1.5 miles south to Old Keene Mill Road and the new Shirley Highway, and the town's centre moved with it.

- **This neighbourhood** · power 4
- **How we know:** the Fairfax County History Commission's Springfield Station marker.
- Sources: [HMdb, Springfield Station marker](https://www.hmdb.org/m.asp?m=156) ⚑ · [VRE blog, History of Backlick/Springfield](https://www.vre.org/blog-history-of-backlickspringfield/)
- Checking note: the station is dated after 1851 on the marker and 1847 elsewhere. The 1881 to 1910 "Garfield" name is Wikipedia-only, so it is left out.

**Soldiers came by train for the trees**
> On October 3, 1861, about 800 Union soldiers rode a train out to Springfield Station, pushed back Confederate pickets, and went home with 32 carloads of wood and railroad ties.

- **This neighbourhood**, about 2 km north · power 4
- **How we know:** the brigade commander's report in the Official Records, and the station marker.
- Sources: [HMdb, Springfield Station marker](https://www.hmdb.org/m.asp?m=156) · [Burke Connection, Springfield Railroad Station (2019)](https://www.burkeconnection.com/news/2019/oct/10/springfield-railroad-station-local-history-tales/)
- Checking note: one chronology dates the skirmish to October 2.

**One plantation under the suburb**
> The farm that gave Springfield its name was cut from Ravensworth, a land grant of about 22,000 acres bought in 1685, which stretched across what is now Fairfax, Annandale, Burke and Springfield. A 1782 record counts 203 enslaved people at Ravensworth plantation.

- **This region** (whether this exact lot was inside the grant is unconfirmed) · power 4
- **How we know:** Fairfax County's Braddock District history; the Ravensworth land partition records.
- Sources: [Fairfax County, Braddock District Black History Month](https://www.fairfaxcounty.gov/braddock/braddock-district-black-history-month) ⚑ · [Ravensworth Story, Parcel 1.2.1](https://ravensworthstory.org/land/2nd-partition/parcel-1-2-1/)
- Checking note: the acreage is 21,996, about 22,000 or 24,112 depending on the source.

**Half a million cars a day, one exit up** (borderline 4)
> The interchange 1.5 km north, where I-95, I-395 and the Beltway meet, carried 400,000 to 430,000 vehicles a day when it was rebuilt between 1999 and 2007, at a cost of about $676 million. It has about 50 ramps and bridges and is 24 lanes wide at its widest.

- **This neighbourhood** · power 4
- Sources: [FHWA Focus, July 2004](https://www.fhwa.dot.gov/publications/focus/04jul/05.cfm) · [FHWA case study](https://ops.fhwa.dot.gov/publications/mitig_traf_cong/springfield_case.htm) · [Transport Topics](https://www.ttnews.com/articles/after-8-years-va-mixing-bowl-construction-finishes)
- Checking note: the two FHWA pages give different traffic counts, hence the range.

### Cut
- I-95 was meant to run into downtown Washington and was cancelled in 1977: a strong "why" fact, but only Wikipedia and a roads site were reached. It goes back in with an FHWA or DDOT source.
- Edward Carr's 1946 pick of "the last sizable undeveloped tract within 12 miles of DC": Wikipedia and one local paper, conflicting dates.
- Springfield Mall: ordinary, and nothing found on what the site was before.
- Clovis points and Accotink Creek occupation: county-wide, with no Springfield site.
- J.E.B. Stuart's Burke Station telegram: well sourced but 10 km away. It belongs to a Burke spot.
- Mosby leading the 1863 station raid: not supported.

### What this spot teaches the engine
1. Look at **how the place is used now** (transit records, park-and-ride documents, local news), not only at what is under it.
2. **Markers and the Official Records** give exact Civil War and naming facts, but usually only to "neighbourhood".
3. **Geology** reaches the spot only through boundary layers such as the county marine clay map.
4. **Archaeology and enslavement records** rarely go below plantation or county level online. Parcel-level facts would need deed research or county GIS.
5. An honest result here is one fact at "this spot" and the rest at "neighbourhood". That is still enough to change how the lot looks.

---

## 3. Times Square, New York

Reference point: the Broadway pedestrian island near 45th Street (about 40.758, −73.9855).

A hotspot where everyone already knows the famous facts (the ball, the newspaper name), so the novelty filter matters most here.

### The screen

**1. The hum under the grate is an artwork**
> The hum from the grate on the island between 45th and 46th Streets is a sound artwork. Max Neuhaus put sound generators and loudspeakers in a subway ventilation vault below it in 1977. It has no sign.

- **This spot**, within 80 m · power 5
- **How we know:** Dia Art Foundation, which owns and maintains it, holds it in its collection as "Times Square, 1977/2002".
- Sources: [Dia Art Foundation, Max Neuhaus, Times Square](https://www.diaart.org/visit/visit-our-locations-sites/max-neuhaus-times-square) ⚑ · [Dia collection record 2003.179](https://diaart.org/collection/collection/neuhaus-max-times-square-19772002-2003-179) · [MTA Arts & Design](https://www.mta.info/agency/arts-design/collection/times-square-max-neuhaus) · [Hyperallergic (2016)](https://hyperallergic.com/298871/a-hidden-times-square-sound-installation-returns-to-full-hum/)
- Checking note: it was silent from 1992 to 2002, so never "running since 1977". "No sign, at the artist's request" is from secondary sources. This is a visible-clue fact, so it carries a last-confirmed date and is re-checked first.

**2. A red maple swamp at the crossing**
> Before the city, the crossing of Broadway and Seventh Avenue was a red maple swamp. Two creeks met here and fed a beaver pond.

- **This spot** · power 5
- **How we know:** the Wildlife Conservation Society's Mannahatta Project, which reconstructed Manhattan's 1609 landscape block by block.
- Sources: [National Geographic, Manhattan: imagined pre-settlement and present day (2009)](https://www.nationalgeographic.com/magazine/article/manhattan) ⚑ · [WCS, 3 Questions on a Forest in Times Square](https://www.wcs.org/wildcards/posts/3-questions-on-a-forest-in-times-square)
- Checking note: wood ducks and elk appear in a secondary account; unconfirmed, so left out.

**3. The signs are required by law**
> Zoning here requires buildings facing Broadway and Seventh Avenue to carry large illuminated signs, with a minimum sign area and a minimum brightness measured with a light meter. Most sign rules elsewhere in the city set maximums.

- **This spot** (the rule covers the frontages around the bowtie) · power 5
- **How we know:** the New York City Zoning Resolution's Times Square signage section, in force since the 1987 changes.
- Sources: [NYC Zoning Resolution §81-732](https://zr.planning.nyc.gov/index.php/node/19985) ⚑ · [NYC Planning, Midtown Zoning history (PDF)](https://www.nyc.gov/assets/planning/download/pdf/about/city-planning-history/midtown_zoning.pdf) · [Skyscraper Museum, Times Square](https://old.skyscraper.org/EXHIBITIONS/TIMES_SQUARE/theaters.php)
- Checking note: the numeric brightness minimum was not obtained, so none is given. The comparison with maximums elsewhere is from a secondary planning text.

### More

**The square is a leftover**
> The 1811 street grid kept Broadway only as far north as 23rd Street. The old Bloomingdale Road was put back in pieces later, reaching 43rd Street in 1838. Times Square is the bowtie left where that diagonal cuts across Seventh Avenue.

- **This spot** · power 4
- Sources: [Museum of the City of New York, The Greatest Grid, Broadway and its Bowties](https://thegreatestgrid.mcny.org/greatest-grid/broadway-and-its-bowties) ⚑ · [American Planning Association, Broadway](https://www.planning.org/greatplaces/streets/2014/broadway.htm)

**A printing plant wired to the subway**
> The 1904 Times Tower was built around the first subway line, which runs through its basement. The presses sat in the basement levels, and papers went straight from the press room onto subway platforms. The newspaper outgrew it and left in 1913.

- **This neighbourhood**, about 300 m south · power 5
- **How we know:** the Skyscraper Museum's history of the tower, including sand cushions under the subway columns to absorb train vibration.
- Sources: [Skyscraper Museum, Times Tower](https://old.skyscraper.org/EXHIBITIONS/TEN_TOPS/timestower.php) · [Skyscraper Museum, New York Times Building](https://old.skyscraper.org/EXHIBITIONS/PAPER_SPIRES/times02.php) · [Skyscraper Museum, New York Times Annex](https://old.skyscraper.org/EXHIBITIONS/PAPER_SPIRES/tannex01.php)
- Checking note: the often-quoted 65 ft basement depth rests on Wikipedia only, so it is left out. Power 5 but at neighbourhood distance, so it sits in More here; at 42nd Street it would lead.

**A 1904 frame paid for by advertising**
> Inside the glass of One Times Square is the steel frame of the 1904 Times Tower, stripped of its stone in the 1960s and re-clad. For decades its floors stood mostly empty while the signs earned the money: in 2012 they brought in over $23 million a year, about 85 percent of the building's income.

- **This neighbourhood**, about 300 m south · power 4
- Sources: [Skyscraper Museum, Times Tower later history](https://old.skyscraper.org/EXHIBITIONS/PAPER_SPIRES/times04.php) · [Business Insider (2014)](https://businessinsider.in/The-Story-Behind-The-Strangely-Empty-Times-Square-Building-Where-The-New-Years-Eve-Ball-Drops-Every-Year/articleshow/45682449.cms) ⚑
- Checking note: past tense on purpose. A 2026 report says an observation deck has opened in the building.

**Cars had 89 percent of the space**
> Before 2009, cars had 89 percent of the street space here, though people on foot outnumbered vehicles about four and a half to one. Under the square is the busiest station complex in the subway system: 61.2 million entries in 2025.

- **This neighbourhood** · power 4
- Sources: [AIA New York (2009)](https://www.aiany.org/news/mayor-dot-pave-way-for-pedestrians/) · [MTA, Subway and bus ridership 2025](https://www.mta.info/agency/new-york-city-transit/ridership/2025) ⚑
- Checking note: the ridership figure covers the whole Times Sq–42 St / Port Authority complex.

**Under 2,000 feet of ice**
> In the last ice age the ice over Manhattan is now estimated to have been close to 2,000 feet thick, possibly more, taller than any building here.

- **This region** · power 4
- Sources: [William J. Broad, How the Ice Age Shaped New York, NYT 2018 (reprint)](https://www.wral.com/how-the-ice-age-shaped-new-york/17604409/) ⚑
- Checking note: the estimate is for Lower Manhattan and comes from models; older figures say 1,000 ft. Every figure is a model, which the "more" text has to say.

### Cut
- Broadway as the Lenape Wickquasgeck trail: the New Netherland Institute says the trail matches Broadway only to about 23rd Street. Here the documented road is Bloomingdale Road. The common claim is a myth at this spot, replaced by "The square is a leftover".
- "Bedrock 18 ft down at Times Square": blog-only.
- "The signs draw 161 MW": that is Con Edison's peak estimate for the whole Theater District.
- The Great Kill: the outlet was about 1 km west, and the claim rests on one source.
- The Knickerbocker door on the shuttle platform: blog-level only (reserve).
- The V-J Day kiss just south of 45th: true and close, but it does not change how the place looks (reserve).
- 1942 and 1943 New Year's with no ball and a minute of silence: true, power 4 at best, but leaves the place unchanged (reserve).
- The first ball drop (1907) and the newspaper name (1904): postcard trivia.

---

## What the three spots show

- **The bar holds everywhere.** Each spot produced three facts that clear it, and the suburb did too, once use and boundaries were counted alongside history.
- **Precision varies, and the label carries the honesty.** King Street and Times Square lead with "this spot". The parking lot leads with one "this spot" fact and is otherwise "neighbourhood".
- **The cut list is as long as the keep list.** Most of what turned up was true but ordinary, or popular but unverifiable. The engine's job is mostly throwing things out.
- **Verification has to read the page.** Search passages were enough to catch several errors here (the Robinson Landing ships' date, "running since 1977", Broadway's trail at 45th Street), but not enough to sign off. The verify step needs real page access.
