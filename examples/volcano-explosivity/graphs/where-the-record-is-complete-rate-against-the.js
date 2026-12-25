// Where is the record complete? Each VEI class's rate per century counted from a start year to 2025. A flat line
// means the record was already complete from that start; a line climbing to the right means earlier eruptions of
// that size are missing. Hover a point; set `since` to a start where the classes you fit are flat.
const rows = Array.isArray(data) ? data : [];
const CLASSES = ["VEI 0", "VEI 1", "VEI 2", "VEI 3", "VEI 4", "VEI 5+"];
const since = +(parameters?.since ?? 1900);
return plot({
  height: Math.max(360, (fit?.height ?? 440) - 30), marginRight: 56,
  x: {label: "counting from the year →", domain: [1000, 1950], tickFormat: "d"},
  y: {type: "log", label: "↑ eruptions per century, start year to 2025 (log)", grid: true, tickFormat: "~s"},
  color: {domain: CLASSES, range: ["#93c5fd", "#38bdf8", "#22d3ee", "#facc15", "#f97316", "#ef4444"], legend: true},
  marks: [
    Plot.ruleX([since], {stroke: "currentColor", strokeDasharray: "4,3", strokeOpacity: 0.6}),
    Plot.text([since], {x: d => d, frameAnchor: "top", dy: 4, dx: 4, textAnchor: "start", text: d => `since = ${d}`, fontSize: 10}),
    Plot.line(rows, {x: "start", y: "per_century", stroke: "vei_class", strokeWidth: 2}),
    Plot.dot(rows, {x: "start", y: "per_century", fill: "vei_class", r: 2.5, tip: true, channels: {class: "vei_class", "from": "start", eruptions: "eruptions", "per century": "per_century"}}),
    Plot.text(rows.filter(d => d.start === 1950), {x: "start", y: "per_century", text: "vei_class", dx: 6, textAnchor: "start", fill: "vei_class", fontSize: 10}),
  ],
});