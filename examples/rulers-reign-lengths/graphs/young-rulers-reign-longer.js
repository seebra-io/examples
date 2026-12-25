// Age at accession against reign length, every reign with a known birth date (dots, coloured by how it ended),
// and the median reign per ten-year band of age (orange line). Hover a dot for the ruler; click for Wikidata.
// data[0]: t_reigns, data[1]: t_age {age_band, age_mid, reigns, median_years, share_killed}
const [reigns, bands] = data;
const rows = (reigns || []).filter(d => !d.legendary && d.age_at_start != null && d.age_at_start >= 0 && d.age_at_start < 90);
const endings = ["killed in office", "left office, killed later", "suicide or accident in office", "died in office, natural causes",
  "died in office, manner not recorded", "left office alive", "death date unknown", "still reigning"];
const colors = ["#dc2626", "#f97316", "#a855f7", "#22c55e", "#94a3b8", "#38bdf8", "#52525b", "#facc15"];
return plot({
  height: Math.max(400, (fit?.height ?? 500) - 30),
  x: {label: "age at accession (years) →", grid: true, domain: [0, 90]},
  y: {label: "↑ reign length (years)", grid: true},
  color: {domain: endings, range: colors, legend: true},
  marks: [
    Plot.dot(rows, {x: "age_at_start", y: "years", r: 2.2, fill: "ending", fillOpacity: 0.6, href: "link", target: "_blank", tip: true,
      channels: {ruler: "ruler", office: "office", "age at accession": "age_at_start", years: "years", ending: "ending"}}),
    Plot.line(bands || [], {x: "age_mid", y: "median_years", stroke: "#f97316", strokeWidth: 3}),
    Plot.dot(bands || [], {x: "age_mid", y: "median_years", fill: "#f97316", r: 5, tip: true,
      channels: {"age band": d => `${d.age_band}–${d.age_band + 9}`, reigns: "reigns", "median reign": d => `${d.median_years} y`,
                 "killed in office": d => `${(100 * d.share_killed).toFixed(0)}%`}}),
  ],
});