# Your Facebook network in 3D, from your own export

Who you actually talk to on Facebook and Messenger, from your own Download Your Information export (JSON), opened in your browser and never uploaded: every person in 3D around you, closer the more you interact, coloured by the group chat or Facebook group you share; hover for counts and first and last dates, drill down into one person's chats and interactions, expand to the people they share group chats with, and see when each relationship was active. Runs on a made-up sample until you open yours. Caveats: only what the export holds; names only; no live Facebook API.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-facebook-network) · [open the example](https://www.seebra.io/?example=facebook-network) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Ffacebook-network) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Society

## Steps

Transformations:

- [Read the export: chats, friends, comments, reactions, groups (counts and dates only)](transforms/read-the-export-chats-friends-comments-reactions.js) (javascript)
- [People: interactions, circle, first and last](transforms/people-interactions-circle-first-and-last.js) (javascript)
- [Expand: people linked through shared group chats](transforms/expand-people-linked-through-shared-group-chats.js) (javascript)
- [What the export holds: parts found and missing](transforms/what-the-export-holds-parts-found-and-missing.js) (javascript)
- [Messages per month, top eight people](transforms/messages-per-month-top-eight-people.js) (javascript)
- [Drill down: one person's chats and interactions ({{person}})](transforms/drill-down-one-person-s-chats-and-interactions.js) (javascript)
- [Expand: who {{expand}} shares group chats with](transforms/expand-who-expand-shares-group-chats-with.js) (javascript)

Graphs:

- [Start here: your export, privately](graphs/start-here-your-export-privately.js)
- [Your network in 3D (hover a person; click for Drill down or Expand)](graphs/your-network-in-3d-hover-a-person-click-for.js)
- [When: messages per month with your top eight](graphs/when-messages-per-month-with-your-top-eight.js)

Tables:

- People, by interactions
- Drill down: every chat and interaction with one person
- Expand: who they share group chats with
- What the export holds (found, missing, skipped)

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/facebook-network/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/facebook-export-sample.json](data/facebook-export-sample.json) (546 KB), the data node *Facebook export (made-up sample until you open yours)*: Made up: a sample in the shape of Facebook's Download Your Information export in JSON (friends, Messenger chats, comments and reactions, groups), with Facebook's escaped UTF-8 text, so the board runs before you have your own. Fake names; not anyone's real data. Open your own export with Your files… on this node: its zip files (or the unzipped folder) are read in your browser, only their JSON files are kept, and nothing is uploaded to Seebra.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/facebook-network`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
