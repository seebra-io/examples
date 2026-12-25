# Who owes whom in AI: deals, debt and the revenue gap

The money between AI companies as of 28 Nov 2026: 64 deals (cloud contracts, investments, chip orders, vendor financing, guarantees, warrants) as a network and a payer × payee matrix; round trips where suppliers fund their customers; leverage and backlog read live from SEC's XBRL frames; capex against operating cash flow; OpenAI's and Anthropic's commitments against their revenue; and the revenue gap, with depreciation at a useful life you choose. Caveats: many amounts are ceilings, options or press reports; leases and SPVs sit outside debt.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-ai-money-web) · [open the example](https://www.seebra.io/?example=ai-money-web) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fai-money-web) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Economy

## Sources

- SEC EDGAR XBRL frames (data.sec.gov): <https://data.sec.gov/api/xbrl>

## Steps

Queries:

- [Liabilities, every US filer, at {{quarter}}](.seebra/query/1bc4a40e-4c10-5800-8f54-8c41ac05af36.json)
- [Stockholders' equity, every US filer, at {{quarter}}](.seebra/query/798c5bdb-b87b-5e3a-a883-ba584724ed48.json)
- [Assets, every US filer, at {{quarter}}](.seebra/query/80d1c4ca-075a-55e2-a8a6-99c3f1eb8387.json)
- [Remaining performance obligations (backlog) at {{quarter}}](.seebra/query/102de15f-7532-5f5f-b4c3-5fb1d9a6493b.json)

Transformations:

- [Every deal: payer, payee, amount, certainty, source](transforms/every-deal-payer-payee-amount-certainty-source.js) (javascript)
- [Round trips: pairs with money both ways](transforms/round-trips-pairs-with-money-both-ways.js) (javascript)
- [Balance sheets and ratios (filings)](transforms/balance-sheets-and-ratios-filings.js) (javascript)
- [The labs: valuation, revenue, burn, commitments](transforms/the-labs-valuation-revenue-burn-commitments.js) (javascript)
- [Caveats](transforms/caveats.js) (javascript)

Graphs:

- [Who pays whom: 64 deals between AI companies](graphs/who-pays-whom-64-deals-between-ai-companies.js)
- [Who buys from whom: payer × payee, USD billions](graphs/who-buys-from-whom-payer-payee-usd-billions.js)
- [Round trips: money that comes back](graphs/round-trips-money-that-comes-back.js)
- [Leverage: who owes more than it owns](graphs/leverage-who-owes-more-than-it-owns.js)
- [Backlog: years of today's revenue already sold](graphs/backlog-years-of-today-s-revenue-already-sold.js)
- [Building out of cash flow, or beyond it](graphs/building-out-of-cash-flow-or-beyond-it.js)
- [The labs: commitments many years of revenue ahead](graphs/the-labs-commitments-many-years-of-revenue-ahead.js)
- [The gap: revenue needed against revenue earned](graphs/the-gap-revenue-needed-against-revenue-earned.js)

Tables:

- Every deal, with its source
- Balance sheets and ratios from the filings
- The labs' numbers

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/ai-money-web/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/ai-money.json](data/ai-money.json) (41 KB), the data node *Deals, balance sheets, the labs' numbers and projections*: Curated on 28 November 2026 from company filings (SEC 10-Q/10-K/8-K/S-1, SoftBank and TSMC investor relations), company announcements and press reports (CNBC, Bloomberg, TechCrunch, The Information, Axios). Every deal and figure carries its source link. Amounts in USD billions; deals run payer → payee, the way money goes or would go, with `certainty` saying whether the amount is firm, a ceiling (up to), conditional, a letter of intent, press-reported or an estimate. Balance sheets are each company's latest quarter; TTM figures are last fiscal year + this year to date − last year to date.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/ai-money-web`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
