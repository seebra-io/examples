// Killed in office, century by century: the share of reigns begun in each century that ended with the ruler
// killed, per tradition (centuries with at least 3 reigns). Dot size: reigns. Hover for counts, and the share
// among rulers whose manner of death Wikidata records (a fairer denominator where many are blank).
// data: t_century {tradition, century, reigns, killed, recorded, rate, rate_of_recorded}
const rows = Array.isArray(data) ? data : [];
const lab = c => c < 0 ? `${-c}s BC` : `${c}s`;
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 30),
  x: {label: "century the reign began →", grid: true, tickFormat: lab},
  y: {label: "↑ share of reigns ended by the ruler's killing", tickFormat: "%", grid: true},
  color: {legend: true, domain: ["Rome & Byzantium", "East Asia", "Europe", "Elected"], range: ["#dc2626", "#f59e0b", "#38bdf8", "#a1a1aa"]},
  r: {range: [2, 10]},
  marks: [
    Plot.ruleY([0]),
    Plot.line(rows, {x: "century", y: "rate", z: "tradition", stroke: "tradition", strokeOpacity: 0.6, curve: "monotone-x"}),
    Plot.dot(rows, {x: "century", y: "rate", fill: "tradition", r: "reigns", tip: true,
      channels: {tradition: "tradition", century: d => lab(d.century), reigns: "reigns", killed: "killed", "manner recorded": "recorded",
                 "killed, of recorded": d => d.rate_of_recorded == null ? "–" : `${(100 * d.rate_of_recorded).toFixed(0)}%`}}),
  ],
});