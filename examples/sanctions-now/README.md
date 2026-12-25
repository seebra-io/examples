# Sanctions now: who the US, UK, EU and UN list, and what changed

OFAC's SDN and non-SDN lists, the UK Sanctions List, the EU's financial sanctions and the UN Security Council's list, counted on 2 Dec 2026: 34,000 targets by kind (people, companies, ships, aircraft), by theme (Russia, Iran, terrorism, drugs, North Korea...), by month designated and by nationality. OFAC's list updates and its latest change, entry by entry, read live; watch OFAC's updates to hear of each new one. Caveats: lists aren't matched to each other; not a screening tool.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-sanctions-now) · [open the example](https://www.seebra.io/?example=sanctions-now) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fsanctions-now) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Society

## Sources

- OFAC Sanctions List Service (US Treasury): <https://sanctionslistservice.ofac.treas.gov>

## Steps

Queries:

- [OFAC list updates in {{year}}](.seebra/query/a5c51b82-60cd-5386-8a5c-7e56535a5bac.json)
- [OFAC's latest list update (change file)](.seebra/query/dfcb22b9-c209-57cd-ab4e-36efc0ae07cb.json)
- [OFAC consolidated non-SDN lists (CONS_PRIM.CSV)](.seebra/query/fbd80615-5aa1-5fc6-8f3e-570ba8d2a9ac.json)

Transformations:

- [OFAC's latest update: who was added, changed or removed](transforms/ofac-s-latest-update-who-was-added-changed-or.js) (javascript)
- [Non-SDN targets and what their programme means](transforms/non-sdn-targets-and-what-their-programme-means.js) (javascript)
- [Largest programmes per list, with their theme](transforms/largest-programmes-per-list-with-their-theme.js) (javascript)
- [About, sources, how to watch, caveats](transforms/about-sources-how-to-watch-caveats.js) (javascript)

Graphs:

- [Who is listed: five lists, 34,000 targets](graphs/who-is-listed-five-lists-34-000-targets.js)
- [What for: themes, list by list](graphs/what-for-themes-list-by-list.js)
- [When: today's targets by month designated](graphs/when-today-s-targets-by-month-designated.js)
- [OFAC's rhythm: list updates per month, live](graphs/ofac-s-rhythm-list-updates-per-month-live.js)
- [Nationalities named, by list](graphs/nationalities-named-by-list.js)

Tables:

- OFAC's latest update, live: who was added, changed or removed
- Largest programmes per list, with their theme
- OFAC's non-SDN lists, live: sectoral, Chinese military companies, Hong Kong

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/sanctions-now/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/sanctions.json](data/sanctions.json) (82 KB), the data node *Sanctions lists counted (OFAC, UK, EU, UN), 2 Dec 2026*: Counted on 2 December 2026 from each authority's own file: OFAC's SDN.CSV and CONS_PRIM.CSV (US Treasury), the UK Sanctions List CSV (FCDO), the EU Financial Sanctions Files CSV (European Commission, generated 27 November 2026) and the UN Security Council's consolidated XML. Per list: targets by kind, by programme and theme, by month designated (UK, EU, UN), by stated nationality; and OFAC's list updates 2024 to 2 December 2026. `sources` names each file and its page; `caveats` says what the counts are and aren't.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/sanctions-now`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
