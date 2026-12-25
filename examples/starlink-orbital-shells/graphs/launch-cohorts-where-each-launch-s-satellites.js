// Launch cohorts: every Starlink launch (international designator YYYY-NNN), in launch order, at the median height of its satellites still in orbit
// (bar: 25th–75th percentile). Colour: the cohort's inclination. Old cohorts sink as they are retired; new ones climb from a low insertion orbit.
// data: t_cohorts {order, launch, launch_year, satellites, median_alt, alt_p25, alt_p75, min_alt, median_inc, shell, decaying, link}
const rows = Array.isArray(data) ? data : [];
const shells = ["53°", "43°", "70°", "97.6° (polar, sun-synchronous-like)", "under 40°"];
const firsts = d3.rollups(rows, v => d3.min(v, d => d.order), d => d.launch_year).map(([year, order]) => ({year, order}));
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 30), marginLeft: 56,
  x: {label: "launches in order (first of each year marked) →", ticks: firsts.map(f => f.order), tickFormat: o => firsts.find(f => f.order === o)?.year ?? ""},
  y: {label: "↑ height of the cohort's satellites (km)", grid: true},
  color: {domain: shells, range: ["#38bdf8", "#f97316", "#a78bfa", "#22c55e", "#ef4444"], legend: true},
  marks: [
    Plot.ruleY([Number(parameters?.decay_km ?? 330)], {stroke: "#ef4444", strokeDasharray: "4,3"}),
    Plot.ruleX(rows, {x: "order", y1: "alt_p25", y2: "alt_p75", stroke: "shell", strokeOpacity: 0.5}),
    Plot.dot(rows, {x: "order", y: "median_alt", fill: "shell", r: d => Math.sqrt(d.satellites) / 1.6, fillOpacity: 0.85, href: "link", target: "_blank", tip: true,
      channels: {launch: "launch", "satellites still in orbit": "satellites", "median height (km)": "median_alt", "25–75%": d => `${d.alt_p25}–${d.alt_p75} km`,
                 "lowest (km)": "min_alt", inclination: d => `${d.median_inc}°`, "decaying now": "decaying"}}),
  ],
  caption: `${rows.length} launches with satellites still in orbit. Dot size: satellites left from that launch. Click a launch for its objects in CelesTrak's SATCAT (launch date, decays).`,
});