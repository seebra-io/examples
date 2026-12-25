const STATUS = ["bugfix", "security fixes only", "end of life", "pre-release"];
const STATUS_COLOR = ["#3fb68b", "#c9a227", "#e45756", "#8a8f98"];
// The long tail across 19 big packages: each bar splits a package's downloads in
// the 30 days to 11 December 2026 by Python version, coloured by support status
// (red: end of life). Sorted by the share on end-of-life Pythons, labelled at the
// right. The package in the dropdown is marked ▶. Hover a segment for the version.
const [rows, sums] = data;
const pkg = String(parameters?.pkg ?? "");
const order = (sums ?? []).map(d => d.package);
const eol = Object.fromEntries((sums ?? []).map(d => [d.package, d]));
return plot({
  height: Math.max(380, Math.min((fit?.height ?? 520) - 30, 60 + 24 * order.length)),
  marginLeft: 120, marginRight: 60,
  x: {label: "share of the package's downloads, last 30 days (%) →", domain: [0, 100], grid: true},
  y: {label: null, domain: order, tickFormat: p => p === pkg ? `▶ ${p}` : p},
  color: {legend: true, domain: STATUS, range: STATUS_COLOR},
  marks: [
    Plot.barX(rows ?? [], Plot.stackX({x: "share_pc", y: "package", fill: "status", stroke: "white", strokeWidth: 0.5,
      href: d => `https://pypistats.org/packages/${d.package}`, target: "_blank", tip: true,
      title: d => `${d.package} on Python ${d.version} (${d.status})\n${d.share_pc}% of its downloads, ${d.downloads_30d.toLocaleString("en")} in 30 days\nclick: pypistats.org`})),
    Plot.text(order, {x: 100, y: d => d, text: d => `${eol[d].eol_share_pc}%`, dx: 6, textAnchor: "start", fill: "#e45756"}),
  ],
});