# The Riemann hypothesis, proved in Lean: the 17M-line proof and the short one

Levent Alpöge's 17-million-line Lean proof of the Riemann hypothesis (20 Nov 2026) and its short version (25 Nov: 300,000 readable and 76,000 compact lines): the three editions compared, every verification run on a timeline, the short proof mapped file by file from its own contents, and the mathematics: Hardy's Z(t) and Odlyzko's zeros, the zero count, gaps against random matrices, ψ(x) rebuilt from zeros, and Schoenfeld's and Robin's RH-equivalent inequalities checked numerically. Caveats: machine-checked, not yet read by mathematicians; GRH for Dirichlet L-functions only.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-riemann-lean-proof) · [open the example](https://www.seebra.io/?example=riemann-lean-proof) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Friemann-lean-proof) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Science

## Sources

- Andrew Odlyzko's tables of zeros of ζ (University of Minnesota): <https://www-users.cse.umn.edu/~odlyzko/zeta_tables>
- The short proof on GitHub (lsernau/grh-lean, its only commit): <https://raw.githubusercontent.com/lsernau/grh-lean/72fead102f663d5c7a407964a13dc0cf9d977207>

## Steps

Queries:

- [The first 100,000 zeros (accurate to 3·10⁻⁹, 1.8 MB)](.seebra/query/e696e43a-899c-517d-ad75-e94e5dd99243.json)
- [Zeros number 10²¹ + 1 to 10²¹ + 10⁴](.seebra/query/0c66d483-06be-5f7d-9a37-81443bf29de3.json)
- [The readable edition's table of contents (CONTENTS.md)](.seebra/query/b1c29b78-1a0a-57eb-85dd-741cec85367f.json)

Transformations:

- [Three editions, four measures](transforms/three-editions-four-measures.js) (javascript)
- [Every verification run](transforms/every-verification-run.js) (javascript)
- [The five theorems](transforms/the-five-theorems.js) (javascript)
- [Caveats](transforms/caveats.js) (javascript)
- [The short proof file by file: topic, step, title, code lines](transforms/the-short-proof-file-by-file-topic-step-title.js) (javascript)
- [Zeros: Odlyzko's, ours to t = 1000, the count and the gaps](transforms/zeros-odlyzko-s-ours-to-t-1000-the-count-and-the.js) (javascript)
- [Our zeros against Odlyzko's](transforms/our-zeros-against-odlyzko-s.js) (javascript)
- [Gaps between zeros near the 10²¹-th](transforms/gaps-between-zeros-near-the-1021-th.js) (javascript)
- [Chebyshev's ψ(x) to 10⁷ against Schoenfeld's bound](transforms/chebyshev-s-x-to-107-against-schoenfeld-s-bound.js) (javascript)
- [Divisor sums to 10⁶ against Robin's inequality](transforms/divisor-sums-to-106-against-robin-s-inequality.js) (javascript)

Graphs:

- [From 17 million lines to 76,000: three editions of one proof](graphs/from-17-million-lines-to-76-000-three-editions.js)
- [Seven days of checking: every run, by tool and machine](graphs/seven-days-of-checking-every-run-by-tool-and.js)
- [Inside the short proof: 801 files of the readable edition](graphs/inside-the-short-proof-801-files-of-the-readable.js)
- [The zeros on the line: Hardy's Z(t) crossing zero](graphs/the-zeros-on-the-line-hardy-s-z-t-crossing-zero.js)
- [All zeros accounted for: the count S(T) stays near zero](graphs/all-zeros-accounted-for-the-count-s-t-stays-near.js)
- [How zeros space out: like eigenvalues of random matrices](graphs/how-zeros-space-out-like-eigenvalues-of-random.js)
- [The zeros make the primes: ψ(x) rebuilt from zeros](graphs/the-zeros-make-the-primes-x-rebuilt-from-zeros.js)
- [What RH says about the primes, checked to 10 million](graphs/what-rh-says-about-the-primes-checked-to-10.js)
- [Robin's criterion: divisor sums below e^γ n log log n](graphs/robin-s-criterion-divisor-sums-below-e-n-log-log.js)

Tables:

- The five theorems and what they state
- Every verification run
- The short proof, file by file
- Our zeros against Odlyzko's (to t = 1000)

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/riemann-lean-proof/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/riemann-lean.json](data/riemann-lean.json) (20 KB), the data node *The proofs: editions, statements, checks and dates*: Curated from the verification pages Andrew Sutherland keeps at MIT ([original](https://math.mit.edu/~drew/grh/), [short](https://math.mit.edu/~drew/shortgrh/)), the short proof's [README and INDEX](https://github.com/lsernau/grh-lean), the [Lean community's statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) and [Wikipedia](https://en.wikipedia.org/wiki/Alp%C3%B6ge's_proof_of_the_Riemann_hypothesis), as of 27 November 2026. Also holds the limits of the board's own computations (`compute`).

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/riemann-lean-proof`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
