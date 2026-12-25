// Starlink against the other broadband constellations: satellites per inclination and 20-km height band, one dot per occupied cell, sized by count.
// Starlink flies low (fast decay if it fails, short latency); OneWeb, Guowang and Qianfan fly at 1,000–1,200 km, where a dead satellite stays for centuries.
// data: t_compare {constellation, inc_shell, alt_bin20, satellites, median_alt, median_period_min, launches, share_of_constellation}
const rows = Array.isArray(data) ? data : [];
const names = ["Starlink", "OneWeb", "Kuiper (Amazon)", "Guowang (China SatNet)", "Qianfan (Spacesail)"];
return plot({
  height: Math.max(400, (fit?.height ?? 500) - 30), marginLeft: 56,
  x: {label: "height above the equator (km) →", grid: true},
  y: {label: "↑ inclination (°)", grid: true, domain: [25, 100]},
  r: {range: [2, 24]},
  color: {domain: names, range: ["#38bdf8", "#f97316", "#22c55e", "#ef4444", "#a78bfa"], legend: true},
  marks: [
    Plot.rect([{x1: 900, x2: 1300}], {x1: "x1", x2: "x2", y1: 25, y2: 100, fill: "currentColor", fillOpacity: 0.04}),
    Plot.text(["above ~900 km: no natural decay for centuries"], {x: 1100, y: 98, text: d => d, fontSize: 10, fill: "currentColor"}),
    Plot.dot(rows, {x: "median_alt", y: "inc_shell", r: "satellites", fill: "constellation", fillOpacity: 0.55, stroke: "constellation", tip: true,
      channels: {constellation: "constellation", inclination: d => `${d.inc_shell}°`, height: d => `${d.alt_bin20}–${d.alt_bin20 + 20} km`, satellites: "satellites",
                 "share of constellation": d => `${(100 * d.share_of_constellation).toFixed(1)}%`, "orbit (min)": "median_period_min", launches: "launches"}}),
  ],
});