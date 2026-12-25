// Nationalities the lists name: the most common per list (OFAC SDN, UK,
// UN; the EU's file leaves citizenship mostly blank). Many targets have
// none stated, companies and ships above all, so these are the targets
// with a stated nationality only. Hover for the count.
const rows = (data.countries ?? []).filter(r => ["US OFAC SDN", "UK", "UN"].includes(r.list));
const top = d3.sort(d3.rollup(rows, v => d3.sum(v, d => d.targets), d => d.country), ([, n]) => -n).slice(0, 18).map(([c]) => c);
const shown = rows.filter(r => top.includes(r.country));
return Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(380, Math.min((fit?.height ?? 560) - 10, 80 + 26 * top.length)),
  marginLeft: 120, style: {background: "transparent", color: "currentColor", fontSize: "12px"},
  x: {type: "log", label: "Targets with this nationality (log) →", grid: true}, y: {domain: top, label: null},
  color: {legend: true, domain: ["US OFAC SDN", "UK", "UN"], range: ["#e45756", "#4c9be8", "#3fb68b"]},
  marks: [
    Plot.ruleY(top, {stroke: "currentColor", strokeOpacity: 0.12}),
    Plot.dot(shown, {x: "targets", y: "country", fill: "list", r: 6, tip: true, title: d => `${d.country} · ${d.list}: ${d.targets.toLocaleString("en")}`}),
  ],
});