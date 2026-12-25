# The Keeling curve breathing: growth and the deepening seasonal cycle

Monthly CO₂ at Mauna Loa, the global average, Barrow (Arctic) and the South Pole (NOAA, live). Growth tripled from 0.86 ppm/yr in the 1960s to 2.62 in the 2020s. The seasonal breathing of the northern biosphere deepens: Barrow's amplitude grew 26% (+0.97 ppm per decade), Mauna Loa's 13%; the South Pole breathes 1 ppm, out of phase. Detrending and amplitudes in Polars.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-keeling-curve-breathing) · [open the example](https://www.seebra.io/?example=keeling-curve-breathing) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fkeeling-curve-breathing) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Earth

## Sources

- NOAA GML greenhouse-gas trends: <https://gml.noaa.gov/webdata/ccgg/trends>
- NOAA GML in-situ CO₂ observatories (text files): <https://gml.noaa.gov/aftp/data/trace_gases/co2/in-situ/surface/txt>

## Steps

Queries:

- [Mauna Loa monthly CO₂ since 1958 (ppm)](.seebra/query/d9f5c8a9-0159-548c-9c47-095850416985.json)
- [Global marine-surface monthly CO₂ since 1979 (ppm)](.seebra/query/80e44ced-0c4e-5ba7-bf66-d1b19910d981.json)
- [Utqiaġvik (Barrow) in-situ monthly CO₂ since 1973 (ppm)](.seebra/query/6c1a3a6f-c528-56e1-a700-a3ad295f10b1.json)
- [South Pole in-situ monthly CO₂ since 1975 (ppm)](.seebra/query/98180090-8ffa-5781-ad13-d10375241184.json)

Transformations:

- [Monthly means of the four records, stacked](transforms/monthly-means-of-the-four-records-stacked.sql) (sql)
- [Monthly CO₂ with mid-month time](transforms/monthly-co2-with-mid-month-time.polars.py) (polars)
- [Local trend and the detrended seasonal cycle](transforms/local-trend-and-the-detrended-seasonal-cycle.polars.py) (polars)
- [Seasonal amplitude per station and year](transforms/seasonal-amplitude-per-station-and-year.polars.py) (polars)
- [Trend of the amplitude per station](transforms/trend-of-the-amplitude-per-station.polars.py) (polars)
- [Amplitude relative to each station's first decade](transforms/amplitude-relative-to-each-station-s-first.polars.py) (polars)
- [Annual growth rate and decade means](transforms/annual-growth-rate-and-decade-means.polars.py) (polars)
- [Growth per decade and station](transforms/growth-per-decade-and-station.sql) (sql)
- [Mean seasonal cycle per decade at {{station}}](transforms/mean-seasonal-cycle-per-decade-at-station.polars.py) (polars)

Graphs:

- [The Keeling curve and three more records of the same air](graphs/the-keeling-curve-and-three-more-records-of-the.js)
- [The climb is accelerating: growth per year and per decade](graphs/the-climb-is-accelerating-growth-per-year-and.js)
- [The planet breathing at {{station}}, decade by decade](graphs/the-planet-breathing-at-station-decade-by-decade.js)
- [The breathing is deepening fastest in the Arctic](graphs/the-breathing-is-deepening-fastest-in-the-arctic.js)

Tables:

- The breathing, station by station: amplitude, trend and timing
- Growth per decade at each station (ppm/yr)

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/keeling-curve-breathing`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
