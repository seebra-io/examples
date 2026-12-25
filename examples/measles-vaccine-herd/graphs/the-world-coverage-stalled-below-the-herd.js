// The world since 2000 (WHO's GLOBAL rows): top, first- and second-dose coverage and the estimated immune
// share of each birth cohort (0.93 MCV1 + 0.04 MCV2) against the herd-immunity band 1 − 1/R0; bottom,
// reported cases (red after the base year). Hover a year for every value.
const rows = (Array.isArray(data) ? data : []).filter(d => d.year != null);
const W = Math.max(560, fit?.width ?? 900), Hh = Math.max(420, fit?.height ?? 520);
const place = "World";
const lo = rows[0]?.herd_low ?? 91.7, hi = rows[0]?.herd_high ?? 94.4;
const r0 = [parameters?.r0_low ?? "12", parameters?.r0_high ?? "18"];
const long = rows.flatMap(d => [["MCV1 (first dose)", d.mcv1], ["MCV2 (second dose)", d.mcv2], ["immune (estimate)", d.immune]]
  .filter(([, v]) => v != null).map(([what, v]) => ({year: d.year, what, v, d})));
const tip = d => `${place} ${d.year}\nMCV1 ${d.mcv1 ?? "–"}% · MCV2 ${d.mcv2 ?? "–"}% · immune ≈ ${d.immune ?? "–"}%`
  + `\n${d.cases == null ? "no cases reported" : d.cases.toLocaleString("en") + " reported cases"}${d.per_million == null ? "" : ` (${d.per_million.toLocaleString("en")} per million)`}`
  + `\n${d.immune == null ? "" : d.immune >= lo ? "at or above" : `${(lo - d.immune).toFixed(1)} points below`} the threshold for R0 = ${r0[0]}`;
const style = {background: "transparent", color: "currentColor", fontSize: "12px"};
const yr = d3.extent(rows, d => d.year);
const x = {domain: [yr[0] - 0.5, yr[1] + 0.5], label: null, tickFormat: "d"};
const top = Plot.plot({
  width: W, height: Math.round(Hh * 0.55), marginLeft: 60, marginRight: 20, style, x,
  y: {domain: [0, 100], label: "↑ coverage / immune share (%)", grid: true},
  color: {legend: true, domain: ["MCV1 (first dose)", "MCV2 (second dose)", "immune (estimate)"], range: ["#38bdf8", "#a78bfa", "#f97316"]},
  marks: [
    Plot.rectY([0], {x1: x.domain[0], x2: x.domain[1], y1: lo, y2: hi, fill: "#22c55e", fillOpacity: 0.18}),
    Plot.text([`herd-immunity threshold 1 − 1/R0, R0 ${r0[0]}–${r0[1]}: ${lo}–${hi}%`], {x: x.domain[0], y: lo, dy: 10, dx: 4, textAnchor: "start", fill: "#16a34a", fontSize: 11}),
    Plot.lineY(long, {x: "year", y: "v", stroke: "what", strokeWidth: d => d.what.startsWith("immune") ? 2.5 : 1.5}),
    Plot.dot(long, Plot.pointerX({x: "year", y: "v", fill: "what", r: 4, tip: true, title: d => tip(d.d)})),
  ],
});
const bottom = Plot.plot({
  width: W, height: Math.round(Hh * 0.40), marginLeft: 60, marginRight: 20, style, x,
  y: {label: "↑ reported measles cases", grid: true, tickFormat: d3.format("~s")},
  marks: [
    Plot.rectY(rows.filter(d => d.cases != null), {x1: d => d.year - 0.4, x2: d => d.year + 0.4, y: "cases", fill: d => d.year > (+(parameters?.base_year ?? 2019)) ? "#e45756" : "#a1a1aa", tip: true, title: tip}),
    Plot.ruleY([0]),
  ],
});
const el = document.createElement("div");
for (const p of [top, bottom]) p.style.margin = "0";
el.append(top, bottom);
return el;