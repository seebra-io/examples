// 95 years of geomagnetic storms against the solar cycle. Top: the year's mean sunspot number (GFZ's SN).
// Bottom: storm days per year, stacked by the day's highest NOAA G level (from GFZ's definitive Kp).
// Hover a year. Storm days peak in the cycle's declining phase, a year or two after sunspot maximum.
const rows = Array.isArray(data) ? data : [];
const W = fit?.width ?? 900, H = Math.max(420, fit?.height ?? 520);
const G = ["G1 minor", "G2 moderate", "G3 strong", "G4 severe", "G5 extreme"];
const COLORS = ["#facc15", "#fb923c", "#ef4444", "#b91c1c", "#a855f7"];
const long = rows.flatMap(d => G.map((g, i) => ({year: d.year, level: g, days: d[`g${i + 1}_days`]})));
const peaks = d3.sort(rows.filter(d => d.days >= 365), d => -d.storm_days).slice(0, 4);
const tipChannels = {year: "year", "storm days (G1+)": "storm_days", "strong-storm days (G3+)": "g3plus_days", "G5 days": "g5_days",
  "storms started": "storms", "strong storms started": "strong_storms", "mean sunspot number": "sn", "mean Ap": "ap", "days in record": "days"};
const top = plot({
  width: W, height: Math.round(H * 0.32), marginBottom: 18, marginLeft: 48,
  x: {label: null, domain: [1931.5, d3.max(rows, d => d.year) + 0.5], tickFormat: "d"},
  y: {label: "↑ sunspot number", grid: true},
  marks: [Plot.areaY(rows, {x: d => d.year - 0.5, y: "sn", fill: "#fbbf24", fillOpacity: 0.3, curve: "step-after"}),
          Plot.lineY(rows, {x: d => d.year - 0.5, y: "sn", stroke: "#fbbf24", curve: "step-after"}),
          Plot.tip(rows, Plot.pointerX({x: "year", y: "sn", channels: tipChannels}))],
});
const bottom = plot({
  width: W, height: Math.round(H * 0.66), marginLeft: 48,
  x: {label: "year →", domain: [1931.5, d3.max(rows, d => d.year) + 0.5], tickFormat: "d"},
  y: {label: "↑ storm days (day's highest G level)", grid: true},
  color: {domain: G, range: COLORS, legend: true},
  marks: [Plot.rectY(long, {x1: d => d.year - 0.42, x2: d => d.year + 0.42, y: "days", fill: "level", order: G}),
          Plot.text(peaks, {x: "year", y: "storm_days", text: d => `${d.year}: ${d.storm_days}`, dy: -8, fontSize: 10}),
          Plot.tip(rows, Plot.pointerX({x: "year", y: "storm_days", channels: tipChannels}))],
});
const div = d3.create("div");
div.append(() => top);
div.append(() => bottom);
return div.node();