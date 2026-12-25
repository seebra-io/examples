// Every reign as a dot: its length in years, one row per office, offices sorted by their median reign
// (the orange tick). Colour: how the reign ended. Legendary emperors of Japan (before 539) are left out.
// Hover a dot for the ruler, dates and ending; click it to open the ruler on Wikidata.
// data[0]: t_reigns, data[1]: t_summary
const [reigns, summary] = data;
const order = (summary || []).map(d => d.office);
const rows = (reigns || []).filter(d => !d.legendary);
const endings = ["killed in office", "left office, killed later", "suicide or accident in office", "died in office, natural causes",
  "died in office, manner not recorded", "left office alive", "death date unknown", "still reigning"];
const colors = ["#dc2626", "#f97316", "#a855f7", "#22c55e", "#94a3b8", "#38bdf8", "#52525b", "#facc15"];
// a fixed jitter per ruler, so dots don't sit on one line
const jit = d => { let h = 0; for (const c of d.ruler + d.start) h = (h * 31 + c.charCodeAt(0)) % 1000; return (h / 1000 - 0.5) * 0.7; };
const fmt = y => y == null ? "?" : (y < 0 ? `${Math.round(-y + 1)} BC` : `AD ${Math.floor(y)}`);
return plot({
  height: Math.max(420, (fit?.height ?? 520) - 30), marginLeft: 150,
  x: {type: "sqrt", label: "reign length in years (square-root scale) →", grid: true, ticks: [0, 1, 2, 5, 10, 20, 30, 40, 60]},
  y: {domain: order, label: null},
  color: {domain: endings, range: colors, legend: true},
  marks: [
    Plot.dot(rows, {x: "years", y: "office", dy: d => jit(d) * 22, r: 2.6, fill: "ending", fillOpacity: 0.8, href: "link", target: "_blank", tip: true,
      channels: {ruler: "ruler", reign: d => `${fmt(d.start)} – ${d.current ? "today" : fmt(d.end)}`, years: "years", ending: "ending",
                 "manner of death": d => d.manner || "not recorded", dynasty: d => d.dynasty || "–", "age at accession": "age_at_start"}}),
    Plot.tickX(summary || [], {x: "median_years", y: "office", stroke: "#f97316", strokeWidth: 3}),
    Plot.text(summary || [], {x: "median_years", y: "office", text: d => `median ${d.median_years} y`, dy: -13, fontSize: 10, fill: "#f97316"}),
  ],
});