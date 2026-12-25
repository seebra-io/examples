const STATUS = ["bugfix", "security fixes only", "end of life", "pre-release"];
const STATUS_COLOR = ["#3fb68b", "#c9a227", "#e45756", "#8a8f98"];
// Python's release calendar from 2.7 (endoflife.date): bugfix support (solid),
// security fixes only (light) up to end of life, with today's line and the
// package's share of downloads per version at the right of each bar. Hover for
// the dates and the latest patch release; click to open its release page.
const pkg = String(parameters?.pkg ?? "");
const rows = (data ?? []).map(d => ({...d, released: new Date(d.released), bugfix_end: d.bugfix_end ? new Date(d.bugfix_end) : null, eol: new Date(d.eol)}));
const today = new Date(d3.max(data ?? [], d => d.asof) ?? Date.now());
const order = d3.sort(rows, d => -d.vkey).map(d => d.version);
return plot({
  height: Math.max(380, Math.min((fit?.height ?? 520) - 30, 60 + 22 * order.length)),
  marginLeft: 70, marginRight: 70,
  x: {label: null},
  y: {label: null, domain: order, tickFormat: v => `Python ${v}`},
  color: {legend: true, domain: STATUS.slice(0, 3), range: STATUS_COLOR.slice(0, 3)},
  marks: [
    Plot.barX(rows, {x1: "released", x2: d => d.bugfix_end ?? d.released, y: "version", fill: "#3fb68b", fillOpacity: 0.8}),
    Plot.barX(rows, {x1: d => d.bugfix_end ?? d.released, x2: "eol", y: "version", fill: "#c9a227", fillOpacity: 0.45,
      href: "link", target: "_blank", tip: true,
      title: d => `Python ${d.version} (${d.pep})\nreleased ${d3.utcFormat("%-d %b %Y")(d.released)}` + (d.bugfix_end ? `\nbugfixes until ${d3.utcFormat("%-d %b %Y")(d.bugfix_end)}` : "") +
        `\nend of life ${d3.utcFormat("%-d %b %Y")(d.eol)}\nlatest ${d.latest} (${d.latest_date})` + (d.share_now_pc != null ? `\n${d.share_now_pc}% of ${pkg}'s downloads in the last 30 days` : "") + "\nclick: release page"}),
    Plot.ruleX([today], {stroke: "currentColor", strokeDasharray: "4,3"}),
    Plot.text(rows.filter(d => d.share_now_pc != null), {x: "eol", y: "version", text: d => `${d.share_now_pc}%`, dx: 6, textAnchor: "start", fill: d => d.eol <= today ? "#e45756" : "currentColor", fontSize: 11}),
  ],
});