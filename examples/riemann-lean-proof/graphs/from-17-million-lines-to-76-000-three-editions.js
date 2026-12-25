// From 17 million lines to 76,000: the three editions on four measures,
// log scales (each facet its own). Hover a bar for the edition's details.
const rows = Array.isArray(data) ? data : [];
const measures = ["Lines of code", "Files", "Exported proof", "Declarations"];
const editions = [...new Set(rows.map(d => d.edition))];
const fmt = (d) => d.unit === "GB" ? `${d.value.toFixed(1)} GB` : d3.format(",")(d.value);
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 30),
  marginLeft: 190, marginRight: 120,
  fy: {label: null, domain: measures, axis: "right"},
  y: {label: null, domain: editions},
  x: {type: "log", label: "size (log scale; each row its own unit) →", grid: true, axis: null},
  color: {domain: editions, range: ["#a78bfa", "#38bdf8", "#34d399"], legend: true},
  facet: {data: rows, y: "measure"},
  marks: [
    Plot.frame({stroke: "currentColor", strokeOpacity: 0.1}),
    Plot.barX(rows, {x1: 1, x2: "value", y: "edition", fill: "edition", fy: "measure", tip: true,
      channels: {value: {value: fmt, label: "value"}, about: "about", released: "released", by: "by", Lean: "lean", Mathlib: "mathlib"}}),
    Plot.text(rows, {x: "value", y: "edition", fy: "measure", text: fmt, dx: 4, textAnchor: "start", fill: "currentColor"}),
  ],
});