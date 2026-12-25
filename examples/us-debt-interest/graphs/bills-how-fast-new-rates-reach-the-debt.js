// Bills: the share of marketable debt held by the public that matures within a
// year (top), and the average rate on bills against the average on all
// marketable debt (bottom). The wider the gap between the two rates, the
// more the average still has to move as notes and bonds roll over. The dashed
// line is 20% of marketable debt, the upper end of the bills share the
// Treasury Borrowing Advisory Committee has long recommended.
// data: mix_long {month, panel, measure, value, bills_b, marketable_b}
const rows = (Array.isArray(data) ? data : []).filter(d => d.value != null).map(d => ({...d, date: new Date(d.month + "-01")}));
const panels = ["Bills, % of marketable debt held by the public", "Average interest rate (%)"];
const tip = d => `${d.month}: ${d.measure} ${d.value.toFixed(2)}%\n` +
  `bills $${(d.bills_b / 1000).toFixed(2)} trillion of $${(d.marketable_b / 1000).toFixed(2)} trillion marketable`;
const lastOf = m => { const r = rows.filter(d => d.measure === m); return r.length ? [r[r.length - 1]] : []; };
return plot({
  marginRight: 70,
  x: {label: null},
  y: {label: null, grid: true},
  fy: {label: null, domain: panels},
  color: {legend: true, domain: ["bills share", "on bills", "on all marketable debt"], range: ["#4e79a7", "#e15759", "currentColor"]},
  marks: [
    Plot.areaY(rows.filter(d => d.measure === "bills share"), {x: "date", y: "value", fy: "panel", fill: "#4e79a7", fillOpacity: 0.3}),
    Plot.ruleY([{panel: panels[0], y: 20}], {y: "y", fy: "panel", strokeDasharray: "4,3", strokeOpacity: 0.6}),
    Plot.lineY(rows, {x: "date", y: "value", fy: "panel", stroke: "measure", z: "measure", strokeWidth: 2}),
    Plot.ruleY([0]),
    Plot.dot(rows, Plot.pointer({x: "date", y: "value", fy: "panel", fill: "measure", r: 4, tip: true, title: tip})),
    ...["bills share", "on bills", "on all marketable debt"].map(m =>
      Plot.text(lastOf(m), {x: "date", y: "value", fy: "panel", text: d => `${d.value.toFixed(1)}%`, textAnchor: "start", dx: 6, fontWeight: 600})),
  ],
});