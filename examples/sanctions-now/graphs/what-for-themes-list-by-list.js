// What the lists are for: targets per theme (programmes grouped by what
// they're about), list by list. Read across a row to compare authorities,
// down a column to see what a list is mostly about. A target under two
// programmes counts in both. Hover for the count; the programme table
// shows which programme went to which theme.
const lists = d3.sort(data.lists ?? [], l => -l.targets).map(l => l.list);
const rows = data.themes ?? [];
const themes = d3.sort(d3.rollup(rows, v => d3.sum(v, d => d.targets), d => d.theme), ([, n]) => -n).map(([t]) => t);
const share = new Map(rows.map(r => [r.list + "|" + r.theme, r.targets / ((data.lists ?? []).find(l => l.list === r.list)?.targets || 1)]));
return Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(360, Math.min((fit?.height ?? 560) - 10, 80 + 30 * themes.length)),
  marginLeft: 190, marginTop: 40, padding: 0.06, style: {background: "transparent", color: "currentColor", fontSize: "12px"},
  x: {domain: lists, axis: "top", label: null}, y: {domain: themes, label: null},
  color: {type: "sqrt", scheme: "YlOrRd", legend: true, label: "Targets"},
  marks: [
    Plot.cell(rows, {x: "list", y: "theme", fill: "targets", inset: 0.5, tip: true,
      title: d => `${d.list} · ${d.theme}\n${d.targets.toLocaleString("en")} targets (${(100 * share.get(d.list + "|" + d.theme)).toFixed(0)}% of the list)`}),
    Plot.text(rows, {x: "list", y: "theme", text: d => d.targets.toLocaleString("en"), fill: d => d.targets > 1500 ? "white" : "black", fontSize: 11}),
  ],
});