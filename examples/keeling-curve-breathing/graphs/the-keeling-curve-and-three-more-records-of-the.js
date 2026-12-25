// Four records of the same air: monthly CO2 at Mauna Loa, the global marine average, Utqiagvik
// (Barrow) in the Arctic and the South Pole. Hover a month for its value and station.
// data: months {station, site, year, month, t, ppm, noaa_trend}
const rows = Array.isArray(data) ? data : [];
const COLORS = {BRW: "#38bdf8", MLO: "#f97316", GLOBAL: "#a1a1aa", SPO: "#22c55e"};
const last = d3.greatest(rows.filter(d => d.station === "MLO"), d => d.t);
const first = d3.least(rows.filter(d => d.station === "MLO"), d => d.t);
const notes = [first, last].filter(Boolean).map(d => ({...d, label: `${d.year}-${String(d.month).padStart(2, "0")}: ${d.ppm.toFixed(1)} ppm`}));
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 40),
  x: {label: "year →", tickFormat: "d", grid: true},
  y: {label: "↑ CO₂ (ppm, dry-air mole fraction)", grid: true},
  color: {legend: true, domain: Object.keys(COLORS), range: Object.values(COLORS)},
  marks: [
    Plot.lineY(rows, {x: "t", y: "ppm", z: "station", stroke: "station", strokeWidth: 1.1}),
    Plot.lineY(rows.filter(d => d.station === "MLO" && d.noaa_trend != null), {x: "t", y: "noaa_trend", stroke: "#7c2d12", strokeWidth: 1.5, strokeDasharray: "3,2"}),
    Plot.dot(notes, {x: "t", y: "ppm", fill: "#f97316", r: 4}),
    Plot.text(notes, {x: "t", y: "ppm", text: "label", dy: -12, fill: "currentColor", stroke: "var(--plot-background)", strokeWidth: 3, paintOrder: "stroke"}),
    Plot.tip(rows, Plot.pointer({x: "t", y: "ppm", channels: {station: "site", month: d => `${d.year}-${String(d.month).padStart(2, "0")}`, "CO₂ (ppm)": "ppm", "NOAA trend (ppm)": "noaa_trend"}})),
  ],
});