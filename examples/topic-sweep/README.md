# Topic sweep: one term across news, forums, code, CVEs and papers

One search term sent to nine public search APIs at once (GDELT news, Hacker News, Wikipedia edits, a Mastodon hashtag, Bluesky, GitHub issues and new repositories, NVD CVEs, arXiv), normalised to one shape and merged into a single time line, newest first, with per-source counts per day and duplicates merged by URL. Drill down into an item and its source; expand to the CVE ids, domains, places, organisations and names it mentions, each one click from a new sweep. Caveats: each API's newest few dozen matches, not everything; Reddit not queried.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-topic-sweep) · [open the example](https://www.seebra.io/?example=topic-sweep) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Ftopic-sweep) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Society

## Sources

- GDELT DOC 2.0 (news): <https://api.gdeltproject.org/api/v2/doc>
- HN Search (Algolia): <https://hn.algolia.com/api/v1>
- English Wikipedia (MediaWiki API): <https://en.wikipedia.org/w>
- Mastodon (mastodon.social): <https://mastodon.social/api/v1>
- Bluesky public AppView: <https://public.api.bsky.app/xrpc>
- GitHub (unauthenticated search): <https://api.github.com>
- NVD CVE API 2.0 (NIST): <https://services.nvd.nist.gov/rest/json>
- arXiv API: <https://export.arxiv.org/api>

## Steps

Queries:

- [News articles about {{q}} (last {{days}} days)](.seebra/query/01c7568c-dfc3-5ade-b76c-887faa88817f.json)
- [Hacker News stories about {{q}}, newest first](.seebra/query/9366a790-a483-580e-b70b-fbb039efdee8.json)
- [Wikipedia articles matching {{q}}, last edited first](.seebra/query/24460d34-1e88-5b69-81e6-f6b46dc1082a.json)
- [Their latest edits (who, what)](.seebra/query/f13c7167-1bb9-5093-a08d-ea2c17242e50.json)
- [Mastodon posts tagged #{{hashtag}}](.seebra/query/0e539924-060b-50cd-a0cd-4769427c09b1.json)
- [Bluesky posts about {{q}} since {{from}}](.seebra/query/e98de5e5-bd1a-5d80-9cf5-39d3e101936a.json)
- [GitHub issues about {{q}} opened since {{from}}](.seebra/query/1902a336-69ff-5277-a123-1549fd284f58.json)
- [GitHub repositories about {{q}} created since {{from}}](.seebra/query/f52d5788-0e94-595f-aba0-0e10413d9db3.json)
- [CVEs mentioning {{q}}, published {{from}} to {{to}}](.seebra/query/db4adc39-08a2-5765-92f9-48826f480827.json)
- [arXiv papers about {{q}}, newest first](.seebra/query/4be4097e-5e3f-5282-a0c7-cdd2295790fc.json)

Transformations:

- [News (GDELT), normalised](transforms/news-gdelt-normalised.js) (javascript)
- [Hacker News, normalised](transforms/hacker-news-normalised.js) (javascript)
- [Wikipedia edits, normalised](transforms/wikipedia-edits-normalised.js) (javascript)
- [Mastodon #tag, normalised](transforms/mastodon-tag-normalised.js) (javascript)
- [Bluesky, normalised](transforms/bluesky-normalised.js) (javascript)
- [GitHub issues, normalised](transforms/github-issues-normalised.js) (javascript)
- [GitHub new repos, normalised](transforms/github-new-repos-normalised.js) (javascript)
- [CVEs (NVD), normalised](transforms/cves-nvd-normalised.js) (javascript)
- [arXiv papers, normalised](transforms/arxiv-papers-normalised.js) (javascript)

Graphs:

- [Everything on {{q}}: one time line, newest first](graphs/everything-on-q-one-time-line-newest-first.js)
- [Expand: entities to sweep next, and where else to look](graphs/expand-entities-to-sweep-next-and-where-else-to.js)

Tables:

- Sources: coverage, limits and terms

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/topic-sweep/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/sources.json](data/sources.json) (5.6 KB), the data node *Sources: coverage, limits and terms*: The sources this board sweeps, in the order the graphs read them (key, the transformation that normalises it, label, colour), with what each covers, how the time window reaches it, its rate limits, terms and docs, and its own search page. To add a source: a datasource, a query, a transformation that returns {time, source, title, url, snippet, author, via} rows, a row here, and the transformation as the graphs' next input.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/topic-sweep`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
