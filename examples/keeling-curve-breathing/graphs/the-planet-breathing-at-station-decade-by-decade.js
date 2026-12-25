// The breathing, one station (parameter station), decade by decade: the mean detrended seasonal cycle
// (ppm above or below the trend) for each month. Hover a point for its decade, month and spread.
// data: cycle {station, site, decade, month, seasonal, sd, years}
const rows = Array.isArray(data) ? data : [];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const decades = [...new Set(rows.map(d => d.decade))].sort();
return plot({
  height: Math.max(360, (fit?.height ?? 440) - 40),
  x: {label: null, domain: d3.range(1, 13), tickFormat: m => MONTHS[m - 1]},
  y: {label: `↑ CO₂ above the trend (ppm) · ${rows[0]?.site ?? "{{station}}"}`, grid: true},
  color: {type: "ordinal", domain: decades, range: d3.quantize(d3.interpolateViridis, Math.max(decades.length, 2)), legend: true, tickFormat: d => `${d}s`},
  marks: [
    Plot.ruleY([0]),
    Plot.lineY(rows, {x: "month", y: "seasonal", z: "decade", stroke: "decade", strokeWidth: 2, curve: "catmull-rom"}),
    Plot.dot(rows, {x: "month", y: "seasonal", fill: "decade", r: 3, tip: true,
      channels: {decade: d => `${d.decade}s`, month: d => MONTHS[d.month - 1], "above trend (ppm)": "seasonal", "± sd between years": "sd", years: "years"}}),
  ],
});