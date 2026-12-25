# Python versions: how fast new releases arrive and how long old ones linger

pypistats.org's daily downloads by Python version for a package you pick (numpy, boto3, django ... 19 in the dropdown), read live, against endoflife.date's Python calendar: weekly shares, the life cycle of a release (numpy's share peaks on 3.12, at three years), who gains and loses over five months, how fast 3.15 is picked up after its October 2026 release (numpy: 1.1% after two months), and the long tail on end-of-life Python across 19 big packages (boto3 72%, numpy 23%, fastapi 5%). Caveats: downloads are installs, mostly CI and containers, not users; pypistats keeps 180 days.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-python-version-adoption) · [open the example](https://www.seebra.io/?example=python-version-adoption) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fpython-version-adoption) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Tech

## Sources

- pypistats.org: <https://pypistats.org/api>
- endoflife.date: <https://endoflife.date/api/v1>

## Steps

Queries:

- [{{pkg}}: daily downloads by Python version (180 days)](.seebra/query/3da21aa9-75d1-58c9-916b-65dd167314ee.json)
- [Python releases: release, bugfix end and end of life](.seebra/query/3de52850-64d1-59f9-a242-1558b94d4739.json)

Transformations:

- [Python releases with their support dates](transforms/python-releases-with-their-support-dates.polars.py) (polars)
- [{{pkg}}: daily downloads per Python version, with its dates](transforms/pkg-daily-downloads-per-python-version-with-its.polars.py) (polars)
- [{{pkg}}: each Python version now and five months ago](transforms/pkg-each-python-version-now-and-five-months-ago.polars.py) (polars)
- [{{pkg}}: weekly share per Python version](transforms/pkg-weekly-share-per-python-version.polars.py) (polars)
- [{{pkg}}: the newest releases, day by day](transforms/pkg-the-newest-releases-day-by-day.polars.py) (polars)
- [Release calendar with {{pkg}}'s share now](transforms/release-calendar-with-pkg-s-share-now.polars.py) (polars)
- [19 packages: share and status per Python version](transforms/19-packages-share-and-status-per-python-version.polars.py) (polars)
- [19 packages: share on end-of-life Python](transforms/19-packages-share-on-end-of-life-python.sql) (sql)

Graphs:

- [{{pkg}}'s downloads by Python version, week by week](graphs/pkg-s-downloads-by-python-version-week-by-week.js)
- [The life cycle of a Python version, in {{pkg}}'s downloads](graphs/the-life-cycle-of-a-python-version-in-pkg-s.js)
- [Gaining and losing: five months of {{pkg}}](graphs/gaining-and-losing-five-months-of-pkg.js)
- [How fast the newest Python is picked up by {{pkg}}](graphs/how-fast-the-newest-python-is-picked-up-by-pkg.js)
- [The long tail: 19 big packages on end-of-life Python](graphs/the-long-tail-19-big-packages-on-end-of-life.js)
- [Python's release calendar and {{pkg}}'s share per version](graphs/python-s-release-calendar-and-pkg-s-share-per.js)

Tables:

- {{pkg}}: every Python version, now and five months ago

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/python-version-adoption/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/pypi_packages_30d.json](data/pypi_packages_30d.json) (33 KB), the data node *19 big packages: downloads by Python version, 30 days to 11 Dec 2026*: Fetched from pypistats.org (https://pypistats.org/api/packages/<package>/python_minor) on 12 December 2026 for 19 of the most downloaded packages on PyPI: per package and Python minor version, the downloads in the 30 days 12 November to 11 December 2026. Downloads with no Python version reported ('null', about 2% for numpy) are left out, and so are junk versions (under 10,000 downloads in 180 days and not a Python release). pypistats.org (MIT-licensed code, by Christopher Flynn) aggregates the Python Software Foundation's public PyPI download logs on Google BigQuery; mirrors are excluded.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/python-version-adoption`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
