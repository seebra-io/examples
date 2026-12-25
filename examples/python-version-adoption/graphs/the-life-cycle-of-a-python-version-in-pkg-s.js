const STATUS = ["bugfix", "security fixes only", "end of life", "pre-release"];
const STATUS_COLOR = ["#3fb68b", "#c9a227", "#e45756", "#8a8f98"];
// Every Python version's share of the package's downloads in the last 30 days
// (y) against its age (x, years since release): a cross-section of the life
// cycle. Bands: bugfix support (to about 2 years since 3.13), security fixes,
// end of life at 5 years. Hover a dot for the numbers; click for the release.
const pkg = String(parameters?.pkg ?? "");
const rows = (data ?? []).filter(d => d.age_years != null);
const asof = rows[0]?.asof ?? "";
return plot({
  height: Math.max(360, (fit?.height ?? 460) - 30),
  x: {label: "years since release →", grid: true},
  y: {label: `↑ share of ${pkg}'s downloads, last 30 days (%)`, grid: true},
  color: {legend: true, domain: STATUS.slice(0, 3), range: STATUS_COLOR.slice(0, 3)},
  marks: [
    Plot.rectX([{x1: 0, x2: 2, label: "bugfix"}, {x1: 2, x2: 5, label: "security fixes"}], {x1: "x1", x2: "x2", fill: (d, i) => STATUS_COLOR[i], fillOpacity: 0.07}),
    Plot.ruleX([5], {stroke: "#e45756", strokeDasharray: "4,3"}),
    Plot.text([5], {x: d => d, frameAnchor: "top", text: () => "end of life (5 years)", textAnchor: "start", dx: 4, dy: 6, fill: "#e45756", fontSize: 11}),
    Plot.line(d3.sort(rows, d => d.age_years), {x: "age_years", y: "share_now_pc", stroke: "currentColor", strokeOpacity: 0.3}),
    Plot.dot(rows, {x: "age_years", y: "share_now_pc", fill: "status", r: 6, tip: true,
      title: d => `Python ${d.version} · ${d.status} (as of ${asof})\n${d.share_now_pc}% of ${pkg}'s downloads in the last 30 days (${d.last_30d.toLocaleString("en")})\n${d.share_then_pc}% five months earlier (${d.change_pp > 0 ? "+" : ""}${d.change_pp} points)\nreleased ${d.released}, ${d.age_years} years ago; end of life ${d.eol} (${d.years_to_eol > 0 ? "in " + d.years_to_eol + " years" : -d.years_to_eol + " years ago"})`}),
    Plot.text(rows, {x: "age_years", y: "share_now_pc", text: "version", dy: -12, fontSize: 11}),
  ],
});