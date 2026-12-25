// Who buys from whom: payers down the side, payees across, each cell the
// sum of headline amounts (USD billions) from that payer to that payee.
// Hover a cell for its deals; firm totals in brackets.
const rows = Array.isArray(data) ? data : [];
const short = (s) => s.replace(/ \(.*\)$/, "");
const cell = d3.rollups(rows.filter(d => d.amount_bn != null), v => ({total: d3.sum(v, d => d.amount_bn), firm: d3.sum(v.filter(d => d.firm), d => d.amount_bn),
  deals: v.map(d => `${d.type} $${d.amount_bn}B (${d.certainty})`).join("\n")}), d => short(d.payer), d => short(d.payee))
  .flatMap(([payer, xs]) => xs.map(([payee, v]) => ({payer, payee, ...v})));
const out = d3.rollup(cell, v => d3.sum(v, d => d.total), d => d.payer), inn = d3.rollup(cell, v => d3.sum(v, d => d.total), d => d.payee);
const ys = [...out.keys()].sort((a, b) => out.get(b) - out.get(a)), xs = [...inn.keys()].sort((a, b) => inn.get(b) - inn.get(a));
return Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(420, Math.min((fit?.height ?? 600) - 10, 60 + 26 * ys.length)),
  marginLeft: 200, marginBottom: 110, padding: 0.04, style: {background: "transparent", color: "currentColor", fontSize: "11px"},
  x: {domain: xs, label: "Payee (receives) →", tickRotate: -40}, y: {domain: ys, label: "Payer (pays) ↓", labelAnchor: "top", labelOffset: 190},
  color: {type: "sqrt", scheme: "YlOrRd", label: "USD billions, headline", legend: true},
  marks: [
    Plot.cell(cell, {x: "payee", y: "payer", fill: "total", inset: 0.5, tip: true,
      title: d => `${d.payer} → ${d.payee}\n$${d.total.toFixed(1)}B headline ($${d.firm.toFixed(1)}B firm)\n${d.deals}`}),
    Plot.text(cell, {x: "payee", y: "payer", text: d => d.total >= 1 ? d3.format(".0f")(d.total) : "", fill: d => d.total > 120 ? "white" : "black", fontSize: 10}),
  ],
});