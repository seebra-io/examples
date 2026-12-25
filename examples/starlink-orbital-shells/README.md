# Starlink's orbital shells

CelesTrak's current element sets for 11,000 Starlink satellites, read live: Polars turns mean motion into height with Kepler's third law and shows five thin shells (53° at 463 km, 43° at 483 km, near-polar, 70°, a new 30.5° shell), launch cohorts from the international designator (2020–2021 launches sinking for disposal), satellites decaying below a chosen height at up to 37 km a day, and OneWeb, Kuiper, Guowang and Qianfan compared. Caveats: SGP4 mean elements; re-entered satellites are gone from the groups.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-starlink-orbital-shells) · [open the example](https://www.seebra.io/?example=starlink-orbital-shells) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fstarlink-orbital-shells) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Space

## Sources

- CelesTrak GP element sets: <https://celestrak.org>

## Steps

Queries:

- [Starlink: current element sets (OMM JSON)](.seebra/query/0efc4087-50ac-5f92-8fc7-1adfd3acb2c2.json)
- [OneWeb: current element sets](.seebra/query/0f61df10-12b3-5c38-b88f-ea6a8c7064b6.json)
- [Amazon Kuiper: current element sets](.seebra/query/27b1cb9f-0485-5d62-9183-1baec4fad6ce.json)
- [Qianfan (Spacesail): current element sets](.seebra/query/9e905f72-936a-5482-8740-3549940368c6.json)
- [Guowang (China SatNet, CelesTrak's hulianwang): current element sets](.seebra/query/1c1b2e3c-8da2-5bb5-af31-562b5cdb7144.json)

Transformations:

- [Five constellations in one table](transforms/five-constellations-in-one-table.sql) (sql)
- [Height from mean motion (Kepler's third law), launch, decay rate, status](transforms/height-from-mean-motion-kepler-s-third-law.polars.py) (polars)
- [Starlink per inclination and 10-km height bin](transforms/starlink-per-inclination-and-10-km-height-bin.polars.py) (polars)
- [Starlink's shells: inclination and 25-km band, 20 satellites or more](transforms/starlink-s-shells-inclination-and-25-km-band-20.polars.py) (polars)
- [Starlink launch cohorts: where each launch's satellites are now](transforms/starlink-launch-cohorts-where-each-launch-s.polars.py) (polars)
- [Low Starlink satellites: height and how fast they fall](transforms/low-starlink-satellites-height-and-how-fast-they.polars.py) (polars)
- [Decaying Starlink satellites per launch year](transforms/decaying-starlink-satellites-per-launch-year.polars.py) (polars)
- [All five constellations per inclination and 20-km band](transforms/all-five-constellations-per-inclination-and-20.polars.py) (polars)
- [Per constellation: satellites, launches, heights, orbit period](transforms/per-constellation-satellites-launches-heights.polars.py) (polars)

Graphs:

- [Starlink's shells: inclination × height](graphs/starlink-s-shells-inclination-height.js)
- [Launch cohorts: where each launch's satellites are now](graphs/launch-cohorts-where-each-launch-s-satellites.js)
- [Decaying satellites: height against fall rate](graphs/decaying-satellites-height-against-fall-rate.js)
- [Retirement by launch year](graphs/retirement-by-launch-year.js)
- [Starlink, OneWeb, Kuiper, Guowang, Qianfan](graphs/starlink-oneweb-kuiper-guowang-qianfan.js)

Tables:

- Starlink's shells, largest first
- Five constellations compared

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/starlink-orbital-shells`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
