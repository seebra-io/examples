// Every country-year since 2010: estimated immune share (x) against reported cases per million (y,
// symlog: 0 sits on the axis). Green: the herd-immunity band. Orange steps: the median per immunity band
// (t_bands). The chosen country's path is drawn in black, year by year. Hover a dot for the record; click
// it for WHO's country page.
const [pts, bands] = data;
const country = String(parameters?.country ?? "");
const lo = pts[0]?.herd_low ?? 91.7, hi = pts[0]?.herd_high ?? 94.4;
const mine = pts.filter(d => d.country === country).sort((a, b) => a.year - b.year);
const regions = ["Africa", "Americas", "Eastern Mediterranean", "Europe", "South-East Asia", "Western Pacific"];
return Plot.plot({
  width: Math.max(560, fit?.width ?? 900), height: Math.max(380, (fit?.height ?? 520) - 10),
  marginLeft: 60, style: {background: "transparent", color: "currentColor", fontSize: "12px"},
  x: {domain: [10, 100], label: "estimated immune share of the birth cohort (%) →", grid: true},
  y: {type: "symlog", constant: 1, label: "↑ reported cases per million (symlog)", grid: true, ticks: [0, 1, 10, 100, 1000, 5000], tickFormat: d3.format(",")},
  color: {legend: true, domain: regions, range: ["#c9a227", "#4c9be8", "#e45756", "#3fb68b", "#b07cd8", "#f59e0b"]},
  marks: [
    Plot.rectX([0], {x1: lo, x2: hi, fill: "#22c55e", fillOpacity: 0.25}),
    Plot.text([`herd-immunity band ${lo}–${hi}%`], {x: lo, frameAnchor: "top", dy: 4, textAnchor: "end", dx: -4, fill: "#16a34a"}),
    Plot.dot(pts, {x: "immune", y: "per_million", fill: "region", r: 2.2, fillOpacity: 0.55, href: "who_page", target: "_blank", tip: true,
      title: d => `${d.country} ${d.year} (${d.region})\n${d.cases.toLocaleString("en")} cases, ${d.per_million.toLocaleString("en")} per million\nMCV1 ${d.mcv1}% · MCV2 ${d.mcv2 ?? "–"}% · immune ≈ ${d.immune}%\n${d.immune >= lo ? "at or above" : (lo - d.immune).toFixed(1) + " points below"} the threshold (${lo}%)`}),
    Plot.line(bands, {x: d => d.immune_min, y: "median_per_million", curve: "step-after", stroke: "#f97316", strokeWidth: 2.5}),
    Plot.dot(bands, {x: d => (d.immune_min + d.immune_max) / 2, y: "median_per_million", fill: "#f97316", r: 5, tip: true,
      title: d => `${d.band.slice(3)}: ${d.country_years} country-years\nmedian ${d.median_per_million} per million; pooled ${d.pooled_per_million} per million (${d.cases.toLocaleString("en")} cases)`}),
    Plot.line(mine, {x: "immune", y: "per_million", stroke: "currentColor", strokeWidth: 1.5, marker: "arrow"}),
    Plot.text(mine.filter((d, i) => i === 0 || i === mine.length - 1), {x: "immune", y: "per_million", text: d => `${d.country === "Democratic Republic of the Congo" ? "DR Congo" : d.country} ${d.year}`, dy: -9, fontWeight: "bold"}),
  ],
});