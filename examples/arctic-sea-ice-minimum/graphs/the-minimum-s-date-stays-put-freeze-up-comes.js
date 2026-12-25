// When the extremes fall: the day of the minimum, of the maximum and of freeze-up (the first day after the
// minimum back at {{freeze_at}} million km²), each year, with least-squares lines.
// data[0]: annual {region, year, min_doy, max_doy, freeze_doy}; data[1]: fits
const [rows, fits] = data;
const MONTH_START = [1, 32, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dateOf = (year, doy) => doy == null ? null : new Date(Date.UTC(year, 0, doy)).toLocaleDateString("en-GB", {day: "numeric", month: "short", timeZone: "UTC"});
const KIND = {"day of the minimum": "minimum", "day of the maximum": "maximum", "freeze-up day (back at the threshold)": "freeze-up"};
const COLORS = {minimum: "#f97316", maximum: "#38bdf8", "freeze-up": "#a855f7"};
const long = rows.flatMap(d => [
  {region: d.region, year: d.year, kind: "minimum", doy: d.min_doy, date: dateOf(d.year, d.min_doy)},
  {region: d.region, year: d.year, kind: "maximum", doy: d.max_doy, date: dateOf(d.year, d.max_doy)},
  {region: d.region, year: d.year, kind: "freeze-up", doy: d.freeze_doy, date: dateOf(d.year, d.freeze_doy)}]).filter(d => d.doy != null);
const lines = fits.filter(f => KIND[f.measure]).flatMap(f => [f.first_year, f.last_year].map(y => ({region: f.region, kind: KIND[f.measure], year: y, doy: f.intercept + f.slope * y, f})));
const labels = lines.filter(d => d.year === d.f.last_year);
return plot({
  height: Math.max(440, (fit?.height ?? 540) - 40),
  marginRight: 190, marginTop: 24,
  fy: {label: null},
  x: {label: "year →", tickFormat: "d", grid: true},
  y: {label: "↑ date", ticks: MONTH_START, tickFormat: d => MONTHS[MONTH_START.indexOf(d)], domain: [1, 366], grid: true},
  color: {legend: true, domain: Object.keys(COLORS), range: Object.values(COLORS)},
  marks: [
    Plot.dot(long, {fy: "region", x: "year", y: "doy", fill: "kind", r: 2.6, tip: true,
      channels: {region: "region", year: "year", what: "kind", date: "date", "day of year": "doy"}}),
    Plot.line(lines, {fy: "region", x: "year", y: "doy", z: "kind", stroke: "kind", strokeWidth: 2}),
    Plot.text(labels, {fy: "region", x: "year", y: "doy", fill: "kind", dx: 6, textAnchor: "start",
      text: d => `${d.kind}: ${d.f.per_decade > 0 ? "+" : ""}${d.f.per_decade.toFixed(1)} days/decade (p ${d.f.p_value < 0.001 ? "< 0.001" : "= " + d.f.p_value})`}),
  ],
});