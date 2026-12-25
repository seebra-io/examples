# Chess openings by rating: what works at 1200, 1600 and 2400

255,673 Lichess blitz games (1 Nov 2026, CC0) by rating band and opening, against the Lichess masters explorer read live. Draws are 3.3% of blitz games at 1200 and 7.7% at 2400+, but 49% of masters' games; the Sicilian goes from 4.6% of games at 800 to 18.3% at 2400+; White's gambits score up to 56.5% in club bands and fade at 2200+; masters moved from the Sicilian to 1...e5. Opening dropdown; all in Polars and SQL.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-chess-openings-by-rating) · [open the example](https://www.seebra.io/?example=chess-openings-by-rating) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fchess-openings-by-rating) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Fun

## Sources

- Lichess opening explorer (masters database): <https://explorer.lichess.ovh>

## Steps

Queries:

- [Masters: Black's replies to 1.e4, games since {{since}}](.seebra/query/8a6821b7-9e3a-5b92-875a-0b42aa9cb2b7.json)
- [Masters: Black's replies to 1.e4, games before 2000](.seebra/query/eba67cb9-0608-5f01-a36b-4417f5435092.json)
- [Masters: Black's replies to 1.d4, games since {{since}}](.seebra/query/bb1b4ed4-dda5-562b-b220-9fd4e5f86633.json)

Transformations:

- [Results by rating band, all openings](transforms/results-by-rating-band-all-openings.polars.py) (polars)
- [{{opening}} by rating band, against all openings](transforms/opening-by-rating-band-against-all-openings.polars.py) (polars)
- [Each opening's share of the games in each band, and its tilt toward strong players](transforms/each-opening-s-share-of-the-games-in-each-band.polars.py) (polars)
- [Gambits: the gambiteer's score against their side's usual score, by band](transforms/gambits-the-gambiteer-s-score-against-their-side.polars.py) (polars)
- [Masters after 1.e4: each reply's games and results](transforms/masters-after-1-e4-each-reply-s-games-and.polars.py) (polars)
- [Masters after 1.d4: each reply's games and results](transforms/masters-after-1-d4-each-reply-s-games-and.polars.py) (polars)
- [Masters: replies to 1.e4 and 1.d4, games since {{since}}](transforms/masters-replies-to-1-e4-and-1-d4-games-since.sql) (sql)
- [Lichess blitz: the first two moves, in three rating groups](transforms/lichess-blitz-the-first-two-moves-in-three.polars.py) (polars)
- [Each reply to 1.e4 and 1.d4: White's score and draws, club blitz against masters](transforms/each-reply-to-1-e4-and-1-d4-white-s-score-and.sql) (sql)
- [Masters: how the replies to 1.e4 changed, before 2000 against since {{since}}](transforms/masters-how-the-replies-to-1-e4-changed-before.polars.py) (polars)

Graphs:

- [Draws rise with rating; masters draw half their games](graphs/draws-rise-with-rating-masters-draw-half-their.js)
- [{{opening}} by rating band: results and White's score](graphs/opening-by-rating-band-results-and-white-s-score.js)
- [Who plays what: each opening's share of the games by rating](graphs/who-plays-what-each-opening-s-share-of-the-games.js)
- [Gambits fade with rating](graphs/gambits-fade-with-rating.js)
- [Replies to 1.e4 and 1.d4: club blitz against masters](graphs/replies-to-1-e4-and-1-d4-club-blitz-against.js)
- [Masters' answers to 1.e4, before 2000 and since {{since}}](graphs/masters-answers-to-1-e4-before-2000-and-since.js)

Tables:

- {{opening}} by rating band (Lichess blitz)

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/chess-openings-by-rating/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/lichess-blitz-2026-11.json](data/lichess-blitz-2026-11.json) (106 KB), the data node *Lichess blitz games by rating band and opening (1 Nov 2026, 255,673 games)*: Counted on 12 December 2026 from the Lichess open database (database.lichess.org, CC0): the first 200 MB of lichess_db_standard_rated_2026-11.pgn.zst, which holds the rated games started on 1 November 2026 from 00:00 UTC (616,578 games, read from their PGN headers and first moves). Kept: rated blitz games (Lichess's speed class), ended normally or on time, no BOT accounts, the two players within 150 rating points of each other: 255,673 games. `rows`: one row per rating band (the mean of both players' Lichess blitz ratings, floored to 200; 600 = below 800, 2400 = 2400 and above), opening family (the PGN Opening header up to its colon; families under 500 games here are 'Other openings') and who gambits (`gambit`: white, black or none, by family), with white wins, draws, black wins, games lost on time and the summed rating gap. `first_moves`: per band, the first two moves (SAN) played at least 1,000 times. Why a snapshot: Lichess's own opening explorer for its database (explorer.lichess.ovh/lichess) now asks for a token; its masters database is still open and is read live below.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/chess-openings-by-rating`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
