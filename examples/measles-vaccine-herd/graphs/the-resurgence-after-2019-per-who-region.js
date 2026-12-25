// Per WHO region: reported cases per million each year since 2010 (bars, red after the base year) and the
// population-weighted immune share (line, right-hand label). Each panel's label gives the fold change in
// mean yearly cases, 2016–19 against 2022 on (t_resurgence).
const [rows, res] = data;
const base = +(parameters?.base_year ?? 2019);
const fold = new Map(res.map(r => [r.region, r]));
const order = res.map(r => r.region);
return Plot.plot({
  width: Math.max(560, fit?.width ?? 900), height: Math.max(460, (fit?.height ?? 620) - 10),
  marginLeft: 50, marginRight: 10, style: {background: "transparent", color: "currentColor", fontSize: "12px"},
  fy: {domain: order, label: null, axis: null},
  x: {label: null, tickFormat: "d"},
  y: {label: "↑ cases per million", grid: true, ticks: 3},
  marks: [
    Plot.rectY(rows, {fy: "region", x1: d => d.year - 0.4, x2: d => d.year + 0.4, y: "per_million", fill: d => d.year > base ? "#e45756" : "#a1a1aa", tip: true,
      title: d => `${d.region} ${d.year}\n${(d.cases ?? 0).toLocaleString("en")} reported cases (${d.per_million} per million, ${d.reporting} countries reporting)\nMCV1 ${d.mcv1}% · immune ≈ ${d.immune}% (population-weighted)`}),
    Plot.text(order, {fy: d => d, frameAnchor: "top-left", dx: 4, dy: 2, fontWeight: "bold",
      text: d => { const r = fold.get(d); return `${d}: ×${r.fold} cases (${r.cases_before.toLocaleString("en")} → ${r.cases_after.toLocaleString("en")} a year) · immune ${r.immune_base}% → ${r.immune_last}%`; },
      fill: "currentColor", stroke: "var(--plot-background)", strokeWidth: 3, paintOrder: "stroke"}),
    Plot.ruleY([0]),
  ],
});