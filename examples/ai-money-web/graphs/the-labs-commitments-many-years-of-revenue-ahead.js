// The labs' own numbers side by side, log scale: what they earn (run-rate),
// what they have committed to spend, what they are valued at, and OpenAI's
// projected burn. Commitments are many years of today's revenue.
const rows = (Array.isArray(data) ? data : []).filter(d => /^(OpenAI|Anthropic)$/.test(d.company));
const kind = (m) => /Valuation/.test(m) ? "valuation" : /commitments/i.test(m) ? "commitments" : /burn/i.test(m) ? "burn" : /forecast/i.test(m) ? "forecast" : "revenue";
const color = {revenue: "#54a24b", forecast: "#88d27a", commitments: "#e45756", burn: "#ff9da6", valuation: "#4c9be8"};
const order = ["revenue", "forecast", "burn", "commitments", "valuation"];
const r = d3.sort(rows.map(d => ({...d, kind: kind(d.metric), label: `${d.company} · ${d.metric}`})), d => d.company === "OpenAI" ? 0 : 1, d => order.indexOf(d.kind));
return Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(360, Math.min((fit?.height ?? 520) - 10, 80 + 30 * r.length)),
  marginLeft: 300, marginRight: 80, style: {background: "transparent", color: "currentColor", fontSize: "11px"},
  x: {type: "log", label: "USD billions (log scale) →", grid: true}, y: {domain: r.map(d => d.label), label: null},
  color: {domain: Object.keys(color), range: Object.values(color), legend: true},
  marks: [
    Plot.barX(r, {y: "label", x: "value_bn", x1: 1, fill: "kind", fillOpacity: 0.85, tip: true,
      title: d => `${d.company}: ${d.metric}\n$${d3.format(",")(d.value_bn)}B (${d.date})${d.note ? "\n" + d.note : ""}`}),
    Plot.text(r, {y: "label", x: "value_bn", text: d => `$${d3.format(",")(d.value_bn)}B`, dx: 4, textAnchor: "start", fill: "currentColor"}),
  ],
});