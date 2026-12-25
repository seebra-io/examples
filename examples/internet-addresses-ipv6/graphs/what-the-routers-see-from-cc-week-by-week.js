// What the world's routers see from the chosen country each week (RIPE RIS):
// IPv4 and IPv6 prefixes announced and AS numbers routed, against the AS numbers
// registered to it, on a log scale so all four fit. Hover for the week's counts,
// IPv6's share of prefixes and the share of registered ASNs that are routed.
const cc = String(parameters?.cc ?? "");
const SERIES = [["v4_prefixes", "IPv4 prefixes routed"], ["v6_prefixes", "IPv6 prefixes routed"], ["asns_routed", "ASNs routed"], ["asns_registered", "ASNs registered"]];
const rows = (data ?? []).flatMap(d => SERIES.map(([k, label]) => ({date: new Date(d.date), series: label, n: d[k], rec: d}))).filter(d => d.n > 0);
return plot({
  height: Math.max(340, (fit?.height ?? 440) - 30),
  x: {label: null},
  y: {type: "log", label: `↑ count in ${cc} (log)`, grid: true, tickFormat: "~s"},
  color: {legend: true, domain: SERIES.map(s => s[1]), range: ["#8a8f98", "#38bdf8", "#c9a227", "#e45756"]},
  marks: [
    Plot.lineY(rows.filter(d => d.series !== "ASNs registered"), {x: "date", y: "n", stroke: "series", z: "series", strokeWidth: 1.8}),
    Plot.lineY(rows.filter(d => d.series === "ASNs registered"), {x: "date", y: "n", stroke: "series", strokeWidth: 1.8, strokeDasharray: "4,3"}),
    Plot.dot(rows, Plot.pointerX({x: "date", y: "n", fill: "series", r: 3.5, tip: true,
      title: d => `${cc}, week of ${d.rec.date}\n${d.series}: ${d.n.toLocaleString("en")}\nIPv6 is ${d.rec.v6_share_pc}% of routed prefixes\n${d.rec.asns_routed_pc}% of registered ASNs routed`})),
  ],
});