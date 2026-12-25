# F1 dominance and eras: who won, how much, and from where

Every Formula 1 race winner since 1950, live from the Jolpica API: the top driver's and team's share of each season's wins, a Herfindahl index in SQL (2023 Red Bull 9,132, 1988 McLaren 8,828; 1982 the most open), team eras, and races won from pole (28% in the 1980s, 57% in the 2020s). Pick a season for its race-by-race points race and the champion's share of the points.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-f1-dominance-eras) · [open the example](https://www.seebra.io/?example=f1-dominance-eras) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Ff1-dominance-eras) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Fun

## Sources

- Jolpica F1 (Ergast-compatible): <https://api.jolpi.ca/ergast/f1>

## Steps

Queries:

- [Race winners since 1950, page 1 of 12 (rows 1–100)](.seebra/query/e832c1ca-6231-5776-9e3b-ecf9fee73a35.json)
- [Race winners since 1950, page 2 of 12 (rows 101–200)](.seebra/query/9b8b433f-ba02-515c-ae96-d1041e0b226a.json)
- [Race winners since 1950, page 3 of 12 (rows 201–300)](.seebra/query/fb3964e4-641c-52ee-b759-0e8650bb843d.json)
- [Race winners since 1950, page 4 of 12 (rows 301–400)](.seebra/query/1cb8700b-fff3-5599-860c-fe20b4605a29.json)
- [Race winners since 1950, page 5 of 12 (rows 401–500)](.seebra/query/34ab9271-26f9-5c5a-b8ec-95d73ed6ea5f.json)
- [Race winners since 1950, page 6 of 12 (rows 501–600)](.seebra/query/3a858d1c-fb93-505d-8acb-83d5b57d4f50.json)
- [Race winners since 1950, page 7 of 12 (rows 601–700)](.seebra/query/87754be7-3523-5611-8a5a-8860bd179b52.json)
- [Race winners since 1950, page 8 of 12 (rows 701–800)](.seebra/query/66a99d8c-7573-51b5-94a1-a3395e0f5c05.json)
- [Race winners since 1950, page 9 of 12 (rows 801–900)](.seebra/query/85bb4e46-dff4-5f07-ba92-5159b8fdc4bb.json)
- [Race winners since 1950, page 10 of 12 (rows 901–1000)](.seebra/query/1c203155-efc7-5193-ab2b-4257bac85509.json)
- [Race winners since 1950, page 11 of 12 (rows 1001–1100)](.seebra/query/b458723f-799d-58e0-bafc-b2a5089966c1.json)
- [Race winners since 1950, page 12 of 12 (rows 1101–1200)](.seebra/query/dec73869-566e-586f-8840-cb524d88258d.json)
- [{{season}}: every race result, page 1 of 6](.seebra/query/2563cc2c-6316-53ff-975e-f83436cee482.json)
- [{{season}}: every race result, page 2 of 6](.seebra/query/175730fe-bd39-5173-a9d7-c9b7971b30ed.json)
- [{{season}}: every race result, page 3 of 6](.seebra/query/1948d6ff-3869-5878-8c3a-56251287dbb3.json)
- [{{season}}: every race result, page 4 of 6](.seebra/query/31cee40d-3ebd-5cff-b9b7-2e282465e868.json)
- [{{season}}: every race result, page 5 of 6](.seebra/query/4b2d7924-4e7b-5df0-92b7-990d64d085b4.json)
- [{{season}}: every race result, page 6 of 6](.seebra/query/f429f319-ec5b-5cf4-8037-345c75cbbe5f.json)
- [{{season}}: final drivers' championship standings](.seebra/query/0211b865-69f3-596f-935c-71d7876d12f4.json)

Transformations:

- [Race winners, pages 1–8 (flattened)](transforms/race-winners-pages-1-8-flattened.polars.py) (polars)
- [Race winners, pages 9–12 (flattened)](transforms/race-winners-pages-9-12-flattened.polars.py) (polars)
- [Every Formula 1 race winner since 1950](transforms/every-formula-1-race-winner-since-1950.sql) (sql)
- [Dominance per season: top winner's share, Herfindahl index of wins, pole-to-win](transforms/dominance-per-season-top-winner-s-share.sql) (sql)
- [Pole-to-win and concentration by decade](transforms/pole-to-win-and-concentration-by-decade.sql) (sql)
- [Team eras: each team's share of the wins, season by season (teams with 10+ wins)](transforms/team-eras-each-team-s-share-of-the-wins-season.sql) (sql)
- [{{season}}: every race result (flattened)](transforms/season-every-race-result-flattened.polars.py) (polars)
- [{{season}}: the points race of the eight top scorers, round by round](transforms/season-the-points-race-of-the-eight-top-scorers.polars.py) (polars)
- [{{season}}: championship points and each driver's share](transforms/season-championship-points-and-each-driver-s.polars.py) (polars)
- [{{season}}: the champion's share of the points, and the Herfindahl index of points](transforms/season-the-champion-s-share-of-the-points-and.sql) (sql)

Graphs:

- [Dominance per season: the top driver's and top team's share of the wins](graphs/dominance-per-season-the-top-driver-s-and-top.js)
- [Herfindahl index of the wins, drivers and teams](graphs/herfindahl-index-of-the-wins-drivers-and-teams.js)
- [Team eras: who won, season by season](graphs/team-eras-who-won-season-by-season.js)
- [Pole-to-win: races won from the front of the grid](graphs/pole-to-win-races-won-from-the-front-of-the-grid.js)
- [The {{season}} points race](graphs/the-season-points-race.js)

Tables:

- {{season}}: the leaders' share of the points and the HHI
- Every season: winners, concentration, pole-to-win

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/f1-dominance-eras`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
