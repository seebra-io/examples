// Interest accrued over the trailing 12 months, in US$ billions: on debt held
// by the public (filled) and on the trust funds' Government Account Series
// (line; the Treasury pays that to itself). Hover a month for both, the
// effective rate (12 months of interest on public issues over that month's
// debt held by the public) and the month on its own.
// data: interest {month, public_b, intragov_b, public_12m_b, intragov_12m_b, effective_pct, public_t}
const rows = (Array.isArray(data) ? data : []).filter(d => d.public_12m_b != null)
  .map(d => ({...d, date: new Date(d.month + "-01")}));
const first = rows[0], last = rows[rows.length - 1];
const tip = d => `12 months to ${d.month}\n` +
  `on debt held by the public: $${d.public_12m_b.toFixed(0)} billion\n` +
  `on the trust funds (intragovernmental): $${d.intragov_12m_b.toFixed(0)} billion\n` +
  `effective rate on debt held by the public: ${d.effective_pct}%\n` +
  `${d.month} alone: $${d.public_b.toFixed(1)} billion (public), $${d.intragov_b.toFixed(1)} billion (trust funds)`;
return plot({
  marginRight: 20,
  x: {label: null},
  y: {label: "↑ interest over the trailing 12 months (US$ billions)", grid: true},
  color: {legend: true, domain: ["on debt held by the public", "on the trust funds"], range: ["#e15759", "#8c8c8c"]},
  marks: [
    Plot.areaY(rows, {x: "date", y: "public_12m_b", fill: "#e15759", fillOpacity: 0.35}),
    Plot.lineY(rows, {x: "date", y: "public_12m_b", stroke: "#e15759", strokeWidth: 2}),
    Plot.lineY(rows, {x: "date", y: "intragov_12m_b", stroke: "#8c8c8c", strokeWidth: 1.5, strokeDasharray: "4,3"}),
    Plot.ruleY([0]),
    Plot.ruleX(rows, Plot.pointerX({x: "date", stroke: "currentColor", strokeOpacity: 0.35})),
    Plot.dot(rows, Plot.pointerX({x: "date", y: "public_12m_b", r: 3.5, fill: "#e15759", tip: true, title: tip})),
    Plot.text(last ? [last] : [], {x: "date", y: "public_12m_b", text: d => `$${d.public_12m_b.toFixed(0)}B a year\n(${d.effective_pct}% effective)`, textAnchor: "end", dx: -6, dy: -18, fontWeight: 600}),
    Plot.text(first ? [first] : [], {x: "date", y: "public_12m_b", text: d => `$${d.public_12m_b.toFixed(0)}B (${d.effective_pct}%)`, textAnchor: "start", dy: -12}),
  ],
});