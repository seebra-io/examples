// Gambits by rating band: the gambiteer's score (White's for King's, Danish and Blackmar-Diemer; Black's for Englund,
// Elephant, Latvian and Benko) against what that side usually scores in the band's other games (grey). Bars below:
// how many of the band's games were these gambits.
// data: t_gambits {side, gambit, band, band_label, games, share_pct, gambiteer_score, side_baseline, edge, se}
const rows = Array.isArray(data) ? data : [];
const bands = [...new Map(rows.map(d => [d.band, d.band_label])).entries()].sort((a, b) => a[0] - b[0]).map(d => d[1]);
const sides = ["White gambits: King's, Danish, Blackmar-Diemer", "Black gambits: Englund, Elephant, Latvian, Benko"];
const tip = d => `${d.side}, ${d.band_label}: ${d.games.toLocaleString("en")} games (${d.share_pct}% of the band)\nthe gambiteer scored ${d.gambiteer_score}% ± ${2 * d.se}\nthat side's usual score in the band: ${d.side_baseline}% (edge ${d.edge > 0 ? "+" : ""}${d.edge})`
  + (d.games < 200 ? "\nfew games: read the interval, not the dot" : "");
return plot({
  marginLeft: 56, marginBottom: 44,
  x: {domain: bands, label: "rating band →", tickRotate: -25},
  y: {domain: [30, 75], label: "↑ the gambiteer's score (%)", grid: true},
  color: {domain: sides, range: ["#f97316", "#a78bfa"]},
  marks: [
    Plot.ruleY([50], {stroke: "currentColor", strokeOpacity: 0.3, strokeDasharray: "3,3"}),
    Plot.tickY(rows, {x: "band_label", y: "side_baseline", stroke: "side", strokeOpacity: 0.45, strokeWidth: 3}),
    ...["white", "black"].flatMap(g => {
      const rs = rows.filter(d => d.gambit === g), off = g === "white" ? -7 : 7;
      return [
        Plot.ruleX(rs, {x: "band_label", y1: d => Math.max(30, d.gambiteer_score - 2 * d.se), y2: d => Math.min(75, d.gambiteer_score + 2 * d.se), stroke: "side", strokeWidth: 1.5, dx: off}),
        Plot.dot(rs, {x: "band_label", y: "gambiteer_score", fill: "side", r: d => (d.games < 200 ? 3 : 5), dx: off, title: tip, tip: true}),
      ];
    }),
    Plot.text(rows.filter(d => d.gambit === "white"), {x: "band_label", y: 32, text: d => `${d.share_pct.toFixed(1)}%`, fontSize: 9, fill: "#f97316"}),
    Plot.text(rows.filter(d => d.gambit === "black"), {x: "band_label", y: 34.5, text: d => `${d.share_pct.toFixed(1)}%`, fontSize: 9, fill: "#a78bfa"}),
  ],
});