// The recording bias: confirmed eruptions per century since 1000 CE by VEI class (log scale), and the share of each
// century's eruptions dated by observation. The 2000s are scaled from 26 years to a century. Hover a point.
const rows = Array.isArray(data) ? data : [];
const CLASSES = ["VEI 0–2", "VEI 3", "VEI 4+", "VEI unknown"];
const share = d3.sort(Array.from(d3.group(rows, d => d.century), ([c, v]) => ({century: c, observed_share: v[0].observed_share, eruptions: v[0].century_eruptions})), d => d.century);
const W = fit?.width ?? 900, H = Math.max(420, fit?.height ?? 520);
const top = plot({
  width: W, height: Math.round(H * 0.66), marginLeft: 50,
  x: {label: null, tickFormat: d => `${d}s`, domain: [1000, 2000], ticks: d3.range(1000, 2001, 100)},
  y: {type: "log", label: "↑ eruptions per century (log)", grid: true, tickFormat: "~s"},
  color: {domain: CLASSES, range: ["#38bdf8", "#facc15", "#ef4444", "#a1a1aa"], legend: true},
  marks: [
    Plot.line(rows, {x: "century", y: "per_century", stroke: "vei_class", strokeWidth: 2, marker: "circle"}),
    Plot.tip(rows, Plot.pointer({x: "century", y: "per_century", channels: {century: d => `${d.century}s`, class: "vei_class", eruptions: "eruptions", "per century": "per_century", "dated by observation": "observed"}})),
  ],
});
const bottom = plot({
  width: W, height: Math.round(H * 0.32), marginLeft: 50,
  x: {label: "century →", tickFormat: d => `${d}s`, domain: [1000, 2000], ticks: d3.range(1000, 2001, 100)},
  y: {label: "↑ dated by observation", domain: [0, 1], tickFormat: ".0%", grid: true},
  marks: [Plot.areaY(share, {x: "century", y: "observed_share", fill: "#34d399", fillOpacity: 0.3}), Plot.lineY(share, {x: "century", y: "observed_share", stroke: "#34d399", marker: "circle"}),
          Plot.tip(share, Plot.pointerX({x: "century", y: "observed_share", channels: {century: d => `${d.century}s`, eruptions: "eruptions", "share observed": d => `${(100 * d.observed_share).toFixed(0)}%`}}))],
});
const div = d3.create("div");
div.append(() => top);
div.append(() => bottom);
return div.node();