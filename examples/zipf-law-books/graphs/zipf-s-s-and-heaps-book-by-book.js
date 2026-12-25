// The two exponents side by side, per book: Zipf's s (steepness of the rank-frequency line), its inverse
// 1/s, and Heaps' β (how fast the vocabulary grows). For an endless text with a perfect Zipf law,
// β = 1/s; hover a mark for the values and the fit's r².
// data: t_summary {label, language, zipf_s, inverse_s, zipf_r2, heaps_beta, heaps_k, tokens, types}
const rows = Array.isArray(data) ? data : [];
const long = rows.flatMap(d => [
  {label: d.label, what: "Zipf s", v: d.zipf_s, d},
  {label: d.label, what: "1 / s", v: d.inverse_s, d},
  {label: d.label, what: "Heaps β", v: d.heaps_beta, d}]);
return plot({
  height: Math.max(320, Math.min((fit?.height ?? 420) - 30, 120 + 48 * rows.length)), marginLeft: 200,
  x: {label: "exponent →", grid: true, domain: [0.4, 1.5]},
  y: {domain: rows.map(d => d.label), label: null},
  color: {domain: ["Zipf s", "1 / s", "Heaps β"], range: ["#2563eb", "#93c5fd", "#f97316"], legend: true},
  symbol: {domain: ["Zipf s", "1 / s", "Heaps β"], range: ["circle", "diamond", "square"]},
  marks: [
    Plot.ruleX([1], {stroke: "currentColor", strokeOpacity: 0.4, strokeDasharray: "4,3"}),
    Plot.ruleY(rows, {y: "label", x1: d => Math.min(d.inverse_s, d.heaps_beta), x2: d => Math.max(d.inverse_s, d.heaps_beta), stroke: "#f97316", strokeOpacity: 0.4}),
    Plot.dot(long, {x: "v", y: "label", fill: "what", symbol: "what", r: 6, tip: true,
      channels: {book: "label", exponent: "what", value: "v", "Zipf fit r²": d => d.d.zipf_r2, "Heaps K": d => d.d.heaps_k,
                 words: d => d.d.tokens, "distinct words": d => d.d.types}}),
  ],
});