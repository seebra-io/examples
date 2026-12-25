# Zipf's law in books and languages

Five Project Gutenberg books read live as plain text and tokenised in Polars: word frequency against rank on log-log axes with the fitted Zipf exponent per book (1.11–1.16 for English, French and German; 0.73 for the Finnish Kalevala), Heaps' law of vocabulary growth (β 0.54–0.77), and the hapax share (39–63% of each vocabulary). Kafka's Metamorphosis in English and German shows the language effect on one story. Parameters take any Gutenberg id; a table suggests 18 books in eight languages. Caveats: letters-only tokens, no lemmatising, front matter counted.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-zipf-law-books) · [open the example](https://www.seebra.io/?example=zipf-law-books) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Fzipf-law-books) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Culture

## Sources

- Project Gutenberg plain-text files (PGLAF): <https://gutenberg.pglaf.org>

## Steps

Queries:

- [Book 1: plain text of Gutenberg #{{book1}}](.seebra/query/d299940c-3ba1-5e8c-84ec-5edabdb7d18b.json)
- [Book 2: plain text of Gutenberg #{{book2}}](.seebra/query/5f56c46a-55ef-571f-bff6-3c3003e204f8.json)
- [Book 3: plain text of Gutenberg #{{book3}}](.seebra/query/e93c70f1-7738-5345-ab2f-5655f140442f.json)
- [Book 4: plain text of Gutenberg #{{book4}}](.seebra/query/732bf4a3-6a5f-53e5-b66a-862d6e350c39.json)
- [Book 5: plain text of Gutenberg #{{book5}}](.seebra/query/901a3fdc-901b-5994-91d7-ec0a833469c3.json)

Transformations:

- [The five books' texts, one row each](transforms/the-five-books-texts-one-row-each.polars.py) (polars)
- [Title, author, language from each book's header](transforms/title-author-language-from-each-book-s-header.polars.py) (polars)
- [Tokens: one row per word, in order](transforms/tokens-one-row-per-word-in-order.polars.py) (polars)
- [Rank-frequency table per book](transforms/rank-frequency-table-per-book.polars.py) (polars)
- [Zipf exponent s per book (least squares, log-log)](transforms/zipf-exponent-s-per-book-least-squares-log-log.polars.py) (polars)
- [Rank-frequency curve, thinned, with the fitted line](transforms/rank-frequency-curve-thinned-with-the-fitted.polars.py) (polars)
- [Where each word first appears](transforms/where-each-word-first-appears.polars.py) (polars)
- [Vocabulary growth with Heaps' β and K](transforms/vocabulary-growth-with-heaps-and-k.polars.py) (polars)
- [Frequency spectrum: hapax, dis legomena, ...](transforms/frequency-spectrum-hapax-dis-legomena.polars.py) (polars)
- [Per book: size, vocabulary, hapaxes, both exponents](transforms/per-book-size-vocabulary-hapaxes-both-exponents.polars.py) (polars)
- [The focus book's 40 most frequent words](transforms/the-focus-book-s-40-most-frequent-words.polars.py) (polars)

Graphs:

- [Zipf's law in five books and four languages](graphs/zipf-s-law-in-five-books-and-four-languages.js)
- [Zipf's s and Heaps' β, book by book](graphs/zipf-s-s-and-heaps-book-by-book.js)
- [Heaps' law: the vocabulary keeps growing](graphs/heaps-law-the-vocabulary-keeps-growing.js)
- [Hapax legomena: half the words occur once](graphs/hapax-legomena-half-the-words-occur-once.js)
- [The focus book's most frequent words](graphs/the-focus-book-s-most-frequent-words.js)

Tables:

- Five books compared: size, vocabulary, hapaxes, exponents
- Books to try: put an id into book1–book5

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/zipf-law-books/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/books.json](data/books.json) (8.1 KB), the data node *Books to try: put an id into book1–book5*: Eighteen Project Gutenberg texts in eight languages (en, fr, de, fi, it, es, sv), chosen so several works come in two or three languages (The Metamorphosis en/de, Kalevala fi/en, Pinocchio it/en/fi, Don Quixote es/en). Title, author, translator, language, subjects and the last 30 days' downloads are from Gutendex (gutendex.com/books/?ids=..., 12 December 2026), a JSON front end to Project Gutenberg's catalogue (public-domain metadata); text_bytes is the size of the plain-text file at gutenberg.pglaf.org. Kept as a file because Gutendex answered in 60–70 s or with 503 when checked: too slow for a live query. Any Gutenberg id works in book1–book5, listed here or not.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/zipf-law-books`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
