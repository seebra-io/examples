// The focus book's 40 most frequent words: bars, how often each occurs; ticks, what the Zipf line fitted
// over the window predicts for that rank. Above the window's start the words are more even than the
// law: the function words share the top. Hover a bar for the share and r·f.
// data: t_top {label, rank, word, n, share_pct, zipf_n, rank_x_freq}
const rows = Array.isArray(data) ? data : [];
if (!rows.length) { const p = document.createElement("div"); p.style.cssText = "font:13px system-ui;padding:12px"; p.textContent = `No book with Gutenberg id ${parameters?.focus} among book1–book5: set focus to one of them (or click a point on the first slide).`; return p; }
return plot({
  height: Math.max(460, rows.length * 15 + 60), marginLeft: 90,
  x: {label: "occurrences in the book →", grid: true},
  y: {domain: rows.map(d => d.word), label: null},
  marks: [
    Plot.barX(rows, {x: "n", y: "word", fill: "#2563eb", fillOpacity: 0.8, tip: true,
      channels: {rank: "rank", "share of the text": d => `${d.share_pct}%`, "Zipf line predicts": "zipf_n", "rank × frequency": "rank_x_freq"}}),
    Plot.tickX(rows.filter(d => d.zipf_n <= 2 * d3.max(rows, r => r.n)), {x: "zipf_n", y: "word", stroke: "#f97316", strokeWidth: 2}),
    Plot.ruleX([0]),
  ],
  caption: `${rows[0].label}: the ${rows.length} most frequent words (blue) and the fitted Zipf line's prediction (orange ticks; off the chart where it overshoots).`,
});