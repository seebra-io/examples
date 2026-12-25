// Kaplan–Meier survival of a reign: the share of reigns still running t years after accession, per office.
// Reigns still running today are censored, not ended. The chosen office (parameter office) is drawn bold.
// Hover a step for the numbers at risk; click it to choose that office for the timeline slide.
// data[0]: t_km {office, t, surv, at_risk, ends, killed, total}
const rows = Array.isArray(data) ? data : [];
const chosen = parameters?.office ?? "";
const start = [...new Set(rows.map(d => d.office))].map(o => ({office: o, t: 0, surv: 1}));
const lines = [...start, ...rows].filter(d => d.t <= 60).sort((a, b) => a.office.localeCompare(b.office) || a.t - b.t);
const pts = rows.filter(d => d.t <= 60);
const el = plot({
  height: Math.max(420, (fit?.height ?? 520) - 30), marginRight: 130,
  x: {label: "years since accession →", grid: true, domain: [0, 60]},
  y: {label: "↑ share of reigns still running (Kaplan–Meier)", grid: true, domain: [0, 1], tickFormat: "%"},
  color: {legend: false, scheme: "tableau10"},
  marks: [
    Plot.ruleY([0.5], {stroke: "currentColor", strokeOpacity: 0.4, strokeDasharray: "4,3"}),
    Plot.line(lines, {x: "t", y: "surv", z: "office", stroke: "office", curve: "step-after",
      strokeWidth: d => d.office === chosen ? 3.5 : 1.3, strokeOpacity: d => d.office === chosen || !chosen ? 1 : 0.55}),
    Plot.text(lines, Plot.selectLast({x: "t", y: "surv", z: "office", text: "office", fill: "office", dx: 4, textAnchor: "start", fontSize: 10})),
    Plot.dot(pts, {x: "t", y: "surv", fill: "office", r: 2, tip: true,
      channels: {office: "office", "years": "t", "still running": d => `${(100 * d.surv).toFixed(1)}%`, "reigns at risk": "at_risk", "ended at this length": "ends",
                 "of them killed": "killed", "reigns in the office": "total"}}),
  ],
  caption: `Dashed: half the reigns have ended (the median). Bold: ${chosen || "no office chosen"}; click a step to choose another office for the timeline.`,
});
// only the dots choose: their __data__ is the index into pts
el.addEventListener("click", (e) => { const d = e.target?.__data__; const r = e.target?.tagName === "circle" && typeof d === "number" ? pts[d] : null; if (r) setParameter("office", r.office); });
el.style.cursor = "pointer";
return el;