// The frequency spectrum: of each book's distinct words, the share used exactly m times (m = 1: hapax
// legomena, 2: dis legomena, ...). Dashed: Lotka's 1/(m(m+1)), what a Zipf law with s = 1 predicts
// (half of all words are hapaxes). Hover a point for the count.
// data: t_spectrum {label, id, m, words, types, share, lotka}
const rows = Array.isArray(data) ? data : [];
const lotka = rows.filter((d, i, a) => a.findIndex(x => x.m === d.m) === i);
return plot({
  height: Math.max(380, (fit?.height ?? 480) - 30),
  x: {label: "m: times a word occurs in the book →", ticks: 10, tickFormat: "d", grid: true},
  y: {type: "log", label: "↑ share of the book's distinct words (log)", grid: true, tickFormat: "~%"},
  color: {scheme: "tableau10", legend: true},
  marks: [
    Plot.line(lotka, {x: "m", y: "lotka", stroke: "currentColor", strokeDasharray: "5,4"}),
    Plot.line(rows, {x: "m", y: "share", z: "label", stroke: "label"}),
    Plot.dot(rows, {x: "m", y: "share", fill: "label", r: 3.5, tip: true,
      channels: {book: "label", m: "m", "words used m times": "words", "of distinct words": "types", share: d => `${(100 * d.share).toFixed(1)}%`,
                 "Lotka 1/(m(m+1))": d => `${(100 * d.lotka).toFixed(1)}%`}}),
    Plot.text(lotka.filter(d => d.m === 1), {x: "m", y: "lotka", text: () => "Lotka: 1/(m(m+1))", dx: 8, textAnchor: "start", fontSize: 10}),
  ],
});