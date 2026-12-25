// The price-to-rent ratio over time (2015 = 100) for every country: grey
// lines, EU-27 in black, the country in parameter `country` in red. Hover any
// line for that country's quarter. Above 100 buying has become dearer relative
// to renting than in 2015.
// data: ratio {geo, country, quarter, hpi, rent, ratio, hpi_yoy, rent_yoy, max_step_pct}
const pick = String(parameters?.country ?? "");
const toDate = q => new Date(+q.slice(0, 4), (+q.slice(6) - 1) * 3, 1);
const rows = (Array.isArray(data) ? data : []).map(d => ({...d, date: toDate(d.quarter)}));
const others = rows.filter(d => d.geo !== pick && d.geo !== "EU27_2020");
const hi = rows.filter(d => d.geo === pick), eu = rows.filter(d => d.geo === "EU27_2020");
const ends = [hi[hi.length - 1], eu[eu.length - 1]].filter(Boolean);
const tip = d => `${d.country}, ${d.quarter}\nprice-to-rent ${d.ratio} (2015 = 100)\n` +
  `house prices ${d.hpi.toFixed(1)} (${d.hpi_yoy != null ? (d.hpi_yoy > 0 ? "+" : "") + d.hpi_yoy + "% y/y" : "–"})\n` +
  `rents ${d.rent.toFixed(1)} (${d.rent_yoy != null ? (d.rent_yoy > 0 ? "+" : "") + d.rent_yoy + "% y/y" : "–"})` +
  (d.max_step_pct > 10 ? `\n⚠ rents jumped ${d.max_step_pct}% in one month this quarter` : "");
return plot({
  marginRight: 110,
  x: {label: null},
  y: {label: "↑ price-to-rent ratio (2015 = 100)", grid: true},
  marks: [
    Plot.ruleY([100], {strokeDasharray: "4,3"}),
    Plot.lineY(others, {x: "date", y: "ratio", z: "geo", stroke: "#9aa3ad", strokeOpacity: 0.45, strokeWidth: 1}),
    Plot.lineY(eu, {x: "date", y: "ratio", stroke: "currentColor", strokeWidth: 2.5}),
    Plot.lineY(hi, {x: "date", y: "ratio", stroke: "#e15759", strokeWidth: 3}),
    Plot.dot(rows, Plot.pointer({x: "date", y: "ratio", r: 4, fill: d => d.geo === pick ? "#e15759" : "currentColor", tip: true, title: tip})),
    Plot.text(ends, {x: "date", y: "ratio", text: d => `${d.country} ${d.ratio.toFixed(0)}`, dx: 6, textAnchor: "start", fontWeight: 700,
      fill: d => d.geo === pick ? "#e15759" : "currentColor"}),
  ],
});