// Building out of cash flow, or beyond it: capital expenditure against
// operating cash flow, last twelve months (filings). Red where capex exceeds
// the cash the business makes: the gap is borrowed or raised.
const rows = (Array.isArray(data) ? data : []).filter(d => d.capex_ttm_bn != null && d.ocf_ttm_bn != null);
const order = d3.sort(rows, d => -d.capex_to_ocf).map(d => d.company);
return Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(320, Math.min((fit?.height ?? 480) - 10, 60 + 34 * rows.length)),
  marginLeft: 150, marginRight: 170, style: {background: "transparent", color: "currentColor", fontSize: "11px"},
  x: {label: "USD billions, last twelve months →", grid: true}, y: {domain: order, label: null},
  marks: [
    Plot.link(rows, {x1: "ocf_ttm_bn", x2: "capex_ttm_bn", y1: "company", y2: "company", stroke: d => d.capex_to_ocf > 1 ? "#e45756" : "#71717a", strokeWidth: 3}),
    Plot.dot(rows, {x: "ocf_ttm_bn", y: "company", fill: "#4c9be8", r: 6, tip: true, title: d => `${d.company}\nOperating cash flow $${d.ocf_ttm_bn}B\nCapex $${d.capex_ttm_bn}B (${Math.round(d.capex_to_ocf * 100)}% of it)\nPeriod to ${d.period}`}),
    Plot.dot(rows, {x: "capex_ttm_bn", y: "company", fill: d => d.capex_to_ocf > 1 ? "#e45756" : "#f58518", r: 6, symbol: "diamond"}),
    Plot.text(rows, {x: d => Math.max(d.ocf_ttm_bn, d.capex_ttm_bn), y: "company", text: d => `capex ${Math.round(d.capex_to_ocf * 100)}% of cash flow`, dx: 10, textAnchor: "start", fill: d => d.capex_to_ocf > 1 ? "#e45756" : "currentColor"}),
    Plot.text([{x: 0}], {x: "x", frameAnchor: "top-left", text: () => "● operating cash flow   ◆ capex", dy: -4, fill: "currentColor"}),
  ],
});