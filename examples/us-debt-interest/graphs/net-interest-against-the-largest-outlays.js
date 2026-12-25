// Net interest against the largest federal outlays, fiscal year by fiscal year
// (Monthly Treasury Statement, September), in US$ billions. Net interest (red)
// is the line that climbs past the others. Hover a point for the year's amount,
// share of all outlays, rank and growth since FY2015.
// data: outlays {fy, function, amount_b, total_b, share_pct, vs_2015, rank}
const rows = Array.isArray(data) ? data : [];
const lastFy = d3.max(rows, d => d.fy);
const ends = rows.filter(d => d.fy === lastFy);
const isInt = d => d.function === "Net Interest";
const tip = d => `${d.function}, FY${d.fy}\n$${d.amount_b.toFixed(0)} billion, ${d.share_pct}% of all outlays ($${(d.total_b / 1000).toFixed(2)} trillion)\n` +
  `rank ${d.rank} of the ${d3.sum(rows, r => r.fy === d.fy ? 1 : 0)} shown\n${d.vs_2015}× FY2015`;
return plot({
  marginRight: 190,
  x: {label: "fiscal year (October to September)", tickFormat: d => `FY${d}`, ticks: 6},
  y: {label: "↑ net outlays (US$ billions)", grid: true},
  color: {legend: false},
  marks: [
    Plot.ruleY([0]),
    Plot.lineY(rows.filter(d => !isInt(d)), {x: "fy", y: "amount_b", z: "function", stroke: "#9aa3ad", strokeWidth: 1.5}),
    Plot.lineY(rows.filter(isInt), {x: "fy", y: "amount_b", stroke: "#e15759", strokeWidth: 3.5}),
    Plot.dot(rows, Plot.pointer({x: "fy", y: "amount_b", r: 4, fill: d => isInt(d) ? "#e15759" : "#6b7480", tip: true, title: tip})),
    Plot.text(ends, {x: "fy", y: "amount_b", text: d => `${d.rank}. ${d.function} $${d.amount_b.toFixed(0)}B`, textAnchor: "start", dx: 6,
      fill: d => isInt(d) ? "#e15759" : "currentColor", fontWeight: d => isInt(d) ? 700 : 400}),
  ],
});