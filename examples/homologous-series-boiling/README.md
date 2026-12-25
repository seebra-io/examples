# Boiling points along homologous series: CH2 steps, hydrogen bonds and branching

PubChem boiling points of seven homologous series (alkanes to carboxylic acids) and all 35 alkane isomers of C5–C8, with live PubChem properties and Wikidata values: the CH2 increment falls from 72.9 K to 16.3 K, hydrogen bonds add up to 262 K, a power law Tb = a·n^b fits each series (b 0.21–0.53), and each branch costs 4.6–13.3 K. Caveats: values parsed from free text; PubChem's own sources disagree by up to 237 K.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-homologous-series-boiling) · [open the example](https://www.seebra.io/?example=homologous-series-boiling) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fhomologous-series-boiling) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Science

## Sources

- PubChem PUG REST: <https://pubchem.ncbi.nlm.nih.gov/rest/pug>
- Wikidata Query Service: <https://query.wikidata.org>

## Steps

Queries:

- [Formula, molar mass, SMILES and H-bond counts of the 102 compounds](.seebra/query/3901b5ea-dce1-532a-8b9c-8ace1e2540f3.json)
- [Boiling points on Wikidata for the same CIDs (P2102, with pressure)](.seebra/query/221f690a-f0c5-52e5-8cef-b697e4259c4d.json)

Transformations:

- [Properties, carbon number and branches](transforms/properties-carbon-number-and-branches.polars.py) (polars)
- [Wikidata boiling points in K at normal pressure](transforms/wikidata-boiling-points-in-k-at-normal-pressure.polars.py) (polars)
- [Every compound: boiling point, properties, sources](transforms/every-compound-boiling-point-properties-sources.sql) (sql)
- [Homologous series with the CH2 increment](transforms/homologous-series-with-the-ch2-increment.polars.py) (polars)
- [Power-law and log fits per series](transforms/power-law-and-log-fits-per-series.polars.py) (polars)
- [Fit quality per series](transforms/fit-quality-per-series.sql) (sql)
- [Fitted curves](transforms/fitted-curves.sql) (sql)
- [Offsets against the n-alkanes](transforms/offsets-against-the-n-alkanes.sql) (sql)
- [Alkane isomers C5-C8 against the straight chain](transforms/alkane-isomers-c5-c8-against-the-straight-chain.polars.py) (polars)
- [Kelvin per branch, per isomer group](transforms/kelvin-per-branch-per-isomer-group.polars.py) (polars)
- [The chosen isomer group: {{group}}](transforms/the-chosen-isomer-group-group.sql) (sql)
- [PubChem against Wikidata](transforms/pubchem-against-wikidata.sql) (sql)

Graphs:

- [Boiling point against carbon number, seven series](graphs/boiling-point-against-carbon-number-seven-series.js)
- [The CH2 increment shrinks along the chain](graphs/the-ch2-increment-shrinks-along-the-chain.js)
- [Hydrogen bonding's offset over the alkanes](graphs/hydrogen-bonding-s-offset-over-the-alkanes.js)
- [Tb = a·n^b: the power law on log axes](graphs/tb-a-n-b-the-power-law-on-log-axes.js)
- [Branching: the alkane isomers of C5 to C8](graphs/branching-the-alkane-isomers-of-c5-to-c8.js)
- [PubChem against Wikidata, and PubChem against itself](graphs/pubchem-against-wikidata-and-pubchem-against.js)

Tables:

- Fits per series: power law and log law
- The {{group}} isomers
- Every compound, its boiling point and its source

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/homologous-series-boiling/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/pubchem_boiling_points.json](data/pubchem_boiling_points.json) (34 KB), the data node *PubChem boiling points (PUG View), 102 compounds, 12 Dec 2026*: Boiling points as PubChem shows them under Chemical and Physical Properties > Experimental Properties > Boiling Point (PUG View, https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/compound/<cid>/JSON?heading=Boiling+Point), fetched 12 December 2026 for 102 compounds: seven homologous series (n-alkanes C1-C16, 1-alkenes, 1-chloroalkanes, aldehydes, 1-amines, 1-alcohols, carboxylic acids) and every alkane isomer of C5-C8. One request per compound, so the values are kept here rather than fetched live. Kept: values from US-government and ILO-WHO sources only (HSDB first, then PAC/US DOE, CAMEO Chemicals/NOAA, NIOSH, OSHA, ICSC); HMDB, DrugBank and JECFA are left out for their licences. Each value is parsed from its text (a range gives its midpoint; °C and °F to K; values at other pressures dropped); the text is kept beside it. 24 compounds (most C7-C8 isomers, heptyl- and octylamine, 1-chlorohexane and -heptane) have no such value in PubChem: the board takes Wikidata's instead. Credit: PubChem (NCBI/NLM) and the named source; US-government sources are public domain.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/homologous-series-boiling`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
