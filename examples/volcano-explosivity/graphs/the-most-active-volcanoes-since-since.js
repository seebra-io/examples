// The most active volcanoes: confirmed eruptions since `since` (each eruption counted once, however long it lasted),
// coloured by the largest VEI among them. Hover for the record; click a bar for its GVP page.
const rows = (Array.isArray(data) ? data : []).filter(d => d.rank <= 25);
const since = parameters?.since ?? "1900";
const VEI = ["0", "1", "2", "3", "4", "5", "6", "7", "unknown"];
const COLORS = ["#fde68a", "#fcd34d", "#fb923c", "#f97316", "#ef4444", "#dc2626", "#b91c1c", "#7f1d1d", "#a1a1aa"];
const el = plot({
  height: Math.max(420, (fit?.height ?? 520) - 30), marginLeft: 190,
  x: {label: `confirmed eruptions since ${since} →`, grid: true},
  y: {domain: rows.map(d => `${d.volcano} (${d.country})`), label: null},
  color: {domain: VEI, range: COLORS, legend: true, label: "largest VEI"},
  marks: [
    Plot.barX(rows, {y: d => `${d.volcano} (${d.country})`, x: "eruptions", fill: d => d.largest_vei == null ? "unknown" : String(d.largest_vei),
      href: "url", target: "_blank", tip: true,
      channels: {rank: "rank", type: "volcano_type", "elevation (m)": "elevation_m", first: "first_year", last: "last_year", "VEI known for": "vei_known", setting: "tectonic"}}),
    Plot.text(rows, {y: d => `${d.volcano} (${d.country})`, x: "eruptions", text: d => d.eruptions, dx: 4, textAnchor: "start", fontSize: 10}),
  ],
});
return el;