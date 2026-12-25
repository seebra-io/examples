# EU house prices against rents and incomes

Eurostat, live, 26 EU countries and Norway since 2010: house prices against rents (HICP) and against median income, all 2015 = 100. The EU-27 price-to-rent ratio is back at its 2022 peak (136); Portugal reaches 211 and only Finland is below 2015. Against incomes the map changes: Bulgaria, Croatia and Latvia's incomes outran prices. A dropdown drills into one country's new and existing homes.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-eu-house-prices-rents) · [open the example](https://www.seebra.io/?example=eu-house-prices-rents) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Feu-house-prices-rents) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Economy

## Sources

- Eurostat SDMX 2.1 API: <https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1>

## Steps

Queries:

- [House price index, all dwellings, 2015 = 100 (prc_hpi_q), since {{since}}](.seebra/query/e9961897-6f8d-5e4c-9c77-683a52825422.json)
- [HICP actual rentals for housing, monthly, 2015 = 100 (prc_hicp_minr, CP041), since {{since}}](.seebra/query/56d1d6ac-4215-5193-8733-9bf4b3e5d401.json)
- [Median equivalised net income, national currency (ilc_di03, EU-SILC), since {{since}}](.seebra/query/8f28e096-b390-5784-9746-9b3e86668eba.json)
- [{{country}}: house prices of new and existing dwellings (prc_hpi_q)](.seebra/query/aa58641f-906a-5b94-bfb6-6e26f49a565a.json)

Transformations:

- [House prices per country and quarter](transforms/house-prices-per-country-and-quarter.sql) (sql)
- [Rents per country and quarter](transforms/rents-per-country-and-quarter.polars.py) (polars)
- [Price-to-rent ratio per country and quarter (2015 = 100)](transforms/price-to-rent-ratio-per-country-and-quarter-2015.polars.py) (polars)
- [Each country now: prices, rents, ratio, peak](transforms/each-country-now-prices-rents-ratio-peak.polars.py) (polars)
- [Price-to-rent ratio per country and year](transforms/price-to-rent-ratio-per-country-and-year.polars.py) (polars)
- [Prices against incomes per country and year (2015 = 100)](transforms/prices-against-incomes-per-country-and-year-2015.polars.py) (polars)
- [Price-to-rent against price-to-income, latest year](transforms/price-to-rent-against-price-to-income-latest.polars.py) (polars)
- [{{country}}: new and existing dwellings against rents](transforms/country-new-and-existing-dwellings-against-rents.polars.py) (polars)

Graphs:

- [Prices against rents since 2015, country by country](graphs/prices-against-rents-since-2015-country-by.js)
- [The price-to-rent ratio over time](graphs/the-price-to-rent-ratio-over-time.js)
- [Price-to-rent, every country and year](graphs/price-to-rent-every-country-and-year.js)
- [Dear against rents, dear against incomes](graphs/dear-against-rents-dear-against-incomes.js)
- [{{country}}: new and existing homes, rents and incomes](graphs/country-new-and-existing-homes-rents-and-incomes.js)

Tables:

- Each country now: prices, rents, price-to-rent and its peak

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/eu-house-prices-rents`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
