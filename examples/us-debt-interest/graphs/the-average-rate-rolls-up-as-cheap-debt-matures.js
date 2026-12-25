// The average interest rate on what is outstanding, per kind of marketable
// security (%). Old cheap notes and bonds mature slowly, so the average (thick)
// climbs months and years behind the rate on new bills. Hover for a month's
// rate and its change on a year earlier; the low of the average is labelled.
// data: rates {month, security, rate, change_12m, low, high}
const rows = (Array.isArray(data) ? data : []).map(d => ({...d, date: new Date(d.month + "-01")}));
const order = ["Bills", "Notes", "Bonds", "TIPS", "FRN", "All marketable"];
const colors = ["#e15759", "#4e79a7", "#59a14f", "#b07aa1", "#f28e2b", "currentColor"];
const all = rows.filter(d => d.security === "All marketable");
const low = all.reduce((a, d) => (a == null || d.rate < a.rate ? d : a), null);
const now = all[all.length - 1];
const pp = x => `${x >= 0 ? "+" : "−"}${Math.abs(x).toFixed(2)} pp`;
const tip = d => `${d.security}, ${d.month}\n${d.rate.toFixed(3)}% average on what is outstanding` +
  (d.change_12m != null ? `\n${pp(d.change_12m)} on a year earlier` : "") +
  `\nrange on this chart: ${d.low}% to ${d.high}%`;
return plot({
  marginRight: 70,
  x: {label: null},
  y: {label: "↑ average interest rate (%)", grid: true},
  color: {legend: true, domain: order, range: colors},
  marks: [
    Plot.ruleY([0]),
    Plot.lineY(rows.filter(d => d.security !== "All marketable"), {x: "date", y: "rate", stroke: "security", strokeWidth: 1.5, strokeOpacity: 0.85}),
    Plot.lineY(all, {x: "date", y: "rate", stroke: "security", strokeWidth: 3.5}),
    Plot.dot(rows, Plot.pointer({x: "date", y: "rate", fill: "security", r: 4, tip: true, title: tip})),
    Plot.dot(low ? [low] : [], {x: "date", y: "rate", r: 5, stroke: "currentColor", fill: "none"}),
    Plot.text(low ? [low] : [], {x: "date", y: "rate", text: d => `low ${d.rate}% (${d.month})`, dy: 16}),
    Plot.text(now ? [now] : [], {x: "date", y: "rate", text: d => `${d.rate}%\n${d.month}`, textAnchor: "start", dx: 8, fontWeight: 600}),
  ],
});