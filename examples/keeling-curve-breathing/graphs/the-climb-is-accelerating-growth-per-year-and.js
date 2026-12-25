// How fast CO2 rises: each year's growth (annual mean minus the previous year's, ppm/yr) as bars for
// Mauna Loa and dots for the global average, with each decade's mean as a step.
// data: growth {station, site, year, annual, growth, decade, decade_growth, decade_years}
const rows = (Array.isArray(data) ? data : []).filter(d => d.station === "MLO" || d.station === "GLOBAL");
const mlo = rows.filter(d => d.station === "MLO");
const dec = d3.groups(mlo, d => d.decade).map(([decade, v]) => ({decade, x1: decade, x2: decade + 10, g: v[0].decade_growth, n: v[0].decade_years}));
const top = d3.greatest(mlo, d => d.growth);
return plot({
  height: Math.max(360, (fit?.height ?? 440) - 40),
  x: {label: "year →", tickFormat: "d"},
  y: {label: "↑ growth (ppm per year)", grid: true},
  color: {legend: true, domain: ["MLO", "GLOBAL"], range: ["#f97316", "#a1a1aa"]},
  marks: [
    Plot.rectY(mlo, {x1: d => d.year - 0.4, x2: d => d.year + 0.4, y: "growth", fill: "#f97316", fillOpacity: 0.55,
      tip: true, channels: {year: "year", "growth (ppm/yr)": "growth", "annual mean (ppm)": "annual", "decade mean (ppm/yr)": "decade_growth"}}),
    Plot.dot(rows.filter(d => d.station === "GLOBAL"), {x: "year", y: "growth", fill: "#a1a1aa", r: 2.5,
      tip: true, channels: {series: "site", year: "year", "growth (ppm/yr)": "growth"}}),
    Plot.ruleY(dec, {x1: "x1", x2: "x2", y: "g", stroke: "#7c2d12", strokeWidth: 2.5}),
    Plot.text(dec, {x: d => d.decade + 5, y: "g", text: d => `${d.decade}s: ${d.g.toFixed(2)}${d.n < 10 ? ` (${d.n} yrs)` : ""}`, dy: -9, fill: "currentColor", fontWeight: "bold"}),
    top ? Plot.text([top], {x: "year", y: "growth", text: d => `${d.year}: +${d.growth.toFixed(2)}`, dy: -8, fill: "#f97316"}) : null,
    Plot.ruleY([0]),
  ],
});