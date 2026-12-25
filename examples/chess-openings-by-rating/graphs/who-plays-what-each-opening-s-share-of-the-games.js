// Which openings each rating band plays: each family's share of the band's games (colour), families ordered by
// their tilt (top: far more common among 2000+ players than below 1200; bottom: the reverse; the number on the right).
// Click a cell to show that opening on the slide "{{opening}} by rating band".
// data: t_pop {family, band, band_label, games, share_pct, white_score, family_games, tilt}
const rows = Array.isArray(data) ? data : [];
const fams = [...new Map(rows.map(d => [d.family, d.tilt])).entries()].sort((a, b) => b[1] - a[1]).map(d => d[0]);
const bands = [...new Map(rows.map(d => [d.band, d.band_label])).entries()].sort((a, b) => a[0] - b[0]).map(d => d[1]);
const tilt = new Map(rows.map(d => [d.family, d.tilt]));
const el = plot({
  marginLeft: 170, marginBottom: 50, marginRight: 56,
  x: {domain: bands, label: "rating band →", tickRotate: -25},
  y: {domain: fams, label: null},
  color: {type: "sqrt", scheme: "YlGnBu", label: "share of the band's games (%)", legend: true},
  marks: [
    Plot.cell(rows, {x: "band_label", y: "family", fill: "share_pct", inset: 0.5, tip: true,
      title: d => `${d.family}, ${d.band_label}: ${d.games.toLocaleString("en")} games, ${d.share_pct}% of the band\nWhite's score ${d.white_score}%\ntilt ${d.tilt > 0 ? "+" : ""}${d.tilt} (log₂ of its share at 2000+ over its share below 1200)\nClick: show it on the opening slide`}),
    Plot.text(rows.filter(d => d.share_pct >= 5), {x: "band_label", y: "family", text: d => d.share_pct.toFixed(0), fontSize: 9, fill: "black"}),
    Plot.text(fams, {x: () => bands[bands.length - 1], y: d => d, text: d => (tilt.get(d) > 0 ? "+" : "") + tilt.get(d), dx: 30, textAnchor: "start", fontSize: 10}),
  ],
});
// a click on a cell picks that opening (sets the board's parameter `opening`)
d3.select(el).selectAll("g[aria-label=cell] rect").style("cursor", "pointer")
  .on("click", (event, i) => { const d = rows[i]; if (d && typeof setParameter === "function") setParameter("opening", d.family); });
return el;