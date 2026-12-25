// How late do storms follow the sunspots? r between the year's mean sunspot number and storm days `lag` years
// later (positive: storms after sunspots), for all storm days (G1+) and strong-storm days (G3+), 1932–2025.
const rows = Array.isArray(data) ? data : [];
const long = rows.flatMap(d => [{lag: d.lag, kind: "storm days (G1+)", r: d.r_storm_days, years: d.years},
                                {lag: d.lag, kind: "strong-storm days (G3+)", r: d.r_strong_days, years: d.years}]);
const best = d3.groups(long, d => d.kind).map(([, v]) => d3.greatest(v, d => d.r));
return plot({
  height: Math.max(320, (fit?.height ?? 400) - 30),
  x: {label: "lag (years): sunspots in year y, storms in year y + lag →", ticks: d3.range(-2, 5)},
  y: {label: "↑ Pearson r", grid: true, domain: [-0.3, 0.9]},
  color: {domain: ["storm days (G1+)", "strong-storm days (G3+)"], range: ["#facc15", "#ef4444"], legend: true},
  marks: [
    Plot.ruleY([0], {stroke: "currentColor", strokeOpacity: 0.4}), Plot.ruleX([0], {stroke: "currentColor", strokeOpacity: 0.2}),
    Plot.line(long, {x: "lag", y: "r", stroke: "kind", strokeWidth: 2}),
    Plot.dot(long, {x: "lag", y: "r", fill: "kind", r: 4, tip: true, channels: {"lag (years)": "lag", r: "r", "year pairs": "years"}}),
    Plot.text(best, {x: "lag", y: "r", text: d => `best: r = ${d.r} at +${d.lag} yr`, dy: -12, fill: "kind", fontSize: 11}),
  ],
});