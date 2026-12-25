// Is the breathing deepening? The peak-to-trough amplitude of each complete year as a share of the
// station's first-decade mean (100 = its first ten years), with the least-squares line per station.
// data: amp_rel {station, site, year, amplitude, rel, fit_rel, amp_first10, ppm_per_decade, pct_of_start_per_decade, p_value, peak_month, trough_month}
const rows = Array.isArray(data) ? data : [];
const COLORS = {BRW: "#38bdf8", MLO: "#f97316", GLOBAL: "#a1a1aa", SPO: "#22c55e"};
const MONTHS = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const ends = d3.groups(rows, d => d.station).map(([s, v]) => d3.greatest(v, d => d.year));
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 40),
  marginRight: 150,
  x: {label: "year →", tickFormat: "d", grid: true},
  y: {label: "↑ seasonal amplitude, % of the station's first decade", grid: true},
  color: {legend: true, domain: Object.keys(COLORS), range: Object.values(COLORS)},
  marks: [
    Plot.ruleY([100]),
    Plot.dot(rows, {x: "year", y: "rel", fill: "station", r: 2.5, fillOpacity: 0.7, tip: true,
      channels: {station: "site", year: "year", "amplitude (ppm)": "amplitude", "% of first decade": "rel",
                 peak: d => MONTHS[d.peak_month], trough: d => MONTHS[d.trough_month], "NOAA-detrended amplitude (ppm)": "amplitude_noaa"}}),
    Plot.lineY(rows, {x: "year", y: "fit_rel", z: "station", stroke: "station", strokeWidth: 2}),
    Plot.text(ends, {x: "year", y: "fit_rel", fill: "station", dx: 6, textAnchor: "start",
      text: d => `${d.station} ${d.pct_of_start_per_decade > 0 ? "+" : ""}${d.pct_of_start_per_decade}%/decade (p ${d.p_value < 0.001 ? "< 0.001" : "= " + d.p_value})`}),
  ],
});