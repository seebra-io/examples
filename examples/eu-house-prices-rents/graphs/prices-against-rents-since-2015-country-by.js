// Prices against rents now, country by country: the house price index (blue)
// and the rent index (orange), both 2015 = 100, joined by a bar; the label is
// the price-to-rent ratio (100 x prices / rents). Sorted by the ratio; the
// country in parameter `country` is bold, EU-27 is marked. A ⚠ marks a
// country whose rent index jumped more than 10% in a single month.
// data: latest {geo, country, quarter, hpi, rent, ratio, peak_ratio, peak_quarter, from_peak_pct, hpi_yoy, rent_yoy, largest_rent_step_pct, rank}
const rows = Array.isArray(data) ? data : [];
const pick = String(parameters?.country ?? "");
const label = d => `${d.country}${d.largest_rent_step_pct > 10 ? " ⚠" : ""}`;
const order = rows.slice().sort((a, b) => b.ratio - a.ratio).map(label);
const long = rows.flatMap(d => [{...d, what: "house prices", v: d.hpi}, {...d, what: "rents (HICP)", v: d.rent}]);
const tip = d => `${d.country} (${d.geo}), ${d.quarter}\n` +
  `house prices ${d.hpi.toFixed(1)}, rents ${d.rent.toFixed(1)} (2015 = 100)\n` +
  `price-to-rent ${d.ratio} — rank ${d.rank} of ${rows.length}; it was ${d.ratio_first} in ${d.first_quarter}\n` +
  `peak ${d.peak_ratio} in ${d.peak_quarter} (${d.from_peak_pct}% from it)\n` +
  `last 12 months: prices ${d.hpi_yoy > 0 ? "+" : ""}${d.hpi_yoy}%, rents ${d.rent_yoy > 0 ? "+" : ""}${d.rent_yoy}%` +
  (d.largest_rent_step_pct > 10 ? `\n⚠ the rent index jumped ${d.largest_rent_step_pct}% in one month: a series break or a reset` : "");
return plot({
  height: Math.max(460, rows.length * 19 + 60),
  marginLeft: 120, marginRight: 60,
  x: {label: "index, 2015 = 100 →", grid: true},
  y: {label: null, domain: order, tickFormat: t => t},
  color: {legend: true, domain: ["house prices", "rents (HICP)"], range: ["#4e79a7", "#f28e2b"]},
  marks: [
    Plot.ruleX([100], {strokeDasharray: "4,3", strokeOpacity: 0.6}),
    Plot.ruleY(rows, {y: label, x1: "rent", x2: "hpi", strokeWidth: d => d.geo === pick ? 4 : 2, strokeOpacity: d => d.geo === pick || d.geo === "EU27_2020" ? 0.9 : 0.4}),
    Plot.dot(long, {y: label, x: "v", fill: "what", r: d => d.geo === pick ? 6 : 4.5, tip: true, title: tip}),
    Plot.text(rows, {y: label, x: d => Math.max(d.hpi, d.rent), text: d => d.ratio.toFixed(0), dx: 10, textAnchor: "start",
      fontWeight: d => d.geo === pick || d.geo === "EU27_2020" ? 700 : 400}),
  ],
});