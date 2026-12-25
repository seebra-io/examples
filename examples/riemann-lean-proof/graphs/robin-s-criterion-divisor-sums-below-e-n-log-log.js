// Robin's criterion: RH holds if and only if σ(n) < e^γ·n·log log n for
// every n > 5040. The dots are, per log-spaced bin of n, the n with the
// largest σ(n)/(n log log n); red: the 26 numbers from 3 to 5040 where the
// inequality fails (OEIS A067698). Past 5040 every n stays below e^γ ≈ 1.781;
// the maxima hover near 1.70–1.75 (its lim sup is e^γ, reached only as
// n → ∞, far beyond any sieve). Hover a dot for n and σ(n).
const s = data || {};
const EG = s.e_gamma ?? Math.exp(0.5772156649015329);
const env = (s.envelope || []).filter(d => d.n >= 100);
const fails = (s.fails || []).filter(d => d.n >= 100);
const best = s.best_after_5040;
return plot({
  height: Math.max(360, (fit?.height ?? 440) - 30),
  x: {type: "log", label: "n (log scale) →", grid: true},
  y: {label: "↑ σ(n) / (n·log log n)", domain: [1.35, 2.25], grid: true},
  marks: [
    Plot.ruleX([5040], {stroke: "currentColor", strokeDasharray: "3,3", strokeOpacity: 0.6}),
    Plot.ruleY([EG], {stroke: "#ef4444", strokeDasharray: "4,3"}),
    Plot.text([EG], {y: d => d, frameAnchor: "right", text: () => "e^γ ≈ 1.781", dy: -8, fill: "#ef4444"}),
    Plot.line(env, {x: "n", y: "ratio", stroke: "#a78bfa", strokeOpacity: 0.5, clip: true}),
    Plot.dot(env, {x: "n", y: "ratio", r: 2.2, fill: "#a78bfa", clip: true, tip: true, channels: {n: "n", "σ(n)": "sigma", ratio: d => d.ratio.toFixed(5)}}),
    Plot.dot(fails, {x: "n", y: "ratio", r: 4, fill: "#ef4444", clip: true, tip: true, channels: {n: "n", "σ(n)": "sigma", ratio: d => d.ratio.toFixed(5)}}),
    Plot.text(best ? [best] : [], {x: "n", y: "ratio", text: d => `largest after 5040: n = ${d3.format(",")(d.n)}, ${d.ratio.toFixed(4)}`, dy: 16, fill: "#a78bfa"}),
    Plot.text([{n: 5040}], {x: "n", frameAnchor: "bottom", text: () => "5040 = 7!", dx: 4, dy: -4, textAnchor: "start", fillOpacity: 0.7}),
  ],
});