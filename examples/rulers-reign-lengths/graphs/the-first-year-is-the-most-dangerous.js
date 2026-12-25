// The danger of the first year: the rate of being killed in office per year of reign, by years since accession,
// per tradition. Dot size: reign-years lived in that band (the exposure). Hover for counts.
// data: t_hazard {tradition, k, band, a, b, reign_years, killed, reigns_entering, rate}
const rows = Array.isArray(data) ? data : [];
const bands = [...new Set(rows.slice().sort((a, b) => a.k - b.k).map(d => d.band))];
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 30),
  x: {domain: bands, label: "years since accession →", type: "point", padding: 0.3},
  y: {label: "↑ killed in office per reign-year", grid: true, tickFormat: ".1%"},
  color: {legend: true, domain: ["Rome & Byzantium", "East Asia", "Europe", "Elected"], range: ["#dc2626", "#f59e0b", "#38bdf8", "#a1a1aa"]},
  r: {range: [3, 12]},
  marks: [
    Plot.ruleY([0]),
    Plot.line(rows, {x: "band", y: "rate", z: "tradition", stroke: "tradition", strokeWidth: 2}),
    Plot.dot(rows, {x: "band", y: "rate", fill: "tradition", r: "reign_years", tip: true,
      channels: {tradition: "tradition", band: "band", "killed in the band": "killed", "reign-years at risk": "reign_years",
                 "reigns reaching the band": "reigns_entering", "rate per reign-year": d => `${(100 * d.rate).toFixed(2)}%`}}),
  ],
});