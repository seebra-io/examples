// Which driver predicts Kp, and with what delay? r between Kp and each solar-wind quantity measured at L1
// `lag` hours earlier. A peak after 0 h is the travel time from L1 plus the magnetosphere's response.
const [rows = [], [best = {}] = [{}]] = data;
const DRIVERS = [["r_v", "speed V", "#38bdf8", "v"], ["r_bs", "southward field Bs", "#a78bfa", "bs"],
                 ["r_vbs", "V·Bs (dawn–dusk E field)", "#f97316", "vbs"], ["r_newell", "Newell coupling", "#34d399", "newell"]];
const long = rows.flatMap(d => DRIVERS.map(([k, name]) => ({lag: d.lag, driver: name, r: d[k], hours: d.hours})));
const peaks = DRIVERS.map(([, name, , tag]) => ({driver: name, lag: best["lag_" + tag], r: best["r_" + tag], r0: best["r0_" + tag]})).filter(p => p.lag != null);
return plot({
  height: Math.max(340, (fit?.height ?? 420) - 30),
  x: {label: "lag: hours between the solar wind at L1 and Kp →", domain: [0, 24], ticks: d3.range(0, 25, 3)},
  y: {label: "↑ Pearson r with Kp", grid: true, domain: [Math.min(0, d3.min(long, d => d.r) ?? 0), 0.8]},
  color: {domain: DRIVERS.map(d => d[1]), range: DRIVERS.map(d => d[2]), legend: true},
  marks: [
    Plot.ruleY([0], {stroke: "currentColor", strokeOpacity: 0.4}),
    Plot.line(long, {x: "lag", y: "r", stroke: "driver", strokeWidth: 2}),
    Plot.dot(long, {x: "lag", y: "r", fill: "driver", r: 2.5, tip: true, channels: {driver: "driver", "lag (h)": "lag", r: "r", "hour pairs": "hours"}}),
    Plot.dot(peaks, {x: "lag", y: "r", stroke: "driver", r: 7, strokeWidth: 2}),
    Plot.text([["best lag per driver (r at 0 h in brackets):", ...d3.sort(peaks, p => -p.r).map(p => `${p.driver}: r = ${p.r.toFixed(3)} at ${p.lag} h (${p.r0.toFixed(3)})`)].join("\n")],
      {frameAnchor: "top-right", dx: -6, dy: 6, lineAnchor: "top", textAnchor: "end", fontSize: 11, lineHeight: 1.3}),
  ],
});