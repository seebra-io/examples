# Volcanic explosivity: a power law, and a record that grows with observation

The Smithsonian's 11,109 Holocene eruptions, live from its WFS: eruptions per century per VEI fall as a power law (each step 5.3× rarer, R² = 0.994 since 1900), so the three VEI 6 eruptions since 1900 erupted 55% of the tephra; the law predicts a VEI 7 every 257 years, the Holocene had one per 1,718. Small eruptions recorded per century rose 167-fold since the 1000s, large ones 6-fold: a completeness plot shows where the record holds. Map and ranking of the most active volcanoes. Caveats: VEI is coarse; eruptions count once however long.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-volcano-explosivity) · [open the example](https://www.seebra.io/?example=volcano-explosivity) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fvolcano-explosivity) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Earth

## Sources

- Smithsonian Global Volcanism Program (GeoServer WFS): <https://webservices.volcano.si.edu/geoserver/GVP-VOTW>

## Steps

Queries:

- [Holocene eruptions (Volcanoes of the World), CSV](.seebra/query/058226ed-eb7e-56e2-b506-69b6859f64ff.json)
- [Holocene volcanoes (Volcanoes of the World), CSV](.seebra/query/e50fa8a7-10de-5441-bf27-0a053d9d92f7.json)

Transformations:

- [Eruptions with VEI, year, dating method and volcano](transforms/eruptions-with-vei-year-dating-method-and.polars.py) (polars)
- [Eruptions per century per VEI since {{since}}](transforms/eruptions-per-century-per-vei-since-since.polars.py) (polars)
- [Power-law fit over VEI {{vei_lo}}–{{vei_hi}} and recurrence](transforms/power-law-fit-over-vei-vei-lo-vei-hi-and.polars.py) (polars)
- [Eruptions per century since 1000 CE, by VEI class](transforms/eruptions-per-century-since-1000-ce-by-vei-class.polars.py) (polars)
- [Rate per VEI class against the start year](transforms/rate-per-vei-class-against-the-start-year.polars.py) (polars)
- [Volcanoes ranked by eruptions since {{since}}](transforms/volcanoes-ranked-by-eruptions-since-since.polars.py) (polars)

Graphs:

- [Holocene volcanoes and their eruptions since {{since}}](graphs/holocene-volcanoes-and-their-eruptions-since.js)
- [Each VEI step is five times rarer: a power law](graphs/each-vei-step-is-five-times-rarer-a-power-law.js)
- [Frequency × magnitude: the rare large eruptions erupt most tephra](graphs/frequency-magnitude-the-rare-large-eruptions.js)
- [The record grows with observation](graphs/the-record-grows-with-observation.js)
- [Where the record is complete: rate against the start year](graphs/where-the-record-is-complete-rate-against-the.js)
- [The most active volcanoes since {{since}}](graphs/the-most-active-volcanoes-since-since.js)

Tables:

- Eruptions per VEI: counts, rates per century and tephra
- The power-law fit and recurrence intervals

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/volcano-explosivity`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
