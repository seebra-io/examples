// Why transits find short periods: the share of each method's planets per period bin (0.25 dex), with the geometric chance
// that a planet around a Sun-like star transits at all, R★/a (dashed). Both are fractions, so they share the axis.
// data[0]: t_period_hist {method, bin, planets, share, in_method, p_lo, p_hi, median_p_transit}; data[1]: t_guides {period_d, p_transit_sun}
const [rows, guides] = data;
const colors = {"Transit": "#38bdf8", "Radial velocity": "#f97316", "Microlensing": "#a78bfa", "Imaging": "#22c55e", "Timing and other": "#a1a1aa"};
const methods = Object.keys(colors).filter(m => rows.some(d => d.method === m));
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 30),
  x: {type: "log", label: "orbital period (days) →", grid: true, domain: [0.1, 1e6], tickFormat: "~s"},
  y: {label: "↑ share of the method's planets per bin · chance to transit", grid: true, tickFormat: ".0%"},
  color: {domain: methods, range: methods.map(m => colors[m]), legend: true},
  marks: [
    Plot.line(guides, {x: "period_d", y: "p_transit_sun", stroke: "currentColor", strokeDasharray: "5,4", strokeOpacity: 0.7}),
    Plot.text(guides.filter(g => Math.abs(g.log_p) < 1e-9), {x: "period_d", y: "p_transit_sun", text: () => "chance a Sun-like star's planet transits (R★/a)", dx: 6, textAnchor: "start", fill: "currentColor", fontSize: 10}),
    Plot.line(rows, {x: d => Math.sqrt(d.p_lo * d.p_hi), y: "share", stroke: "method", strokeWidth: 2, curve: "step"}),
    Plot.dot(rows, {x: d => Math.sqrt(d.p_lo * d.p_hi), y: "share", fill: "method", r: 3, tip: true,
      channels: {method: "method", period: d => `${d.p_lo}–${d.p_hi} d`, planets: "planets", "of the method's": "in_method", share: d => `${(100 * d.share).toFixed(1)}%`,
                 "median chance to transit": d => d.median_p_transit == null ? "?" : `${(100 * d.median_p_transit).toFixed(2)}%`}}),
    Plot.ruleY([0]),
  ],
});