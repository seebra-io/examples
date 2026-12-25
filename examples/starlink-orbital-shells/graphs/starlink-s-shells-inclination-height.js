// Starlink's shells: every satellite placed by its inclination (0.5° bins) and its height (10-km bins), height from the mean motion by Kepler's third law.
// A shell is a bright cell: thousands of satellites at one inclination and one height. Hover a cell for its count and the launches that fill it.
// data: t_shells {inc_shell, alt_bin, satellites, share, median_alt, launches, first_launch, last_launch, decaying}
const rows = Array.isArray(data) ? data : [];
const incs = [...new Set(rows.map(d => d.inc_shell))].sort((a, b) => a - b);
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 30), marginLeft: 60,
  x: {label: "height above the equator (km, 10-km bins) →", grid: true, domain: [d3.min(rows, d => d.alt_bin) - 10, d3.max(rows, d => d.alt_bin) + 20]},
  y: {type: "band", domain: incs.slice().reverse(), label: "↑ inclination (°)", tickFormat: d => `${d}°`},
  color: {type: "log", scheme: "viridis", legend: true, label: "satellites per cell"},
  marks: [
    Plot.rect(rows, {x1: "alt_bin", x2: d => d.alt_bin + 10, y: "inc_shell", fill: "satellites", inset: 0.3, tip: true,
      channels: {inclination: d => `${d.inc_shell}°`, height: d => `${d.alt_bin}–${d.alt_bin + 10} km`, satellites: "satellites", "share of Starlink": d => `${(100 * d.share).toFixed(1)}%`,
                 "median height (km)": "median_alt", launches: "launches", "first launch": "first_launch", "last launch": "last_launch", "decaying now": "decaying"}}),
    Plot.text(rows.filter(d => d.satellites >= 300), {x: d => d.alt_bin + 5, y: "inc_shell", text: d => d.satellites.toLocaleString("en"), fill: "white", fontSize: 10, dy: -12}),
    Plot.ruleX([Number(parameters?.decay_km ?? 330)], {stroke: "#ef4444", strokeDasharray: "4,3"}),
  ],
  caption: `${d3.sum(rows, d => d.satellites).toLocaleString("en")} Starlink satellites in CelesTrak's current element sets. Red: decay_km (Parameters), below which falling satellites count as decaying.`,
});