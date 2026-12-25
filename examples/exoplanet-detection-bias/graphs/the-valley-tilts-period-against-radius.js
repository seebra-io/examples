// The valley in the period–radius plane: precise small transiting planets, with the valley's centre as Van Eylen et al. (2018) fitted it (dashed).
// The valley tilts down to longer periods, as photoevaporation and core-powered mass loss predict (planets farther out keep their atmospheres at smaller cores).
// data[0]: t_valley_plane {pl_name, hostname, disc_facility, period_d, radius_re, rel_radius_err, star_teff, mass_me, mass_kind, link}; data[1]: t_guides {period_d, valley_r}
const [rows, guides] = data;
const pmax = Number(parameters?.max_period ?? 100);
const line = guides.filter(g => g.period_d >= 0.3 && g.period_d <= pmax);
return plot({
  height: Math.max(400, (fit?.height ?? 500) - 30), marginLeft: 50,
  x: {type: "log", label: "orbital period (days) →", grid: true, tickFormat: "~s"},
  y: {type: "log", label: "↑ planet radius (Earth radii)", grid: true, ticks: [0.7, 1, 1.5, 2, 3, 4, 6], tickFormat: String},
  color: {type: "linear", scheme: "turbo", domain: [3000, 7000], legend: true, label: "star temperature (K)"},
  marks: [
    Plot.line(line, {x: "period_d", y: "valley_r", stroke: "#f59e0b", strokeWidth: 2, strokeDasharray: "6,4"}),
    Plot.dot(rows, {x: "period_d", y: "radius_re", fill: "star_teff", r: 2.4, fillOpacity: 0.8, href: "link", target: "_blank", tip: true,
      channels: {planet: "pl_name", "P (days)": "period_d", "R (R⊕)": "radius_re", "radius error": d => `${(100 * d.rel_radius_err).toFixed(1)}%`,
                 "star T (K)": "star_teff", "M (M⊕)": "mass_me", "mass is": "mass_kind", by: "disc_facility"}}),
  ],
  caption: `${rows.length.toLocaleString("en")} transiting planets, 0.7–6 R⊕, period < ${pmax} d, radius error below max_rad_err. Dashed: log₁₀ R = −0.09 log₁₀ P + 0.37 (Van Eylen et al. 2018). Click a planet for its system.`,
});