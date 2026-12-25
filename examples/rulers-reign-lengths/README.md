# How long a reign lasts, and how it ends

Wikidata's reigns of 13 offices (Roman, Byzantine, Chinese, Japanese and Holy Roman emperors, Ottoman sultans, the monarchs of England, Scotland, Sweden, Denmark and France, the Tsars, the Popes): 1,269 reigns as lengths, Kaplan–Meier survival curves with today's rulers censored, how each reign ended, and the rate of being killed per year of reign. Roman emperors reigned a median 3.1 years and 44% were killed in office; the first year is the most dangerous. Click a ruler for Wikidata. Caveats: manner of death is blank for 57% of reigns, year-only dates, co-rulers.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-rulers-reign-lengths) · [open the example](https://www.seebra.io/?example=rulers-reign-lengths) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Frulers-reign-lengths) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Society

## Sources

- Wikidata Query Service (SPARQL): <https://query.wikidata.org>

## Steps

Queries:

- [Every reign of 13 offices: dates, birth, death, manner of death, end cause, family](.seebra/query/ce41c357-0dff-55de-8eb7-d96977b13b3d.json)

Transformations:

- [Reigns: length in years, how each ended, link to Wikidata](transforms/reigns-length-in-years-how-each-ended-link-to.polars.py) (polars)
- [Kaplan–Meier survival of a reign, per office](transforms/kaplan-meier-survival-of-a-reign-per-office.polars.py) (polars)
- [Per office: reigns, median length, how they ended](transforms/per-office-reigns-median-length-how-they-ended.polars.py) (polars)
- [How reigns ended, per office](transforms/how-reigns-ended-per-office.polars.py) (polars)
- [Killed in office per reign-year, by years since accession](transforms/killed-in-office-per-reign-year-by-years-since.polars.py) (polars)
- [Killed in office, century by century](transforms/killed-in-office-century-by-century.polars.py) (polars)
- [Median reign by age at accession](transforms/median-reign-by-age-at-accession.polars.py) (polars)
- [The chosen office's reigns](transforms/the-chosen-office-s-reigns.polars.py) (polars)

Graphs:

- [How long a reign lasts: 1,269 reigns of 13 offices](graphs/how-long-a-reign-lasts-1-269-reigns-of-13.js)
- [Survival of a reign (Kaplan–Meier)](graphs/survival-of-a-reign-kaplan-meier.js)
- [How reigns ended](graphs/how-reigns-ended.js)
- [The first year is the most dangerous](graphs/the-first-year-is-the-most-dangerous.js)
- [Killed in office, century by century](graphs/killed-in-office-century-by-century.js)
- [{{office}}: every reign on a timeline](graphs/office-every-reign-on-a-timeline.js)
- [Young rulers reign longer](graphs/young-rulers-reign-longer.js)

Tables:

- Thirteen offices compared

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/rulers-reign-lengths`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
