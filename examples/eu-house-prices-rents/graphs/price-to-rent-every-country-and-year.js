// The price-to-rent ratio per country and year (2015 = 100): blue below 100
// (renting got dearer relative to buying), red above. Rows sorted by the
// latest year; a year with fewer than four quarters is marked with a dot.
// data: heat {geo, country, year, ratio, hpi, rent, quarters}
const rows = Array.isArray(data) ? data : [];
const lastYear = d3.max(rows, d => d.year);
const latest = new Map(rows.filter(d => d.year === lastYear).map(d => [d.country, d.ratio]));
const order = [...new Set(rows.map(d => d.country))].sort((a, b) => (latest.get(b) ?? 0) - (latest.get(a) ?? 0));
const tip = d => `${d.country}, ${d.year}${d.quarters < 4 ? ` (${d.quarters} quarters so far)` : ""}\n` +
  `price-to-rent ${d.ratio} (2015 = 100)\nhouse prices ${d.hpi}, rents ${d.rent}`;
return plot({
  height: Math.max(460, order.length * 18 + 70),
  marginLeft: 110,
  x: {label: null, tickFormat: "d", type: "band"},
  y: {label: null, domain: order},
  color: {type: "diverging-log", pivot: 100, scheme: "RdBu", reverse: true, legend: true, label: "price-to-rent (2015 = 100)"},
  marks: [
    Plot.cell(rows, {x: "year", y: "country", fill: "ratio", inset: 0.5, tip: true, title: tip}),
    Plot.text(rows, {x: "year", y: "country", text: d => d.ratio.toFixed(0), fontSize: 9,
      fill: d => (d.ratio > 150 || d.ratio < 75) ? "white" : "black"}),
    Plot.dot(rows.filter(d => d.quarters < 4), {x: "year", y: "country", r: 1.5, dy: -6, fill: "black"}),
  ],
});