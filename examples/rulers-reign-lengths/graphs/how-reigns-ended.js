// How reigns ended, office by office, as shares of all its reigns: red, killed in office (murdered, executed,
// fell in battle); orange, deposed or abdicated and killed later; blue, left office alive; grey, died in office
// with no manner of death in Wikidata. Offices sorted by the share killed in office. Hover for counts.
// data: t_endings {office, ending, reigns, share, office_total}
const rows = Array.isArray(data) ? data : [];
const endings = ["killed in office", "left office, killed later", "suicide or accident in office", "died in office, natural causes",
  "died in office, manner not recorded", "left office alive", "death date unknown", "still reigning"];
const colors = ["#dc2626", "#f97316", "#a855f7", "#22c55e", "#94a3b8", "#38bdf8", "#52525b", "#facc15"];
const killed = new Map(rows.filter(d => d.ending === "killed in office").map(d => [d.office, d.share]));
const order = [...new Set(rows.map(d => d.office))].sort((a, b) => (killed.get(b) ?? 0) - (killed.get(a) ?? 0));
return plot({
  height: Math.max(400, (fit?.height ?? 500) - 30), marginLeft: 150,
  x: {label: "share of the office's reigns →", tickFormat: "%", grid: true, domain: [0, 1]},
  y: {domain: order, label: null},
  color: {domain: endings, range: colors, legend: true},
  marks: [
    Plot.barX(rows, Plot.stackX({x: "share", y: "office", fill: "ending", order: endings, tip: true,
      channels: {reigns: "reigns", "of the office's": "office_total", share: d => `${(100 * d.share).toFixed(1)}%`}})),
    Plot.text(order, {x: 1, y: d => d, text: d => `${Math.round(100 * (killed.get(d) ?? 0))}% killed`, dx: 4, textAnchor: "start", fontSize: 10}),
  ],
  marginRight: 70,
});