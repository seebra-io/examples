# US debt and its interest bill: the roll-up after cheap money

Live from the US Treasury: the debt to the penny ($40.8 trillion), the average rate on marketable debt rolling up from 1.42% (January 2022) to 3.63% as cheap notes mature, interest on publicly held debt past $1 trillion a year, net interest larger than defense and Medicare since FY2024, and the bills share that sets how fast new rates arrive.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-us-debt-interest) · [open the example](https://www.seebra.io/?example=us-debt-interest) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fus-debt-interest) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Economy

## Sources

- US Treasury Fiscal Data API: <https://api.fiscaldata.treasury.gov/services/api/fiscal_service>

## Steps

Queries:

- [Debt to the Penny, every business day since {{since}}](.seebra/query/3741d2fb-e893-566a-972a-bc9a9ec8df0d.json)
- [Average interest rates on marketable debt, monthly since {{since}}](.seebra/query/6dee456d-40e2-5cb3-9ed0-e15363355787.json)
- [Marketable debt by kind of security (MSPD table 1), monthly since {{since}}](.seebra/query/8e70a981-21b0-5ae2-95b6-26ab8a8bc8ff.json)
- [Interest expense per month, public issues and trust funds (summed by the API)](.seebra/query/19761ef7-b1da-5f73-8964-646bd2bb328d.json)
- [Outlays by function per fiscal year (Monthly Treasury Statement, table 9, September)](.seebra/query/a25ccc6b-c5af-55cc-8690-ba8e3e6faf9a.json)

Transformations:

- [Debt per month: held by the public and intragovernmental (US$ trillions)](transforms/debt-per-month-held-by-the-public-and.polars.py) (polars)
- [Average rate per kind of marketable security (%)](transforms/average-rate-per-kind-of-marketable-security.polars.py) (polars)
- [Bills share of marketable debt, with the average rates](transforms/bills-share-of-marketable-debt-with-the-average.polars.py) (polars)
- [Bills share and rates as panels](transforms/bills-share-and-rates-as-panels.sql) (sql)
- [Interest per month and over the trailing 12 months, with the effective rate](transforms/interest-per-month-and-over-the-trailing-12.polars.py) (polars)
- [Interest per fiscal year and the effective rate](transforms/interest-per-fiscal-year-and-the-effective-rate.polars.py) (polars)
- [Net interest against the largest outlays, per fiscal year](transforms/net-interest-against-the-largest-outlays-per.polars.py) (polars)

Graphs:

- [The debt, to the penny: $40.8 trillion](graphs/the-debt-to-the-penny-40-8-trillion.js)
- [The average rate rolls up as cheap debt matures](graphs/the-average-rate-rolls-up-as-cheap-debt-matures.js)
- [The interest bill: trailing 12 months](graphs/the-interest-bill-trailing-12-months.js)
- [Net interest against the largest outlays](graphs/net-interest-against-the-largest-outlays.js)
- [Bills: how fast new rates reach the debt](graphs/bills-how-fast-new-rates-reach-the-debt.js)

Tables:

- Interest per fiscal year and the effective rate

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/us-debt-interest`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
