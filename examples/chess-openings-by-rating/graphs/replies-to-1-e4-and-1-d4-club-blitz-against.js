// Black's replies to 1.e4 and 1.d4: White's score with each, in Lichess blitz (three rating groups) and among masters
// (classical, over the board, games since {{since}}). Lines are sorted by how much better White does among masters than
// among the strongest blitz players; bigger dots, more games.
// data: t_replies {line, opening, who, games, white_score, draw_pct}
const rows = Array.isArray(data) ? data : [];
const who = ["Lichess blitz, under 1600", "Lichess blitz, 1600–1999", "Lichess blitz, 2000+", "Masters, over the board"];
const by = d3.group(rows, d => d.line);
const gap = l => { const g = by.get(l) || []; const m = g.find(d => d.who === who[3]); const b = g.find(d => d.who === who[2]); return m && b ? m.white_score - b.white_score : -99; };
const lines = [...by.keys()].sort((a, b) => gap(b) - gap(a));
const name = new Map(rows.filter(d => d.opening).map(d => [d.line, d.opening]));
return plot({
  marginLeft: 200, marginRight: 20,
  x: {domain: [40, 65], label: "White's score (%) →", grid: true},
  y: {domain: lines, label: null, tickFormat: l => `${l}  ${name.get(l) ?? ""}`},
  color: {domain: who, range: ["#93c5fd", "#3b82f6", "#1e3a8a", "#f97316"]},
  r: {range: [2, 9]},
  marks: [
    Plot.ruleX([50], {stroke: "currentColor", strokeOpacity: 0.3, strokeDasharray: "3,3"}),
    Plot.ruleY(lines, {stroke: "currentColor", strokeOpacity: 0.1}),
    Plot.dot(rows, {x: "white_score", y: "line", fill: "who", r: "games", fillOpacity: 0.9, tip: true,
      title: d => `${d.line} (${name.get(d.line) ?? "unnamed"}), ${d.who}\n${d.games.toLocaleString("en")} games: White scored ${d.white_score}%, ${d.draw_pct}% drawn`
        + (d.who === who[3] ? "" : "\n(blitz, 1 Nov 2026; first two moves only, whatever followed)")}),
  ],
});