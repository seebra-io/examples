# Arctic sea-ice minimum: the trend, the dates and the Antarctic contrast

NSIDC's daily sea-ice extent since 1978, both poles, live. The Arctic September minimum falls 11.8% per decade (record 3.39 million km² in 2012), the March maximum 2.5% (2025 and 2026 the lowest). The minimum's date hasn't moved, but freeze-up comes 6.8 days later per decade. Antarctica: no significant trend, then record lows in 2023. A years × months anomaly heatmap; all in SQL and Polars.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-arctic-sea-ice-minimum) · [open the example](https://www.seebra.io/?example=arctic-sea-ice-minimum) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Farctic-sea-ice-minimum) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Earth

## Sources

- NSIDC Sea Ice Index (G02135 v4) on NOAA@NSIDC: <https://noaadata.apps.nsidc.org/NOAA/G02135>

## Steps

Queries:

- [Arctic daily sea-ice extent since 1978 (million km²)](.seebra/query/a58922fd-7cae-503c-8a9b-968c4f91f495.json)
- [Antarctic daily sea-ice extent since 1978 (million km²)](.seebra/query/2ff0146f-145c-5d43-b303-26c086c8ad4e.json)

Transformations:

- [Daily extent of both hemispheres, cleaned](transforms/daily-extent-of-both-hemispheres-cleaned.sql) (sql)
- [Day of year and the 5-day trailing mean](transforms/day-of-year-and-the-5-day-trailing-mean.polars.py) (polars)
- [Each year's minimum and maximum and their dates](transforms/each-year-s-minimum-and-maximum-and-their-dates.polars.py) (polars)
- [Extremes with the freeze-up day](transforms/extremes-with-the-freeze-up-day.polars.py) (polars)
- [Extremes and dates, one row per measure](transforms/extremes-and-dates-one-row-per-measure.sql) (sql)
- [Trends per hemisphere and measure](transforms/trends-per-hemisphere-and-measure.polars.py) (polars)
- [Fitted lines for drawing](transforms/fitted-lines-for-drawing.sql) (sql)
- [Monthly anomalies against a day-of-year baseline](transforms/monthly-anomalies-against-a-day-of-year-baseline.polars.py) (polars)
- [Weekly seasonal cycle of every year](transforms/weekly-seasonal-cycle-of-every-year.polars.py) (polars)

Graphs:

- [Every year's ice, Arctic and Antarctic ({{year}} in red)](graphs/every-year-s-ice-arctic-and-antarctic-year-in.js)
- [September ice shrinks 12% a decade, March ice 2.5%](graphs/september-ice-shrinks-12-a-decade-march-ice-2-5.js)
- [The minimum's date stays put; freeze-up comes later](graphs/the-minimum-s-date-stays-put-freeze-up-comes.js)
- [Every month since 1979 against {{base_from}}–{{base_to}}](graphs/every-month-since-1979-against-base-from-base-to.js)

Tables:

- Trends: extremes and dates, both hemispheres
- Every year's minimum, maximum and freeze-up

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/arctic-sea-ice-minimum`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
