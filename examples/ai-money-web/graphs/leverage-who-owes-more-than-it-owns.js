// Leverage, live from SEC: liabilities ÷ equity at the chosen quarter-end
// (parameter quarter, SEC's frames), against debt ÷ equity from the latest
// filings (curated). Log scale: CoreWeave's equity is a sliver under its
// debt; the cash-rich giants sit far left. Hover for the figures and dates.
const [bs, L, E, A] = Array.isArray(data) ? data : [];
const pick = (frame, cik) => (frame?.data ?? []).find(r => r.cik === cik);
const q = String(parameters?.quarter ?? "");
const rows = (bs ?? []).flatMap(b => {
  const l = pick(L, b.cik), e = pick(E, b.cik), a = pick(A, b.cik);
  const out = [];
  if (b.debt_bn != null && b.equity_bn) out.push({company: b.company, measure: "Debt ÷ equity (filings)", v: b.debt_bn / b.equity_bn,
    detail: `Debt $${b.debt_bn}B, equity $${b.equity_bn}B at ${b.period}${b.leases_bn ? `; plus $${b.leases_bn}B finance leases` : ""}`});
  if (l && e && e.val > 0) out.push({company: b.company, measure: `Liabilities ÷ equity (SEC, ${q})`, v: l.val / e.val,
    detail: `Liabilities $${(l.val / 1e9).toFixed(1)}B, equity $${(e.val / 1e9).toFixed(1)}B at ${l.end} (SEC frames ${q}${a ? `; assets $${(a.val / 1e9).toFixed(1)}B` : ""})`});
  return out;
});
const order = d3.sort(d3.group(rows, d => d.company), ([, v]) => -d3.max(v, d => d.v)).map(([k]) => k);
return Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(360, Math.min((fit?.height ?? 520) - 10, 60 + 30 * order.length)),
  marginLeft: 150, style: {background: "transparent", color: "currentColor", fontSize: "11px"},
  x: {type: "log", label: "Ratio (log scale) →", grid: true, domain: [0.04, 40], ticks: [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20], tickFormat: d => `${d}×`}, y: {domain: order, label: null},
  color: {legend: true, range: ["#c9a227", "#4c9be8"]},
  marks: [
    Plot.ruleX([1], {stroke: "#e45756", strokeDasharray: "4,3"}),
    Plot.text([{x: 1}], {x: "x", frameAnchor: "top", text: () => "owes as much as it owns (1×)", dx: 4, textAnchor: "start", fill: "#e45756"}),
    Plot.ruleY(order, {stroke: "currentColor", strokeOpacity: 0.12}),
    Plot.dot(rows, {x: "v", y: "company", fill: "measure", r: 6, tip: true, title: d => `${d.company}\n${d.measure}: ${d.v.toFixed(2)}×\n${d.detail}`}),
  ],
});