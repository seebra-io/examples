// Robin's criterion (1984): RH holds if and only if
//   σ(n) < e^γ · n · log log n   for every n > 5040,
// σ(n) the sum of n's divisors, γ Euler's constant (e^γ ≈ 1.7811). It fails
// for 26 numbers from 3 to 5040 (OEIS A067698, which also lists 2), the
// last 5040 itself. The original Lean
// proof derives this inequality from RH (robin_inequality, with
// kimihiro64/Robin1984). We sum divisors with a sieve up to N and keep, per
// log-spaced bin, the n with the largest ratio σ(n)/(n log log n), and
// every n where the inequality fails.
(() => {
  const N = data.compute?.robin_limit ?? 1e6, BINS = 80, EG = Math.exp(0.5772156649015329);
  const sigma = new Float64Array(N + 1);
  for (let d = 1; d <= N; d++) for (let m = d; m <= N; m += d) sigma[m] += d;
  const ratio = (n) => sigma[n] / (n * Math.log(Math.log(n)));
  const fails = [], top = new Map();
  let after = {n: null, ratio: 0};
  for (let n = 3; n <= N; n++) {
    const r = ratio(n);
    if (r >= EG) fails.push({n, sigma: sigma[n], ratio: r});
    if (n > 5040 && r > after.ratio) after = {n, sigma: sigma[n], ratio: r};
    const b = Math.min(BINS - 1, Math.floor(BINS * Math.log(n) / Math.log(N)));
    if (!top.has(b) || top.get(b).ratio < r) top.set(b, {n, sigma: sigma[n], ratio: r});
  }
  return {e_gamma: EG, limit: N, fails, best_after_5040: after, envelope: [...top.values()].sort((a, b) => a.n - b.n)};
})()