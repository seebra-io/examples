# Measles: vaccine coverage, herd immunity and the resurgence

WHO's measles vaccine coverage (MCV1, MCV2) and reported cases for every country since 2000, live, joined in SQL with population: cases against the estimated immune share and the herd-immunity band 1 − 1/R0 (R0 12–18: 91.7–94.4%), the 135 countries below it in 2025 (27 slipped since 2019), and the resurgence after 2019 per WHO region. Pick a country in the dropdown. Caveats: reported cases undercount, national averages hide districts.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-measles-vaccine-herd) · [open the example](https://www.seebra.io/?example=measles-vaccine-herd) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fmeasles-vaccine-herd) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Health

## Sources

- WHO Global Health Observatory (OData): <https://ghoapi.azureedge.net/api>
- World Bank: <https://api.worldbank.org/v2>

## Steps

Queries:

- [MCV1 coverage among 1-year-olds, % (WUENIC, WHS8_110)](.seebra/query/3a94b351-4b23-53b5-9ea4-0563d805f410.json)
- [MCV2 coverage by the recommended age, % (WUENIC, MCV2)](.seebra/query/74b6d35d-5376-5002-acea-349dbb7979e0.json)
- [Reported measles cases (WHS3_62)](.seebra/query/5f1cdc9c-24e2-5963-8057-15621751d998.json)
- [WHO country names and regions](.seebra/query/57a077df-f94c-5954-aecf-879b4d7bf210.json)
- [Population, every economy, 2000 on (SP.POP.TOTL)](.seebra/query/73740792-a770-500f-ba4f-84e6c610da32.json)

Transformations:

- [Population per country and year](transforms/population-per-country-and-year.polars.py) (polars)
- [Panel: coverage, cases, population and immunity per country and year](transforms/panel-coverage-cases-population-and-immunity-per.sql) (sql)
- [The world, year by year](transforms/the-world-year-by-year.sql) (sql)
- [Country-years since 2010 with an immunity band](transforms/country-years-since-2010-with-an-immunity-band.sql) (sql)
- [Incidence per immunity band](transforms/incidence-per-immunity-band.sql) (sql)
- [The chosen country: {{country}}](transforms/the-chosen-country-country.sql) (sql)
- [Countries below the threshold now, against {{base_year}}](transforms/countries-below-the-threshold-now-against-base.sql) (sql)
- [The 30 largest falls](transforms/the-30-largest-falls.polars.py) (polars)
- [WHO regions, year by year](transforms/who-regions-year-by-year.sql) (sql)
- [Resurgence per region: 2016-19 against 2022 on](transforms/resurgence-per-region-2016-19-against-2022-on.polars.py) (polars)
- [Largest outbreaks per head since 2022](transforms/largest-outbreaks-per-head-since-2022.sql) (sql)

Graphs:

- [The world: coverage stalled below the herd-immunity band](graphs/the-world-coverage-stalled-below-the-herd.js)
- [Cases against immunity, every country-year since 2010](graphs/cases-against-immunity-every-country-year-since.js)
- [{{country}}: coverage and cases](graphs/country-coverage-and-cases.js)
- [Below the threshold now: the 30 largest falls since {{base_year}}](graphs/below-the-threshold-now-the-30-largest-falls.js)
- [The resurgence after 2019, per WHO region](graphs/the-resurgence-after-2019-per-who-region.js)

Tables:

- Largest outbreaks per head since 2022
- Cases per million by immunity band, 2010 on
- Every country below the threshold now

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/measles-vaccine-herd`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
