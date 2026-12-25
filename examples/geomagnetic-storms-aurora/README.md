# Geomagnetic storms and the aurora: Kp, the solar wind and the solar cycle

Kp now (SWPC and GFZ, live, with SWPC's 3-day forecast), ACE's solar wind at L1 and how many hours later Kp follows it (lag correlation in Polars: Newell's coupling, r = 0.595 at 2 h), the OVATION aurora oval's equatorward edge per longitude on two polar maps, and G-scale storm days per year since 1932 against the sunspot cycle: G3+ days track the cycle, all storm days peak two years after maximum. Caveats: SWPC and GFZ Kp differ; OVATION is a model.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-geomagnetic-storms-aurora) · [open the example](https://www.seebra.io/?example=geomagnetic-storms-aurora) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fgeomagnetic-storms-aurora) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Space

## Sources

- NOAA Space Weather Prediction Center: <https://services.swpc.noaa.gov>
- GFZ Potsdam Kp index service: <https://kp.gfz.de/app/json>

## Steps

Queries:

- [SWPC Kp: last 7 days observed, today estimated, 3 days forecast](.seebra/query/43e226a7-19d8-59ae-aee8-5269ab0d59ef.json)
- [GFZ nowcast Kp since {{recent_from}}](.seebra/query/f6536f3e-b867-59ff-8447-c93557878dbc.json)
- [ACE solar wind plasma, hourly, 30 days (SWEPAM)](.seebra/query/cc3acf08-e41a-5b7e-a66e-372ff0f864b5.json)
- [ACE interplanetary magnetic field, hourly, 30 days (MAG)](.seebra/query/c3ba84fc-c34d-5141-a4d2-48fa36d43de8.json)
- [OVATION aurora forecast, latest (1° grid)](.seebra/query/aac7e363-5bc2-5d3f-a826-6549c81293df.json)

Transformations:

- [Kp per 3 hours: GFZ nowcast and SWPC side by side, with G level](transforms/kp-per-3-hours-gfz-nowcast-and-swpc-side-by-side.polars.py) (polars)
- [Solar wind at L1, hourly, with coupling functions](transforms/solar-wind-at-l1-hourly-with-coupling-functions.polars.py) (polars)
- [Lag correlation: Kp against the solar wind 0–24 h earlier](transforms/lag-correlation-kp-against-the-solar-wind-0-24-h.polars.py) (polars)
- [Best lag per driver](transforms/best-lag-per-driver.polars.py) (polars)
- [OVATION grid as rows (lon, lat, %)](transforms/ovation-grid-as-rows-lon-lat.polars.py) (polars)
- [The oval in 2° cells (≥ {{aurora_pct}}%)](transforms/the-oval-in-2-cells-aurora-pct.polars.py) (polars)
- [The oval's equatorward edge per longitude](transforms/the-oval-s-equatorward-edge-per-longitude.polars.py) (polars)
- [Each day since 1932: highest Kp, G level, storm starts](transforms/each-day-since-1932-highest-kp-g-level-storm.polars.py) (polars)
- [Storm days and storms per year, with sunspots](transforms/storm-days-and-storms-per-year-with-sunspots.polars.py) (polars)
- [Storm days against sunspots, lagged −2 to +4 years](transforms/storm-days-against-sunspots-lagged-2-to-4-years.polars.py) (polars)
- [The 25 most disturbed days since 1932](transforms/the-25-most-disturbed-days-since-1932.polars.py) (polars)

Graphs:

- [Kp now: the last month and the next three days](graphs/kp-now-the-last-month-and-the-next-three-days.js)
- [The solar wind that drives it](graphs/the-solar-wind-that-drives-it.js)
- [Kp follows the southward field by two hours](graphs/kp-follows-the-southward-field-by-two-hours.js)
- [The aurora oval now, and how far it reaches](graphs/the-aurora-oval-now-and-how-far-it-reaches.js)
- [Storm days per year since 1932, against the solar cycle](graphs/storm-days-per-year-since-1932-against-the-solar.js)
- [Strong storms follow the sunspots; moderate ones lag two years](graphs/strong-storms-follow-the-sunspots-moderate-ones.js)

Tables:

- The 25 most disturbed days since 1932 (daily Ap)

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/geomagnetic-storms-aurora/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/gfz-kp-daily-since-1932.csv](data/gfz-kp-daily-since-1932.csv) (1.2 MB), the data node *GFZ Kp, Ap and sunspot number per day since 1932*: GFZ Potsdam's geomagnetic Kp index (Matzka et al. 2021, doi:10.5880/Kp.0001), daily Ap and the international sunspot number SN (WDC-SILSO, as GFZ serves it), from the Kp service kp.gfz.de/app/json (index=Kp, Ap, SN), 1 January 1932 to 11 December 2026, fetched 12 December 2026. One row per UTC day: `kp_thirds` holds the day's eight 3-hour Kp values (00, 03, ..., 21 UT) in thirds (Kp × 3, so 14 = 5-, 15 = 5o, 27 = 9o), losslessly; `ap` the daily Ap; `sn` the daily sunspot number; `definitive` 1 when all eight Kp are definitive (0 for the last weeks, still nowcast). Licence: CC BY 4.0, credit GFZ German Research Centre for Geosciences. The full 3-hourly series is 9.5 MB as JSON, too large to fetch on every open, hence this file.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/geomagnetic-storms-aurora`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
