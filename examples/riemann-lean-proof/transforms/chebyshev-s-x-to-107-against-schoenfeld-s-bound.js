// What RH says about the primes, checked to X = 10⁷. Chebyshev's
// ψ(x) = Σ log p over prime powers pᵏ ≤ x counts primes with weights; the
// prime number theorem says ψ(x) ~ x. RH is equivalent to an error of size
// √x·log²x: Schoenfeld (1976), |ψ(x) − x| < √x·log²x / 8π for x ≥ 73.2,
// the bound Andrew Sutherland proved equivalent to RH in Lean on 26 Nov 2026.
// We sieve every prime power below X and follow (ψ(x) − x)/√x through
// 1,200 log-spaced bins, keeping each bin's extremes (just before a jump
// ψ − x is lowest, just after it highest).
// Out: {rows: [{x, lo, hi, bound}], worst: {...}, small: [{x, psi}]}
(() => {
  const X = data.compute?.psi_limit ?? 1e7, BINS = 1200;
  const sieve = new Uint8Array(X + 1);
  const pp = [];                                   // [prime power, log p]
  for (let p = 2; p <= X; p++) {
    if (sieve[p]) continue;
    for (let m = p * p; m <= X; m += p) sieve[m] = 1;
    for (let q = p; q <= X; q *= p) pp.push([q, Math.log(p)]);
  }
  pp.sort((a, b) => a[0] - b[0]);
  const edge = (i) => Math.exp(Math.log(2) + (Math.log(X) - Math.log(2)) * i / BINS);
  const rows = [];
  let psi = 0, bin = 0, lo = Infinity, hi = -Infinity, worst = {ratio: 0};
  const bound = (x) => Math.sqrt(x) * Math.log(x) ** 2 / (8 * Math.PI);
  const see = (x, v) => {
    while (x > edge(bin + 1)) { if (lo < Infinity) rows.push({x: edge(bin + 0.5), lo, hi, bound: Math.log(edge(bin + 0.5)) ** 2 / (8 * Math.PI)}); bin++; lo = Infinity; hi = -Infinity; }
    const e = (v - x) / Math.sqrt(x);
    lo = Math.min(lo, e); hi = Math.max(hi, e);
    if (x >= 73.2) { const r = Math.abs(v - x) / bound(x); if (r > worst.ratio) worst = {ratio: r, x, psi: v, error: v - x, bound: bound(x)}; }
  };
  const small = [];
  for (const [q, l] of pp) {
    see(q, psi);                                   // just before the jump at q
    psi += l;
    see(q, psi);                                   // at q
    if (q <= 1000) small.push({x: q, psi});
  }
  see(X, psi);
  if (lo < Infinity) rows.push({x: edge(bin + 0.5), lo, hi, bound: Math.log(edge(bin + 0.5)) ** 2 / (8 * Math.PI)});
  return {rows, worst, small, limit: X, prime_powers: pp.length, psi_at_limit: psi};
})()