const STATUS = ["bugfix", "security fixes only", "end of life", "pre-release"];
const STATUS_COLOR = ["#3fb68b", "#c9a227", "#e45756", "#8a8f98"];
// Who gains and who loses: each version's share of the package's downloads in
// the window's first 30 days (open circle) and last 30 days (dot), about five
// months apart; the arrow points the way it moved. Hover for the change and the
// share's monthly growth rate.
const pkg = String(parameters?.pkg ?? "");
const rows = (data ?? []).filter(d => d.share_now_pc >= 0.05 || d.share_then_pc >= 0.05);
const order = d3.sort(rows, d => d.vkey ?? 9999).map(d => d.version);
return plot({
  height: Math.max(340, Math.min((fit?.height ?? 460) - 30, 60 + 30 * order.length)),
  marginLeft: 50,
  x: {label: `share of ${pkg}'s downloads (%) →`, grid: true},
  y: {label: null, domain: order, tickFormat: v => `Python ${v}`},
  color: {legend: true, domain: STATUS, range: STATUS_COLOR},
  marks: [
    Plot.arrow(rows, {x1: "share_then_pc", x2: "share_now_pc", y: "version", stroke: "status", strokeWidth: 2, headLength: 6}),
    Plot.dot(rows, {x: "share_then_pc", y: "version", stroke: "status", r: 4}),
    Plot.dot(rows, {x: "share_now_pc", y: "version", fill: "status", r: 5, tip: true,
      title: d => `Python ${d.version} · ${d.status}\n${d.share_then_pc}% → ${d.share_now_pc}% (${d.change_pp > 0 ? "+" : ""}${d.change_pp} points in about 5 months)` +
        (d.monthly_growth_pc != null ? `\nshare grows ${d.monthly_growth_pc > 0 ? "+" : ""}${d.monthly_growth_pc}% a month` : "") + `\n${d.downloads_180d.toLocaleString("en")} downloads in 180 days`}),
  ],
});