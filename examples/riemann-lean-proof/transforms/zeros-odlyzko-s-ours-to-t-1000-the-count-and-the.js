// The first 100,000 nontrivial zeros of ζ, ρ = 1/2 + iγ, from Andrew
// Odlyzko's table (accurate to 3·10⁻⁹), and a check of the table's first
// zeros against our own: Hardy's Z(t) is real, |Z(t)| = |ζ(1/2 + it)|, and
// it changes sign at every zero on the critical line. Z by the
// Riemann–Siegel formula (the main sum and the first correction term),
// scanned in steps of 0.01 up to t = CHECK_T; each sign change is refined
// by bisection. Every sign change is a zero exactly on the line.
// Out: {gammas, check: [{n, ours, odlyzko, diff}], curve: [{t, Z}], count: [{n, gamma, smooth, S}], spacings: [..]}
(() => {
  const CHECK_T = 1000, CURVE_T = 80, STEP = 0.01;
  const gammas = String(data).split(/\s+/).filter(Boolean).map(Number).filter(Number.isFinite);
  const theta = (t) => t / 2 * Math.log(t / (2 * Math.PI)) - t / 2 - Math.PI / 8 + 1 / (48 * t) + 7 / (5760 * t ** 3);
  // Riemann–Siegel: Ψ(p) and its first correction −Ψ'''(p)/(96π²), the derivative numerically
  const psi = (p) => { const c = Math.cos(2 * Math.PI * p); return Math.cos(2 * Math.PI * (p * p - p - 1 / 16)) / (Math.abs(c) < 1e-7 ? 1e-7 : c); };
  const psi3 = (p) => { const h = 1e-3; return (psi(p + 2 * h) - 2 * psi(p + h) + 2 * psi(p - h) - psi(p - 2 * h)) / (2 * h ** 3); };
  const Z = (t) => {
    const a = Math.sqrt(t / (2 * Math.PI)), N = Math.floor(a), p = a - N, th = theta(t);
    let s = 0;
    for (let n = 1; n <= N; n++) s += Math.cos(th - t * Math.log(n)) / Math.sqrt(n);
    return 2 * s + (N % 2 ? 1 : -1) * a ** -0.5 * (psi(p) - psi3(p) / (96 * Math.PI ** 2) / a);
  };
  const ours = [], curve = [];
  let t0 = 10, z0 = Z(t0);
  for (let i = 1; t0 < CHECK_T; i++) {
    const t1 = 10 + i * STEP, z1 = Z(t1);
    if (t1 <= CURVE_T && i % 5 === 0) curve.push({t: +t1.toFixed(2), Z: z1});
    if (z0 * z1 < 0) {
      let lo = t0, hi = t1, zl = z0;
      for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2, zm = Z(m); if (zl * zm <= 0) hi = m; else { lo = m; zl = zm; } }
      ours.push((lo + hi) / 2);
    }
    t0 = t1; z0 = z1;
  }
  const check = ours.map((g, i) => ({n: i + 1, ours: +g.toFixed(6), odlyzko: gammas[i], diff: +(g - gammas[i]).toExponential(2)}));
  // Riemann–von Mangoldt: the number of zeros up to height T is
  // N(T) = T/2π · log(T/2πe) + 7/8 + S(T) + O(1/T), S(T) small and wiggly.
  // At the n-th zero, n − 1/2 = N(γₙ) between steps; S = what is left over.
  const smooth = (t) => t / (2 * Math.PI) * Math.log(t / (2 * Math.PI * Math.E)) + 7 / 8;
  const count = [];
  for (let i = 0; i < gammas.length; i++) {
    const n = i + 1;
    if (n <= 200 || n % 16 === 0) count.push({n, gamma: gammas[i], smooth: smooth(gammas[i]), S: n - 0.5 - smooth(gammas[i])});
  }
  // Spacings, unfolded so the mean gap is 1: δₙ = (γₙ₊₁ − γₙ) · log(γₙ/2π) / 2π
  const spacings = [];
  for (let i = 0; i + 1 < gammas.length; i++) spacings.push((gammas[i + 1] - gammas[i]) * Math.log(gammas[i] / (2 * Math.PI)) / (2 * Math.PI));
  return {gammas, check, curve, count, spacings, checked_to: CHECK_T, found: ours.length,
    max_abs_diff: Math.max(...check.map(d => Math.abs(d.diff))),
    largest_gamma: gammas[gammas.length - 1], max_abs_S: Math.max(...count.map(d => Math.abs(d.S)))};
})()