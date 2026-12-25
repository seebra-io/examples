// Countries below the threshold now: each one's estimated immune share in the base year (hollow) and in
// the latest year (filled), the 30 largest falls. Red: slipped below the band's lower end since the base
// year; grey: already below it. Click a row for WHO's country page.
const rows = Array.isArray(data) ? data : [];
const lo = rows[0]?.herd_low ?? 91.7;
const base = String(parameters?.base_year ?? "2019");
const order = rows.map(d => d.country);
const n = s => rows.find(d => d.status === s)?.n_status ?? 0;
const color = {domain: ["slipped below", "already below"], range: ["#e45756", "#8a8f98"]};
const tip = d => `${d.country} (${d.region})\nimmune ≈ ${d.immune_base}% in ${base} → ${d.immune_now}% in ${d.last_year} (${d.change} points)`
  + `\nMCV1 ${d.mcv1_base}% → ${d.mcv1_now}% · MCV2 ${d.mcv2_base ?? "–"}% → ${d.mcv2_now ?? "–"}%`
  + `\ncases ${d.cases_base ?? "–"} → ${d.cases_now ?? "not reported"}${d.per_million_now == null ? "" : ` (${d.per_million_now} per million)`}\n${d.status}`;
return Plot.plot({
  width: Math.max(560, fit?.width ?? 900), height: Math.max(420, Math.min((fit?.height ?? 640) - 10, 60 + 19 * order.length)),
  marginLeft: 200, style: {background: "transparent", color: "currentColor", fontSize: "12px"},
  x: {domain: [0, 100], label: `estimated immune share (%): ${base} (hollow) → latest (filled) →`, grid: true},
  y: {domain: order, label: null, tickFormat: s => s.length > 30 ? s.slice(0, 29) + "…" : s},
  color: {...color, legend: true, tickFormat: s => `${s} (${n(s)} countries)`},
  marks: [
    Plot.ruleX([lo], {stroke: "#16a34a", strokeDasharray: "4,3"}),
    Plot.link(rows, {y1: "country", y2: "country", x1: "immune_base", x2: "immune_now", stroke: "status", strokeOpacity: 0.6, markerEnd: "arrow"}),
    Plot.dot(rows, {y: "country", x: "immune_base", stroke: "status", r: 4}),
    Plot.dot(rows, {y: "country", x: "immune_now", fill: "status", r: 4.5, href: "who_page", target: "_blank", tip: true, title: tip}),
  ],
});