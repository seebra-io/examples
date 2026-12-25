// Retirement by launch year: Starlink satellites still in orbit per launch year, and how many of them are decaying now (below decay_km and falling).
// data: t_decay_years {launch_year, in_orbit, decaying, raising, decaying_share, median_alt}
const rows = Array.isArray(data) ? data : [];
const long = rows.flatMap(d => [{year: d.launch_year, what: "on orbit, not decaying", n: d.in_orbit - d.decaying, ...d}, {year: d.launch_year, what: "decaying now", n: d.decaying, ...d}]);
return plot({
  height: Math.max(340, (fit?.height ?? 420) - 30), marginLeft: 56,
  fx: {label: "launch year →", tickFormat: "d"},
  x: {axis: null, domain: ["on orbit, not decaying", "decaying now"]},
  y: {type: "log", label: "↑ satellites (log)", grid: true, domain: [1, 5000], tickFormat: "~s"},
  color: {domain: ["on orbit, not decaying", "decaying now"], range: ["#38bdf8", "#ef4444"], legend: true},
  marks: [
    Plot.barY(long.filter(d => d.n > 0), {fx: "year", x: "what", y1: 1, y2: "n", fill: "what", tip: true,
      channels: {"launch year": "year", satellites: "n", "in orbit": "in_orbit", "decaying share": d => `${(100 * d.decaying_share).toFixed(1)}%`, "median height (km)": "median_alt", "rising now": "raising"}}),
  ],
});