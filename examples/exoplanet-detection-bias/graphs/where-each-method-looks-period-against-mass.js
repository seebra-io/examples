// Where each method finds planets: orbital period against mass, measured or minimum (M sin i) masses only.
// Masses the archive computed from a radius (a mass–radius relation) are left out: they are a formula, not a detection.
// data[0]: t_mass_period {pl_name, hostname, method, mass_kind, period_d, mass_me, k_ms, p_transit, link}; data[1]: t_guides {period_d, mass_k1, mass_k10}
const [rows, guides] = data;
const colors = {"Transit": "#38bdf8", "Radial velocity": "#f97316", "Microlensing": "#a78bfa", "Imaging": "#22c55e", "Timing and other": "#a1a1aa"};
const methods = Object.keys(colors).filter(m => rows.some(d => d.method === m));
const lines = guides.flatMap(g => [{period_d: g.period_d, mass: g.mass_k1, what: "K = 1 m/s"}, {period_d: g.period_d, mass: g.mass_k10, what: "K = 10 m/s"}]);
return plot({
  height: Math.max(420, (fit?.height ?? 520) - 30), marginLeft: 56,
  x: {type: "log", label: "orbital period (days) →", grid: true, domain: [0.1, 1e6], tickFormat: "~s"},
  y: {type: "log", label: "↑ planet mass (Earth masses; RV: minimum M sin i)", grid: true, domain: [0.1, 3e4], tickFormat: "~s"},
  color: {domain: methods, range: methods.map(m => colors[m]), legend: true},
  marks: [
    // the star's wobble a planet causes around a Sun-like star: below K = 1 m/s even the best spectrographs struggle
    Plot.line(lines, {x: "period_d", y: "mass", z: "what", stroke: "currentColor", strokeOpacity: 0.55, strokeDasharray: "5,4"}),
    Plot.text(lines.filter(d => Math.abs(d.period_d - 3162) < 300), {x: "period_d", y: "mass", text: "what", dy: -8, fill: "currentColor", fontSize: 10}),
    Plot.dot(rows, {x: "period_d", y: "mass_me", fill: d => d.mass_kind === "measured" ? d.method : "none", stroke: "method", r: 2.2, fillOpacity: 0.7, strokeOpacity: 0.8,
      href: "link", target: "_blank", tip: true,
      channels: {planet: "pl_name", method: "method", "mass is": "mass_kind", "P (days)": "period_d", "M (M⊕)": "mass_me",
                 "RV wobble K (m/s)": "k_ms", "chance to transit": d => d.p_transit == null ? "?" : `${(100 * d.p_transit).toFixed(2)}%`, "distance (pc)": "dist_pc", found: "disc_year", by: "disc_facility"}}),
  ],
  caption: `${rows.length.toLocaleString("en")} planets with a period and a measured (filled) or minimum (hollow, M sin i) mass. Dashed: the mass that makes a Sun-like star wobble at 1 and 10 m/s. Click a planet for its system in the NASA Exoplanet Archive.`,
});