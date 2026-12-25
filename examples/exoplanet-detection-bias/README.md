# Exoplanet detection bias: what each method can see

NASA Exoplanet Archive, every confirmed planet, live: where transits, radial velocity, microlensing and imaging find planets in period and mass, and why. Polars computes each planet's chance to transit (R★/a: 24% at 1 day, 0.5% at a year) and its star's wobble K (median 2.1 m/s for transiting planets, 29 m/s for RV ones). Discoveries per year by facility (Kepler's two bulk validations, TESS now), and the radius valley at 1.7–1.9 R⊕ that appears only with precise radii. Caveats: half the archive's masses are computed from radius; RV masses are minimums.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-exoplanet-detection-bias) · [open the example](https://www.seebra.io/?example=exoplanet-detection-bias) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fexoplanet-detection-bias) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Space

## Sources

- NASA Exoplanet Archive TAP: <https://exoplanetarchive.ipac.caltech.edu/TAP>

## Steps

Queries:

- [Every confirmed planet: method, facility, period, radius, mass and its provenance (pscomppars)](.seebra/query/144f62c4-25fd-509f-abe3-cadb038867e6.json)

Transformations:

- [Planets with method group, mass provenance, transit chance R★/a and RV wobble K](transforms/planets-with-method-group-mass-provenance.polars.py) (polars)
- [Planets with a period and a measured or minimum mass](transforms/planets-with-a-period-and-a-measured-or-minimum.polars.py) (polars)
- [Guide curves for a Sun-like star: K = 1 and 10 m/s, transit chance, the valley's centre](transforms/guide-curves-for-a-sun-like-star-k-1-and-10-m-s.polars.py) (polars)
- [Period distribution per method (0.25-dex bins)](transforms/period-distribution-per-method-0-25-dex-bins.polars.py) (polars)
- [RV wobble K per method (0.2-dex bins), transit and RV](transforms/rv-wobble-k-per-method-0-2-dex-bins-transit-and.polars.py) (polars)
- [Per method: medians, how many masses are measured, share with K < 1 m/s](transforms/per-method-medians-how-many-masses-are-measured.polars.py) (polars)
- [Discoveries per year and facility](transforms/discoveries-per-year-and-facility.polars.py) (polars)
- [Small transiting planets per radius bin: all, and those with precise radii](transforms/small-transiting-planets-per-radius-bin-all-and.polars.py) (polars)
- [Precise small transiting planets for the period–radius plane](transforms/precise-small-transiting-planets-for-the-period.polars.py) (polars)

Graphs:

- [Where each method looks: period against mass](graphs/where-each-method-looks-period-against-mass.js)
- [Why transits find short periods](graphs/why-transits-find-short-periods.js)
- [Why radial velocity finds heavy planets: the star's wobble K](graphs/why-radial-velocity-finds-heavy-planets-the-star.js)
- [Discoveries per year, by facility](graphs/discoveries-per-year-by-facility.js)
- [The radius valley (Fulton gap)](graphs/the-radius-valley-fulton-gap.js)
- [The valley tilts: period against radius](graphs/the-valley-tilts-period-against-radius.js)

Tables:

- Per discovery method: what it finds and how its masses were obtained

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/exoplanet-detection-bias`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
