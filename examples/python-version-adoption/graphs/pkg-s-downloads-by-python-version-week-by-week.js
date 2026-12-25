const STATUS = ["bugfix", "security fixes only", "end of life", "pre-release"];
const STATUS_COLOR = ["#3fb68b", "#c9a227", "#e45756", "#8a8f98"];
// Each week's downloads of the package split by the Python version that asked
// for them (100% stacked; oldest at the bottom). Hover a band for the version,
// its share and downloads that week and its support status (end of life or not).
// The first and last weeks are partial.
const pkg = String(parameters?.pkg ?? "");
const rows = (data ?? []).map(d => ({...d, week: new Date(d.week)}));
const versions = d3.sort(d3.groups(rows, d => d.version), ([, v]) => v[0].vkey ?? 9999).map(([k]) => k);
const color = d3.scaleOrdinal(versions, d3.quantize(t => d3.interpolateViridis(0.1 + 0.85 * t), Math.max(versions.length, 2)));
return plot({
  height: Math.max(360, (fit?.height ?? 460) - 30),
  marginRight: 50,
  x: {label: null},
  y: {label: `↑ share of ${pkg}'s downloads (%)`, domain: [0, 100], grid: true},
  color: {legend: true, domain: versions, range: versions.map(v => color(v))},
  marks: [
    Plot.areaY(rows, {x: "week", y: "share_pc", fill: "version", order: versions, curve: "step-after", tip: true,
      title: d => `Python ${d.version} · ${d.status ?? ""}${d.eol ? ` (end of life ${d.eol})` : ""}\nweek of ${d3.utcFormat("%-d %b %Y")(d.week)}: ${d.share_pc}% of ${pkg}'s downloads\n${d.downloads.toLocaleString("en")} downloads in ${d.days} day${d.days === 1 ? "" : "s"}`}),
    Plot.ruleY([0, 100]),
  ],
});