// The newest Pythons, day by day: each one's share of the package's daily
// downloads since the window opened. A dashed line marks each release day
// (endoflife.date); the weekly ripple is weekdays against weekends (CI and
// servers against laptops). Hover for the day's share and downloads.
const pkg = String(parameters?.pkg ?? "");
const rows = (data ?? []).map(d => ({...d, date: new Date(d.date)}));
const releases = d3.groups(rows.filter(d => d.released), d => d.version).map(([v, r]) => ({version: v, date: new Date(r[0].released)}))
  .filter(r => r.date >= d3.min(rows, d => d.date));
return plot({
  height: Math.max(340, (fit?.height ?? 440) - 30),
  x: {label: null},
  y: {label: `↑ share of ${pkg}'s downloads that day (%)`, grid: true},
  color: {legend: true},
  marks: [
    Plot.ruleX(releases, {x: "date", stroke: "currentColor", strokeOpacity: 0.5, strokeDasharray: "4,3"}),
    Plot.text(releases, {x: "date", text: d => `${d.version} released`, frameAnchor: "top", dy: 6, dx: 4, textAnchor: "start", fontSize: 11}),
    Plot.lineY(rows, {x: "date", y: "share_pc", stroke: "version", strokeWidth: 1.6}),
    Plot.dot(rows, Plot.pointerX({x: "date", y: "share_pc", fill: "version", r: 4, tip: true,
      title: d => `Python ${d.version}, ${d3.utcFormat("%a %-d %b %Y")(d.date)}\n${d.share_pc}% of ${pkg}'s downloads (${d.downloads.toLocaleString("en")})` +
        (d.days_since_release != null ? `\n${d.days_since_release >= 0 ? d.days_since_release + " days after" : -d.days_since_release + " days before"} its release` : "\npre-release")})),
  ],
});