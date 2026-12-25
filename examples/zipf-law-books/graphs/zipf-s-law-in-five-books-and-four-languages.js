// Zipf's law: each book's word frequencies against their rank, on log-log axes. A straight line of slope −s
// is Zipf's law f(r) ∝ r^−s; dashed, the least-squares line fitted over the window of ranks (parameters
// zipf_lo, zipf_hi). The focus book (parameter focus) is bold. Ranks past 10 are thinned to 40 points a decade.
// Hover a point for the word and its count; click it to make that book the focus.
// data: t_rankfreq {slot, id, label, rank, n, word, words_in_bin, freq, share_pct, fit_freq, s, tokens, link}
const rows = Array.isArray(data) ? data : [];
const focus = String(parameters?.focus ?? "");
const labels = [...new Set(rows.map(d => d.label))];
const el = plot({
  height: Math.max(420, (fit?.height ?? 540) - 30), marginRight: 20,
  x: {type: "log", label: "rank r of the word in its book (log) →", grid: true},
  y: {type: "log", label: "↑ frequency f: share of the book's words (log)", grid: true, tickFormat: "~%"},
  color: {domain: labels, scheme: "tableau10", legend: true},
  marks: [
    Plot.line(rows, {x: "rank", y: "freq", z: "label", stroke: "label", strokeWidth: d => d.id === focus ? 3 : 1.2, strokeOpacity: d => d.id === focus ? 1 : 0.6}),
    Plot.line(rows.filter(d => d.fit_freq != null), {x: "rank", y: "fit_freq", z: "label", stroke: "label", strokeDasharray: "5,4", strokeWidth: 1}),
    Plot.dot(rows, {x: "rank", y: "freq", fill: "label", r: d => d.id === focus ? 2.6 : 1.6, tip: true,
      channels: {book: "label", word: "word", rank: "rank", count: "n", "share of the text": d => `${d.share_pct}%`,
                 "words in this point": "words_in_bin", "Zipf s (fit)": "s", "book's words": "tokens"}}),
    Plot.text(rows.filter(d => d.id === focus && [1, 2, 3, 10, 100, 1000].includes(d.rank)), {x: "rank", y: "freq", text: "word", dx: 6, dy: -6, textAnchor: "start", fontSize: 11}),
  ],
  caption: "Solid: the books. Dashed: the fitted Zipf line over the fitting window. The flat tail at the right is the hapaxes, words used once, all at the same frequency.",
});
el.addEventListener("click", (e) => { const d = e.target?.__data__; const r = e.target?.tagName === "circle" && typeof d === "number" ? rows[d] : null; if (r) setParameter("focus", r.id); });
el.style.cursor = "pointer";
return el;