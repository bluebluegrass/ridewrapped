# Ride Wrapped 2026 | Sunday Rider

[Open the interactive story](preview.html) · [Distance](preview.html#distance) · [Elevation](preview.html#elevation) · [Tour time](preview.html#time) · [Café stop](preview.html#calories) · [Speed](preview.html#speed) · [Open the cycling passport](preview.html#passport) · [My ride kit](preview.html#equipment) · [Download the poster](poster.png)

**2026 year to date · January 1 – December 21 · English · Mobile first**

On Sunday, August 9, you rode 89.90 km. A week later, you crossed the 100 km mark and kept going for another 8.86 km. Zoom out and a pattern emerges. Ten Sundays accounted for 610.29 km, almost half the distance you rode during this stretch.

That’s how this edition earned its title, **Sunday Rider**.

## Product goal

In about a minute, help the rider remember one day on the bike, discover a habit they might have missed, and leave with a poster worth sending to a friend.

The working prototype has fifteen screens, replay controls, and a downloadable 1080 × 1920 PNG. Three pages were added in December from the existing ride data: top five rides, a month-by-month chart, and the longest weekly streak. A badges page was added at the same time and removed again the same day. A show-off batch followed the same day: a rider-title page with a seven-bar week chart, a steepest-ride page, and a real closing page, plus a Share button on every story page (each page downloads as its own PNG) and story mode — autoplay every 6 seconds, swipe, tap left/right to move, tap the progress bar to jump, tap the middle to pause. The batch was judged not interesting enough, so a milestone-stories page followed: three moments computed from the rides — the day the rider broke 100 km, the hardest weekend, and the fact that the whole year happened in five months, not twelve. The streak page was removed the same day as not useful, and two text overlaps (longest page, Top 5) were fixed. The steepest-ride page was removed later the same day — its climbing story is told better on the Three moments page. The moments page was then split into three, one moment per card, after a check of how Spotify and Strava do it (one fact per card, under 30 words, readable in under three seconds). The third moment (five months, not twelve) was removed the same day — it repeated the year's totals, which the distance and closing pages already show. The Replay route button was also moved out of the way (it covered a line on the longest page) into the nav as a small icon, and Back/Next became small round arrows, with swipe made reliable on phones (touch-action). This edition uses a December 21 snapshot from the COROS MCP. The recap runs offline with the verified figures embedded. Since Dec 21, preview.html also imports .gpx / .tcx / .fit files locally in the browser (no login, no upload): imported rides replace the sample data, all fifteen screens recompute, and the longest ride's GPS track is drawn when the file has one. The distance and elevation comparisons are location-aware: the rider's home city is detected from the GPS start points of the imported rides (nearest city in a bundled Natural Earth-derived list of 1,039 places, no AI, no upload), and the comparison city and mountain are picked to match the rider's own totals — Amsterdam → Barcelona and Mount Fuji are what the sample data produces. The speed page picks its animal by the rider's speed (chicken, penguin, wombat, bear, greyhound, cheetah). With no GPS in the import, the sample's Amsterdam comparisons are kept. FIT is parsed from the binary format directly, so COROS bulk exports and Strava bulk exports work too (.fit.gz needs unzipping first).

## What to borrow from Spotify Wrapped

[Spotify’s 2026 experience overview](https://newsroom.spotify.com/2026-12-02/2026-wrapped-user-experience/) describes an opening track, a guessing game, six listening identities, collectible artist cards, and graphics that respond to sound. Here’s how those ideas translate to a ride recap.

| Spotify feature | Ride Wrapped design |
|---|---|
| First track of the year | Open with the first recorded ride in the selected period. A date and time of day can bring back a specific memory. |
| Guess before the reveal | Ask which day of the week accounted for the most distance. Let the rider compare their guess with all seven totals. |
| Listening identity | Give the rider a title and show the numbers that earned it. |
| Audio-responsive visuals | Turn every ride into an arc of a wheel. Distance controls the angle. |
| Collectible cards | Make the closing image work on its own with the rider title, supporting fact, date range, and highlights. |

All comparisons use the rider’s own history. There’s no population dataset to support a global ranking.

## The ride data

The COROS MCP returned 33 cycling records for January 1 through December 21. The recap excludes the March 1 ride and two November 22 sessions without recorded distance. All counts, time, calories, and other statistics use the same 30 included rides.

| Metric | July | August | September | October | November | December through the 21st | Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| Rides | 4 | 8 | 3 | 7 | 4 | 4 | 30 |
| Distance in km | 150.43 | 409.92 | 173.49 | 193.50 | 176.19 | 216.98 | 1,320.51 |

Timer time is **63h 47m 13s**. Distance, timer time, and estimated calories come from the COROS activity list. Elevation gain and maximum speed come from FIT sessions, with the December 21 ride using the COROS activity summary. The existing July–November files were joined by COROS activity ID with eight newly downloaded FIT files. The March ride was excluded. The December 21 Amsterdam ride added 20.52 km, 1h 02m 36s, 16 m of climbing and 496 kcal. Its summary updates the totals. The passport and route maps use the GPS tracks already on file.

## Fifteen-screen storyboard

| Screen | Story | Visual and interaction |
|---|---|---|
| 1. Cover | Two countries and 30 rides. | Thirty arcs unfold on a muted clay cover. Tap Start my recap. |
| 2. Rider title | Sunday Rider, earned by 10 Sundays and 610.29 km. | A seven-bar week chart shows where the distance came from; weekends are 73% of it. |
| 3. Passport | Netherlands and Spain. | One map with six city and town callouts across the Netherlands and Spain. |
| 4. Distance | Amsterdam to Barcelona as the crow flies, plus about 83 km. | A dot travels from canal houses to a sailboat in the Mediterranean. |
| 5. Elevation | You climbed 3,715 m, 61 m shy of Mount Fuji’s summit elevation. | Mount Fuji’s silhouette sits above a lake. |
| 6. Riding time | Your 63h 47m 13s is 86% of Tadej Pogačar’s winning time in the 2026 Tour de France. | Pogačar’s yellow jersey podium photo sits above a progress bar comparing the two times. |
| 7. Café stop | Your rides used an estimated 34,326 kcal, about 122 croissants. | A café receipt counts up. Change snack swaps in stroopwafels, whole pizzas, energy gels or bitterballen. |
| 8. Speed | Fastest ride average, 24.6 km/h. Recorded peak, 41.1 km/h. | Each speed sits next to a wildlife photo and a short comparison. |
| 9. Longest ride | August 16, 108.86 km — 2.5× your average ride. | The actual COROS track draws from start to finish over a local basemap. Replay the route from the small icon in the nav, or continue on. |
| 10. Moment 1 | The day you broke 100 km: 108.86 km, a week after 89.90 km. | One big number, the date and one line. Computed from the rides, so imports get their own moment. |
| 11. Moment 2 | The hardest weekend: 1,558 m in two days, 42% of the year’s climbing, at 12.5 km/h. | One big number, the dates and two short lines. |
| 12. Top 5 | The five longest rides, 416.55 km, 32% of the year. | A ranked list with time, average speed and elevation gain per ride. |
| 13. Monthly rhythm | Month by month, busiest August with 410 km. | Twelve bars from the first ride month, July, to December. |
| 14. My ride kit | Your bike, computer, front and rear lights, and water bottle. | Edit, add, or remove equipment, with optional links. Changes save in this browser. Share the photographed kit card, or continue to the closing page. |
| 15. Closing | That’s your 2026: Sunday Rider, 1,320.51 km, 30 rides, longest 108.86 km, about 160 kg of CO₂ saved. | Title, three core numbers and the CO₂ estimate. Save the poster or make your own from your files. |

The story plays itself: each page advances after 6 seconds, or the rider taps left/right, swipes, or taps a progress segment to jump. Tapping the middle of a page pauses (a Paused note appears); the nav has small round back/next arrows (and a small replay icon on the longest page), and every story page has a Share button that downloads that page as a PNG. Progress stays at the top and navigation stays within thumb reach. Left and right arrow keys work on desktop. Each entrance lasts about 0.8 seconds. The route plays for nine seconds on entry. Reduced-motion mode shows the finished route on entry, disables autoplay, and can start playback with the small replay icon in the nav.

## How far did those rides take you?

Amsterdam appeared on 23 rides with matched GPS tracks. Barcelona is about 1,238 km away as the crow flies, leaving about 83 km of the recap distance to spare. [Amsterdam to Barcelona distance](https://www.travelmath.com/distance/from/Amsterdam%2C%2BNetherlands/to/Barcelona%2C%2BSpain)

The rides logged 3,715 m of cumulative elevation gain. Mount Fuji rises to 3,776 m above sea level, a difference of 61 m. [Mount Fuji summit elevation · Japan National Tourism Organization](https://www.japan.travel/en/fuji-guide/mt-fuji-more-than-a-mountain/)

**Annual edition selection rules.** The current illustrations and benchmarks are specific to this export. For future datasets, use the most frequently visited major city as the origin and compare distances between public city centres. Choose a familiar destination within 5% of the total where possible. If none fits, show the percentage of a longer trip or the distance left over. For very long totals, switch to laps of the equator or a fraction of the [average Earth–Moon distance of 384,400 km](https://science.nasa.gov/wp-content/uploads/2024/01/62217main-moon-lithograph.pdf). For climbing, select a documented mountain route with a similar vertical gain, favouring the destination region. Show repeat climbs when appropriate and flag missing ascent data.

## Riding time

Total recorded riding time is **63h 47m 13s**. Tadej Pogačar won the 2026 Tour de France in **73h 56m 26s**. Dividing the two gives **0.86 Tours by time**, or **10h 09m 13s** short of one winning race time. The comparison uses the Tour’s general classification time and makes no estimate of route distance or completed stages. [Official Tour de France results](https://www.letour.fr/en/rankings/stage-21)

Podium photo from [UAE Team Emirates-XRG’s 2026 win announcement](https://www.uaeteamemirates.com/tadej-pogacar-wins-record-equalling-fifth-tour-de-france-uae-team-emirates-xrg/).

## The café stop

COROS estimated 34,326 kcal across the 30 activity records. The snack counts divide that total by the label value for a specific serving and round to the nearest whole serving. The result is a playful energy comparison. Portion sizes and recipes vary.

| Serving | Energy | Approximate equivalent |
|---|---:|---:|
| [Tesco all-butter croissant](https://www.tesco.com/shop/en-GB/products/286519456) | 282 kcal each | 122 croissants |
| [Daelmans Original stroopwafel](https://www.stroopwafels.com/uk/customer-service/faq-s/) | 150 kcal each | 229 stroopwafels |
| [Dr. Oetker Ristorante Mozzarella pizza](https://www.tesco.com/shop/en-GB/products/251334710) | 864 kcal per whole pizza, twice the listed half-pizza serving | 40 whole pizzas |
| Energy gel | 100 kcal each | 343 energy gels |
| Bitterballen | 50 kcal each | 686 bitterballen |

## Your top speeds

- The fastest full-ride average was **24.6 km/h**. Penguins can swim up to 15 mph, about 24 km/h. [San Diego Zoo Wildlife Explorers](https://sdzwildlifeexplorers.org/stories/water-wings)
- The highest recorded speed was **41.1 km/h**. Wombats can run up to about 40 km/h. [San Diego Zoo Wildlife Alliance](https://animals.sandiegozoo.org/animals/wombat)

Photo credits. *AfricanPenguinNEAq* by Commquarium, [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:AfricanPenguinNEAq.jpg). *Common Wombat in Tasmania* by GregTheBusker, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vombatus_ursinus_-Tasmania,_Australia_-side-8.jpg). Both photos are resized and cropped in the recap.

## Cycling passport

All 222,938 GPS samples from 29 tracks matched the selected boundaries. The Dutch tracks crossed 153 localities across five provinces. The Spanish tracks crossed eight municipalities in Alicante. The 161 stamps use the two published boundary types. [PDOK Dutch localities](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/woonplaats?f=html) · [IGN Spanish municipalities](https://services1.arcgis.com/nCKYwcSONQTkPA4K/arcgis/rest/services/muni/FeatureServer)

A stamp requires at least 100 continuous metres within the boundary. This includes rural roads. The calculation resets when the boundary changes or a GPS step reaches 100 metres. GPS matching ran locally. The passport shows six city and town highlights on a single map. Callouts point to town centres, and the basemap uses [Natural Earth country boundaries](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/). The full per-town audit list is not kept in the repository.

## My ride kit

The last page includes a product photo gallery and the stock Shimano CUES 10-speed groupset. Optional component categories include wheelset, tyres, pedals, saddle, power meter, handlebar, stem, and seatpost, alongside helmet, jersey, shoes, and Other. Product links are optional. The kit is stored locally in the browser. Share my ride kit sends a PNG to the device share sheet when supported and downloads it otherwise. The card includes equipment photos and names.

- Specialized Allez Shimano CUES in California Sunshine. [Specialized](https://www.specialized.com/ro/en/allez-shimano-cues/p/4221808?color=5444476-4221808)
- COROS DURA 2 SOLAR bike computer. [COROS](https://coros.com/eu/dura2solar)
- Magicshine HORI 1300 front light. [BIKE24](https://www.bike24.com/p2967027.html)
- Magicshine SEEMEE 400 ANT+ rear light in black. [Magicshine](https://magicshine.com/products/seemee-400-taillight?variant=47595709235337)

- Bivo Trio insulated bottle in Order In Chaos. [Bivo](https://drinkbivo.com/products/bivo-trio?variant=50613696757946)

- Shimano CUES 10-speed groupset, prefilled from the Allez stock specification. [Specialized spec](https://www.specialized.com/ge/en/allez-shimano-cues/p/4221808) · [Groupset photo from Around the Cycle](https://aroundthecycle.com/products/new-shimano-cues-drop-bar-u6000-2x10-groupset-gravel-all-road)

## Visual direction

Use race bib typography and cycling jersey colors. Set display text and numbers in Avenir Next with a sans-serif fallback. Use charcoal #2C3435, cream #F6EFE3, clay #B87865, sage #D9E3DA, and slate blue #465F6C.

The wheel reads from the earliest ride in the center to the latest on the outside. The longest ride covers 92% of a circle and appears in cream. Scale the other angles proportionally. Use bars for precise comparisons. For more than 30 rides, group the wheel by week and label the change.

The equipment gallery uses product photos from Specialized, COROS Benelux, Magicshine, and Bivo. The Bivo and COROS product photos have been cut out from their source backgrounds. For the annual version, offer three optional photos from the first ride, the longest ride, and a personal favorite. Match dates locally and let the rider approve each crop. Keep the graphics when no photo is selected.

The longest-ride page uses the August 16 COROS track in recording order. The route is simplified to approximately one map pixel to keep playback smooth and uses distance along the track for progress. The recap includes this route locally. The downloadable poster omits the track. The grayscale basemap is a local copy of the BRT Achtergrondkaart. [Basemap source · Kadaster / PDOK](https://www.pdok.nl/ogc-webservices/-/article/basisregistratie-topografie-achtergrondkaarten-brt-a-)

## Full-year build

Use the [COROS bulk export instructions](https://support.coros.com/hc/en-us/articles/25002333092500-Requesting-a-Bulk-Export-of-COROS-Data). Sync the device, open Training Hub on desktop, go to Activity List, choose Export Data, select FIT, and enter the delivery email. COROS also offers TCX. Start with FIT so the local app needs no account credentials.

1. **Import locally.** Accept a ZIP or folder of FIT files. Filter by cycling sport and show indoor and outdoor counts separately. Include indoor sessions without distance in ride count and time only. Exclude planned GPX routes.
2. **Normalize records.** Keep activity ID, local start time, riding discipline, meters, timer seconds, elapsed seconds, and optional ascent. Deduplicate by ID. Flag similar starts, durations, and distances for review if IDs are missing. Count cycling legs once in multisport files.
3. **Check totals.** Use the local start date for year and weekday. Flag missing time zones and propose Europe/Amsterdam for confirmation. Sum total_timer_time and retain total_elapsed_time for reconciliation. Sum meters before rounding to two decimal places in kilometers. The prototype uses rounded activity-list distances, so reconcile differences with the FIT totals.
4. **Choose the story.** Compare the longest ride with the same weekday one week earlier when possible. Otherwise feature the ride on its own. Skip single-answer questions when the leaders tie.
5. **Assign a title.** Proposed rule for Sunday Rider or another weekday title — at least 10 rides overall, at least four on the leading weekday, and at least 40% of distance on that day. Otherwise use Weekend Rider if weekends contribute at least 65%. Fall back to the number of riding days. These are editorial choices to test.
6. **Generate the recap.** Drive the page and PNG from one GPS-free story.json. Report unreadable files, missing distances, and possible duplicates before generation. Show import help for zero rides and a single keepsake for one ride. Always disclose partial coverage.

## Delivery and acceptance

| Stage | Deliverable | Acceptance criteria |
|---|---|---|
| Prototype · ready | preview.html, local map and bike images, and poster.png | Fifteen screens, equipment editing, navigation, replay, per-page share, story mode, and portrait PNG download |
| Data import | In-browser GPX/TCX/FIT import in preview.html (local, no login) | Imported rides replace the sample data and all fifteen screens recompute. A reconciliation report is still to do. |
| Mobile release | Adaptive templates, optional photos, swipe controls, text transcript | Test on Safari and Chrome phones. Check long numbers, skips, back navigation, offline replay, and a long-press fallback for saving. |
| Annual edition | Offline HTML and share poster | Cover January 1 through December 31, 2026. Resolve duplicates, recalculate the title, and inspect the exported file for private data. |

Until the year is complete, label the recap with the export cutoff. Refresh it after December 31 before calling it the full 2026 edition. Music, video exports, friend comparisons, and live account sync can wait until the core story works with a full year of rides.

## Rider titles and language

The recap chooses one main title from qualifying ride patterns. The title page includes the statistic behind it. The preloaded demo keeps Sunday Regular and adds One More Hill for the two Alicante rides. GPS-based titles use local route similarity or approximate countries of ride starts. The lunch title requires local start times in the original ride files. For an older saved import, importing the ride files again enables those additional comparisons.

The English/中文 switch saves the visitor’s preference locally. Product names and place names without a Chinese label retain their original spelling.

The distance comparison runs without AI. It picks a starting city near the imported GPS start points, then compares total ride distance with straight-line distances to cities in a bundled list. Imports without GPS use Amsterdam as the reference city.
