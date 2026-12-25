// The gaps between consecutive zeros, unfolded so the mean gap is 1, at two
// heights: the first 100,000 zeros and 10,000 near the 10²¹-th (Odlyzko).
// Montgomery's pair-correlation conjecture: they repel like the eigenvalues
// of a random Hermitian matrix (GUE; the curve is Wigner's surmise
// p(s) = 32s²/π²·e^(−4s²/π)), not like independent points (Poisson, e^(−s)).
const [low, high] = Array.isArray(data) ? data : [data, null];
const BIN = 0.05, MAX = 3;
const hist = (xs, label) => {
  const counts = new Array(Math.round(MAX / BIN)).fill(0);
  for (const x of xs) if (x < MAX) counts[Math.floor(x / BIN)]++;
  return counts.map((c, i) => ({s: (i + 0.5) * BIN, density: c / (xs.length * BIN), sample: label}));
};
const rows = [...hist(low?.spacings ?? [], "first 100,000 zeros (γ up to 74,921)"), ...hist(high?.spacings ?? [], "10,000 zeros near the 10²¹-th")];
const curve = d3.range(0, MAX + 0.001, 0.02).flatMap(s => [
  {s, density: 32 * s * s / Math.PI ** 2 * Math.exp(-4 * s * s / Math.PI), model: "GUE (Wigner surmise)"},
  {s, density: Math.exp(-s), model: "Poisson (independent)"}]);
return plot({
  height: Math.max(360, (fit?.height ?? 440) - 30),
  x: {label: "gap between neighbouring zeros, in mean gaps →", domain: [0, MAX]},
  y: {label: "↑ density", grid: true},
  color: {domain: ["first 100,000 zeros (γ up to 74,921)", "10,000 zeros near the 10²¹-th", "GUE (Wigner surmise)", "Poisson (independent)"],
    range: ["#a78bfa", "#f97316", "currentColor", "#71717a"], legend: true},
  marks: [
    Plot.lineY(rows, {x: "s", y: "density", stroke: "sample", curve: "step", strokeWidth: 1.8, tip: true}),
    Plot.lineY(curve, {x: "s", y: "density", stroke: "model", strokeDasharray: d => null, strokeWidth: 1.2, strokeOpacity: 0.9}),
    Plot.ruleY([0]),
  ],
});