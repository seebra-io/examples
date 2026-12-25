// Why RV finds heavy planets: the star's reflex speed K each planet causes, from its mass, period and the star's mass.
// Transit (top) against radial velocity (bottom), share per 0.2-dex bin; the shaded part of a transit bar is planets whose mass is only estimated from the radius.
// data: t_k_hist {method, bin, planets, mass_estimated, median_mass, k_lo, k_hi, share}
const rows = (Array.isArray(data) ? data : []).map(d => ({...d, est_share: d.share * d.mass_estimated / d.planets}));
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 30), marginTop: 26,
  fy: {label: null, domain: ["Transit", "Radial velocity"]},
  x: {type: "log", label: "star's wobble K (m/s) →", grid: true, tickFormat: "~s"},
  y: {label: "↑ share of the method's planets", tickFormat: ".0%", grid: true},
  marks: [
    Plot.rect([{x1: d3.min(rows, d => d.k_lo), x2: 1}], {x1: "x1", x2: "x2", y1: 0, y2: d3.max(rows, d => d.share), fill: "#ef4444", fillOpacity: 0.06}),
    Plot.ruleX([1], {stroke: "#ef4444", strokeDasharray: "4,3"}),
    Plot.text(["Transit", "Radial velocity"], {fy: d => d, text: d => d, frameAnchor: "top-left", dx: 4, dy: 2, fontWeight: "bold"}),
    Plot.rectY(rows, {fy: "method", x1: "k_lo", x2: "k_hi", y: "share", fill: d => d.method === "Transit" ? "#38bdf8" : "#f97316", inset: 0.5, tip: true,
      channels: {method: "method", K: d => `${d.k_lo}–${d.k_hi} m/s`, planets: "planets", share: d => `${(100 * d.share).toFixed(1)}%`,
                 "mass estimated from radius": "mass_estimated", "median mass (M⊕)": "median_mass"}}),
    Plot.rectY(rows.filter(d => d.mass_estimated > 0), {fy: "method", x1: "k_lo", x2: "k_hi", y: "est_share", fill: "currentColor", fillOpacity: 0.25, inset: 0.5}),
    Plot.text(["K < 1 m/s: hard for any spectrograph"], {fy: () => "Transit", x: d3.min(rows, d => d.k_lo) * 1.2, y: d3.max(rows, d => d.share) * 0.92, text: d => d, fill: "#ef4444", fontSize: 10, textAnchor: "start"}),
    Plot.ruleY([0]),
  ],
});