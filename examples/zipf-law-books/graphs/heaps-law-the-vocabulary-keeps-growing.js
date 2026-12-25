// Heaps' law: how many distinct words V a book has used after its first N words, log-log. A straight
// line is V = K·N^β (dashed: the fit for N ≥ 1,000). The grey rule marks the shortest book's length:
// read across it to compare vocabularies at the same length. Hover for V, N and the type-token ratio.
// data[0]: t_heaps {label, id, tokens, vocab, ttr, fit_vocab, beta, k}; data[1]: t_summary {n_common, ...}
const [rows, summary] = data;
const focus = String(parameters?.focus ?? "");
const nCommon = summary?.[0]?.n_common;
const labels = [...new Set((rows || []).map(d => d.label))];
return plot({
  height: Math.max(420, (fit?.height ?? 520) - 30),
  x: {type: "log", label: "N: words read so far (log) →", grid: true, tickFormat: "~s"},
  y: {type: "log", label: "↑ V: distinct words so far (log)", grid: true, tickFormat: "~s"},
  color: {domain: labels, scheme: "tableau10", legend: true},
  marks: [
    nCommon ? Plot.ruleX([nCommon], {stroke: "currentColor", strokeOpacity: 0.4, strokeDasharray: "4,3"}) : null,
    Plot.line(rows || [], {x: "tokens", y: "vocab", z: "label", stroke: "label", strokeWidth: d => d.id === focus ? 3 : 1.4}),
    Plot.line((rows || []).filter(d => d.tokens >= 1000), {x: "tokens", y: "fit_vocab", z: "label", stroke: "label", strokeDasharray: "5,4", strokeWidth: 1}),
    Plot.dot(rows || [], Plot.pointer({x: "tokens", y: "vocab", fill: "label", r: 4, tip: true,
      channels: {book: "label", "words read N": "tokens", "distinct words V": "vocab", "V / N": "ttr", "Heaps β": "beta", "K": "k"}})),
    Plot.text(nCommon ? (summary || []) : [], {x: () => nCommon, y: "vocab_at_common", text: d => `${d.vocab_at_common.toLocaleString("en")}`, fill: "currentColor", dx: 4, textAnchor: "start", fontSize: 10}),
  ].filter(Boolean),
  caption: `Grey rule: N = ${nCommon?.toLocaleString("en") ?? "?"} words, the shortest book. The labels give each book's vocabulary at that point.`,
});