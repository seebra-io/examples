// OFAC's rhythm: how often it updates its lists, month by month. Each
// publication can add, change or remove many entries. 2024 and 2025 are
// from OFAC's history as of 2 December 2026; the year in parameter `year`
// is read live (sanctionslistservice.ofac.treas.gov/changes/history/<year>),
// so this month's bar grows as OFAC publishes. Watch that query to hear of
// each new update (Watch → Discover → this board's queries).
const [facts, live] = Array.isArray(data) ? data : [data, null];
const year = String(parameters?.year ?? "");
const liveRows = (Array.isArray(live) ? live : []).map(p => ({id: p.publicationID, published: String(p.datePublished).slice(0, 19)}));
const kept = (facts?.ofac_publications ?? []).filter(p => !(liveRows.length && p.published.startsWith(year)));
const all = [...kept.map(p => ({...p, from: "OFAC history (2 Dec 2026)"})), ...liveRows.map(p => ({...p, from: `Live: ${year}`}))];
const months = d3.rollups(all, v => ({n: v.length, from: v[0].from, last: d3.max(v, d => d.published)}), d => d.published.slice(0, 7))
  .map(([m, v]) => ({date: new Date(m + "-01"), month: m, ...v}));
return Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(300, Math.min((fit?.height ?? 440) - 10, 440)),
  marginLeft: 44, style: {background: "transparent", color: "currentColor", fontSize: "12px"},
  y: {label: "↑ OFAC list updates that month", grid: true}, x: {label: null},
  color: {legend: true, domain: ["OFAC history (2 Dec 2026)", `Live: ${year}`], range: ["#8a8f98", "#e45756"]},
  marks: [
    Plot.rectY(months, {x1: d => d.date, x2: d => d3.utcMonth.offset(d.date, 1), y: "n", fill: "from", inset: 1, tip: true,
      title: d => `${d.month}: ${d.n} update${d.n === 1 ? "" : "s"}\nlast ${d.last.replace("T", " ")} (US Eastern)\n${d.from}`}),
    Plot.ruleY([0]),
  ],
});