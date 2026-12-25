# Heat pumps and the Carnot limit: why flow temperature matters

A year of metered COP from four houses with the same heat pump (heatpumpmonitor.org) against the Carnot limit and the temperature lift.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-heat-pump-carnot) · [open the example](https://www.seebra.io/?example=heat-pump-carnot) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fheat-pump-carnot) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Tech

## Steps

Transformations:

- [Days: Cheshire (underfloor + radiators)](transforms/days-cheshire-underfloor-radiators.polars.py) (polars)
- [Days: Angus (radiators)](transforms/days-angus-radiators.polars.py) (polars)
- [Days: Newcastle (radiators)](transforms/days-newcastle-radiators.polars.py) (polars)
- [Days: London (radiators)](transforms/days-london-radiators.polars.py) (polars)
- [All days, with the Carnot COP](transforms/all-days-with-the-carnot-cop.sql) (sql)
- [COP per 2 K of outdoor temperature](transforms/cop-per-2-k-of-outdoor-temperature.polars.py) (polars)
- [The year per house (SCOP)](transforms/the-year-per-house-scop.polars.py) (polars)
- [COP against Carnot and lift](transforms/cop-against-carnot-and-lift.polars.py) (polars)
- [Carnot curves (theory)](transforms/carnot-curves-theory.polars.py) (polars)

Graphs:

- [COP against outdoor temperature, four houses](graphs/cop-against-outdoor-temperature-four-houses.js)
- [Measured COP against the Carnot limit](graphs/measured-cop-against-the-carnot-limit.js)
- [The Carnot limit and flow temperature](graphs/the-carnot-limit-and-flow-temperature.js)

Tables:

- The year per house
- One law: COP ≈ η × Carnot
- COP per outdoor temperature band

Studies:

- [Does a smaller lift give a higher COP?](.seebra/study/e28426ce-590e-556c-86da-33fad7f8c086.json)

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/heat-pump-carnot/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/system-254-daily-2025-11-to-2026-10.csv](data/system-254-daily-2025-11-to-2026-10.csv) (18 KB), the data node *System 254, Angus (radiators): daily stats, Nov 2025 – Oct 2026*: Daily space-heating stats of HeatpumpMonitor.org system 254 (OpenEnergyMonitor), 1 Nov 2025 – 31 Oct 2026: heat and electricity in kWh, mean flow, return, outside and room temperatures in °C. Saved on 2026-12-13 from [heatpumpmonitor.org/system/stats/daily?id=254&start=17619552…](https://heatpumpmonitor.org/system/stats/daily?id=254&start=1761955200&end=1793491200&fields=timestamp%2Cspace_heat_kwh%2Cspace_elec_kwh%2Cspace_flowT_mean%2Cspace_returnT_mean%2Cspace_outsideT_mean%2Cspace_roomT_mean); the year is closed, so the snapshot equals the live answer. The system's page: [heatpumpmonitor.org/system/view?id=254](https://heatpumpmonitor.org/system/view?id=254). Summer days without space heating are empty.
- [data/system-357-daily-2025-11-to-2026-10.csv](data/system-357-daily-2025-11-to-2026-10.csv) (16 KB), the data node *System 357, Newcastle (radiators): daily stats, Nov 2025 – Oct 2026*: Daily space-heating stats of HeatpumpMonitor.org system 357 (OpenEnergyMonitor), 1 Nov 2025 – 31 Oct 2026: heat and electricity in kWh, mean flow, return, outside and room temperatures in °C. Saved on 2026-12-13 from [heatpumpmonitor.org/system/stats/daily?id=357&start=17619552…](https://heatpumpmonitor.org/system/stats/daily?id=357&start=1761955200&end=1793491200&fields=timestamp%2Cspace_heat_kwh%2Cspace_elec_kwh%2Cspace_flowT_mean%2Cspace_returnT_mean%2Cspace_outsideT_mean%2Cspace_roomT_mean); the year is closed, so the snapshot equals the live answer. The system's page: [heatpumpmonitor.org/system/view?id=357](https://heatpumpmonitor.org/system/view?id=357). Summer days without space heating are empty.
- [data/system-700-daily-2025-11-to-2026-10.csv](data/system-700-daily-2025-11-to-2026-10.csv) (16 KB), the data node *System 700, London (radiators): daily stats, Nov 2025 – Oct 2026*: Daily space-heating stats of HeatpumpMonitor.org system 700 (OpenEnergyMonitor), 1 Nov 2025 – 31 Oct 2026: heat and electricity in kWh, mean flow, return, outside and room temperatures in °C. Saved on 2026-12-13 from [heatpumpmonitor.org/system/stats/daily?id=700&start=17619552…](https://heatpumpmonitor.org/system/stats/daily?id=700&start=1761955200&end=1793491200&fields=timestamp%2Cspace_heat_kwh%2Cspace_elec_kwh%2Cspace_flowT_mean%2Cspace_returnT_mean%2Cspace_outsideT_mean%2Cspace_roomT_mean); the year is closed, so the snapshot equals the live answer. The system's page: [heatpumpmonitor.org/system/view?id=700](https://heatpumpmonitor.org/system/view?id=700). Summer days without space heating are empty.
- [data/system-802-daily-2025-11-to-2026-10.csv](data/system-802-daily-2025-11-to-2026-10.csv) (15 KB), the data node *System 802, Cheshire (underfloor + radiators): daily stats, Nov 2025 – Oct 2026*: Daily space-heating stats of HeatpumpMonitor.org system 802 (OpenEnergyMonitor), 1 Nov 2025 – 31 Oct 2026: heat and electricity in kWh, mean flow, return, outside and room temperatures in °C. Saved on 2026-12-13 from [heatpumpmonitor.org/system/stats/daily?id=802&start=17619552…](https://heatpumpmonitor.org/system/stats/daily?id=802&start=1761955200&end=1793491200&fields=timestamp%2Cspace_heat_kwh%2Cspace_elec_kwh%2Cspace_flowT_mean%2Cspace_returnT_mean%2Cspace_outsideT_mean%2Cspace_roomT_mean); the year is closed, so the snapshot equals the live answer. The system's page: [heatpumpmonitor.org/system/view?id=802](https://heatpumpmonitor.org/system/view?id=802). Summer days without space heating are empty.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/heat-pump-carnot`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
