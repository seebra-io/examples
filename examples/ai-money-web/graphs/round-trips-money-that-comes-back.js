// Round trips: pairs where money goes both ways. Left: what the first pays
// the second; right: what comes back. Equity, notes and warrants one way,
// cloud and chip contracts the other: the customer is funded by its supplier.
const rows = Array.isArray(data) ? data : [];
const long = rows.flatMap(p => [
  {pair: p.pair, side: `${p.a} → ${p.b}`, dir: -1, bn: p.a_to_b_bn, what: p.a_to_b, who: p.a},
  {pair: p.pair, side: `${p.b} → ${p.a}`, dir: 1, bn: p.b_to_a_bn, what: p.b_to_a, who: p.b}]);
const W = Math.max(640, fit?.width ?? 1000);
return Plot.plot({
  width: W, height: Math.max(320, Math.min((fit?.height ?? 520) - 10, 80 + 44 * rows.length)), marginLeft: 200, marginRight: 40,
  style: {background: "transparent", color: "currentColor", fontSize: "11px"},
  x: {label: "← first company pays · USD billions, headline · second company pays →", tickFormat: d => Math.abs(d), grid: true},
  y: {domain: rows.map(d => d.pair), label: null},
  color: {domain: [-1, 1], range: ["#4c9be8", "#f58518"]},
  marks: [
    Plot.barX(long, {x: d => d.dir * d.bn, y: "pair", fill: "dir", fillOpacity: 0.85, tip: true,
      title: d => `${d.side}: $${d.bn}B\n${d.what}`}),
    ...[-1, 1].map(dir => Plot.text(long.filter(d => d.bn === 0 && d.dir === dir), {x: 0, y: "pair", dx: dir * 6, textAnchor: dir < 0 ? "end" : "start",
      text: d => `${d.what.replace(/ \(.*$/, "").replace(/;.*/, "")}, no $ amount`, fill: "currentColor", fillOpacity: 0.8})),
    Plot.ruleX([0], {stroke: "currentColor"}),
  ],
});