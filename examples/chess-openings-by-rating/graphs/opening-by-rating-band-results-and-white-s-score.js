// The opening picked above ({{opening}}): how its games end in each rating band (stacked: White won, drawn, Black won),
// White's score in it (dots, ±2 standard errors) against White's score over all openings in the band (grey ticks),
// and, when the masters explorer names a reply to 1.e4 or 1.d4 after it, the masters' result as the last bar.
// data[0]: t_opening {opening, band, band_label, games, share_pct, white_pct, draw_pct, black_pct, white_score, se, all_score, score_vs_all, flags}
// data[1]: t_masters {move1, move2, opening, white, draws, black, avg_rating}
const [rowsIn, masters] = data;
const rows = Array.isArray(rowsIn) ? rowsIn : [];
const name = parameters?.opening ?? (rows[0]?.opening ?? "");
const m = (Array.isArray(masters) ? masters : []).filter(d => d.opening === name);
const mn = d3.sum(m, d => d.white + d.draws + d.black);
const mrow = mn ? {band_label: "Masters (OTB)", games: mn, white_pct: +(100 * d3.sum(m, d => d.white) / mn).toFixed(1),
  draw_pct: +(100 * d3.sum(m, d => d.draws) / mn).toFixed(1), black_pct: +(100 * d3.sum(m, d => d.black) / mn).toFixed(1),
  white_score: +(100 * d3.sum(m, d => d.white + d.draws / 2) / mn).toFixed(1), se: +(50 / Math.sqrt(mn)).toFixed(1),
  line: m.map(d => `1.${d.move1} ${d.move2}`).join(", "), avg: Math.round(d3.mean(m, d => d.avg_rating))} : null;
const all = mrow ? [...rows, mrow] : rows;
const domain = all.map(d => d.band_label);
const parts = [["White won", "white_pct", "#e5e7eb"], ["drawn", "draw_pct", "#38bdf8"], ["Black won", "black_pct", "#52525b"]];
const stack = all.flatMap(d => parts.map(([k, f]) => ({band_label: d.band_label, result: k, v: d[f], d})));
const slug = name.replace(/'/g, "").replace(/\s+/g, "_");
const tip = d => d.band_label === "Masters (OTB)"
  ? `${name}, masters (${d.line}), games since ${parameters?.since ?? "2015"}: ${d.games.toLocaleString("en")} games, mean rating ${d.avg}\nWhite won ${d.white_pct}% · drawn ${d.draw_pct}% · Black won ${d.black_pct}%\nWhite's score ${d.white_score}%`
  : `${name}, Lichess blitz ${d.band_label}: ${d.games.toLocaleString("en")} games (${d.share_pct}% of the band's games)\nWhite won ${d.white_pct}% · drawn ${d.draw_pct}% · Black won ${d.black_pct}%\nWhite's score ${d.white_score}% ± ${2 * d.se} (all openings in the band: ${d.all_score}%, so ${d.score_vs_all > 0 ? "+" : ""}${d.score_vs_all})\nClick: the opening on lichess.org`;
return plot({
  marginLeft: 56, marginBottom: 44,
  x: {domain, label: `rating band → (${name})`, tickRotate: -25},
  y: {domain: [0, 100], label: "↑ share of games (%) · White's score (dots)", grid: true},
  color: {domain: parts.map(p => p[0]), range: parts.map(p => p[2])},
  marks: [
    Plot.barY(stack, Plot.stackY({x: "band_label", y: "v", fill: "result", order: parts.map(p => p[0]), title: d => `${d.result}: ${d.v}%\n` + tip(d.d),
      href: () => `https://lichess.org/opening/${slug}`, target: "_blank", tip: true, fillOpacity: 0.85})),
    Plot.ruleY([50], {stroke: "currentColor", strokeOpacity: 0.3, strokeDasharray: "3,3"}),
    Plot.tickY(rows, {x: "band_label", y: "all_score", stroke: "#a1a1aa", strokeWidth: 3}),
    Plot.ruleX(all, {x: "band_label", y1: d => d.white_score - 2 * d.se, y2: d => d.white_score + 2 * d.se, stroke: "#f97316", strokeWidth: 2}),
    Plot.dot(all, {x: "band_label", y: "white_score", fill: "#f97316", r: 4.5, title: tip, tip: true}),
    Plot.text(all, {x: "band_label", y: 100, text: d => d.games >= 1000 ? `${(d.games / 1000).toFixed(1)}k` : `${d.games}`, dy: -6, fontSize: 10}),
  ],
});