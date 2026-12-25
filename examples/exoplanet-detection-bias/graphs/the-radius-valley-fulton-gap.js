// The radius valley (Fulton gap): how many small transiting planets (period < max_period days) per 0.04-dex radius bin,
// for planets whose radius is known to better than max_rad_err (bars) and for all of them (line, scaled to the same total).
// data: t_valley {bin, r_lo, r_hi, all_transiting, precise, all_share, precise_share}
const rows = Array.isArray(data) ? data : [];
const err = Number(parameters?.max_rad_err ?? 0.1), pmax = parameters?.max_period ?? 100;
const total = d3.sum(rows, d => d.precise);
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 30),
  x: {type: "log", label: "planet radius (Earth radii) →", grid: true, ticks: [0.5, 1, 1.5, 2, 3, 4, 6, 8], tickFormat: String},
  y: {label: "↑ planets per 0.04-dex bin", grid: true},
  marks: [
    Plot.rect([{x1: 1.5, x2: 2.0}], {x1: "x1", x2: "x2", y1: 0, y2: d3.max(rows, d => Math.max(d.precise, d.all_share * total)) * 1.05, fill: "#f59e0b", fillOpacity: 0.08}),
    Plot.text(["radius valley"], {x: 1.73, y: d3.max(rows, d => d.precise) * 1.02, text: d => d, fill: "#f59e0b", fontSize: 11, fontWeight: 600}),
    Plot.rectY(rows, {x1: "r_lo", x2: "r_hi", y: "precise", fill: "#38bdf8", inset: 0.5, tip: true,
      channels: {radius: d => `${d.r_lo}–${d.r_hi} R⊕`, [`radius error < ${(100 * err).toFixed(0)}%`]: "precise", "all transiting": "all_transiting",
                 "share (precise)": d => `${(100 * d.precise_share).toFixed(1)}%`, "share (all)": d => `${(100 * d.all_share).toFixed(1)}%`}}),
    Plot.line(rows, {x: d => Math.sqrt(d.r_lo * d.r_hi), y: d => d.all_share * total, stroke: "currentColor", strokeOpacity: 0.6, strokeWidth: 1.5, curve: "step"}),
    Plot.text(["super-Earths", "sub-Neptunes"], {x: d => d === "super-Earths" ? 1.25 : 2.6, y: d3.max(rows, d => d.precise) * 0.9, text: d => d, fill: "currentColor", fontSize: 10}),
    Plot.ruleY([0]),
  ],
  caption: `${total.toLocaleString("en")} transiting planets with period < ${pmax} d and radius error < ${(100 * err).toFixed(0)}% (bars), of ${d3.sum(rows, d => d.all_transiting).toLocaleString("en")} in the same range (line, rescaled). Change max_rad_err and max_period in Parameters.`,
});