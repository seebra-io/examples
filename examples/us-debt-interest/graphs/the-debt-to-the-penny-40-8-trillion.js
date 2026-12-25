// The federal debt month by month (Debt to the Penny, the last reading of each
// month), in US$ trillions: debt held by the public (dark, bottom) and what the
// Treasury owes its own trust funds (light, top). Hover a month for the split
// and the change on a year earlier.
// data: debt {month, day, public_t, intragov_t, total_t, yoy_t, yoy_pct, public_pct}
const rows = (Array.isArray(data) ? data : []).map(d => ({...d, date: new Date(d.month + "-01")}));
const parts = ["held by the public", "intragovernmental (trust funds)"];
const long = rows.flatMap(d => [
  {date: d.date, part: parts[0], v: d.public_t},
  {date: d.date, part: parts[1], v: d.intragov_t},
]);
const money = t => `$${t.toFixed(2)} trillion`;
const tip = d => `${d.month} (last reading ${d.day})\n` +
  `Total ${money(d.total_t)}\n` +
  `held by the public ${money(d.public_t)} (${d.public_pct}% of the total)\n` +
  `intragovernmental ${money(d.intragov_t)}` +
  (d.yoy_t != null ? `\n${d.yoy_t >= 0 ? "+" : "−"}$${Math.abs(1000 * d.yoy_t).toFixed(0)} billion on a year earlier (${d.yoy_pct}%)` : "");
const first = rows[0], last = rows[rows.length - 1];
return plot({
  marginRight: 20,
  x: {label: null},
  y: {label: "↑ US$ trillions", grid: true},
  color: {legend: true, domain: parts, range: ["#4e79a7", "#a0cbe8"]},
  marks: [
    Plot.areaY(long, {x: "date", y: "v", fill: "part", order: parts}),
    Plot.ruleY([0]),
    Plot.ruleX(rows, Plot.pointerX({x: "date", stroke: "currentColor", strokeOpacity: 0.35})),
    Plot.dot(rows, Plot.pointerX({x: "date", y: "total_t", r: 3.5, fill: "currentColor", tip: true, title: tip})),
    Plot.text(last ? [last] : [], {x: "date", y: "total_t", text: d => `${money(d.total_t)}\n${d.day}`, textAnchor: "end", dx: -4, dy: -16, fontWeight: 600}),
    Plot.text(first ? [first] : [], {x: "date", y: "total_t", text: d => `${money(d.total_t)}\n${d.month}`, textAnchor: "start", dy: -16}),
  ],
});