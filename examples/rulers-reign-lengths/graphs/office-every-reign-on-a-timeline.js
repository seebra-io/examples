// The chosen office's reigns in order (parameter office; click a step on the survival slide to change it):
// a bar from accession to the end of the reign, coloured by how it ended. Hover for the ruler; click a bar to
// open the ruler on Wikidata, where the reign's statement, its sources and the ruler's family are.
// data: t_office {n, ruler, start, end, years, ending, manner, end_cause, dynasty, age_at_start, link}
const rows = (Array.isArray(data) ? data : []).filter(d => d.start != null);
const endings = ["killed in office", "left office, killed later", "suicide or accident in office", "died in office, natural causes",
  "died in office, manner not recorded", "left office alive", "death date unknown", "still reigning"];
const colors = ["#dc2626", "#f97316", "#a855f7", "#22c55e", "#94a3b8", "#38bdf8", "#52525b", "#facc15"];
const fmt = y => y == null ? "today" : (y < 0 ? `${Math.round(-y + 1)} BC` : `AD ${Math.floor(y)}`);
const many = rows.length > 70;
const H = Math.max(420, Math.min(many ? 900 : 60 + rows.length * 14, (fit?.height ?? 560) - 30));
return plot({
  height: H, marginLeft: many ? 40 : 170,
  x: {label: "year →", grid: true, tickFormat: d => d < 0 ? `${-d} BC` : `${d}`},
  y: {domain: rows.map(d => d.n), label: null, tickFormat: many ? null : (n => rows.find(d => d.n === n)?.ruler ?? n), axis: many ? null : "left"},
  color: {domain: endings, range: colors, legend: true},
  marks: [
    Plot.barX(rows, {x1: "start", x2: d => d.end ?? (d.start + d.years), y: "n", fill: "ending", insetTop: 1, insetBottom: 1, href: "link", target: "_blank", tip: true,
      channels: {ruler: "ruler", reign: d => `${fmt(d.start)} – ${fmt(d.end)}`, years: "years", ending: "ending", "manner of death": d => d.manner || "not recorded",
                 "end cause (Wikidata)": d => d.end_cause || "–", dynasty: d => d.dynasty || "–", "age at accession": "age_at_start"}}),
  ],
  caption: `${rows.length} reigns of ${parameters?.office ?? "the office"} in Wikidata. Short bars packed together are the crisis years; click a bar for the ruler's Wikidata page.`,
});