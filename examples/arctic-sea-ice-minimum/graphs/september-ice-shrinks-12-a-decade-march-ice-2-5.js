// Annual minimum and maximum extent (5-day means), each hemisphere, with the least-squares lines and
// their change per decade as a share of the 1981-2010 mean.
// data[0]: annual {region, year, min_extent, min_doy, max_extent, max_doy}; data[1]: fits {region, measure, intercept, slope, pct_of_baseline_per_decade, p_value, first_year, last_year}
const [rows, fits] = data;
const dateOf = (year, doy) => doy == null ? null : new Date(Date.UTC(year, 0, doy)).toLocaleDateString("en-GB", {day: "numeric", month: "short", timeZone: "UTC"});
const KIND = {"annual minimum (million km²)": "minimum", "annual maximum (million km²)": "maximum"};
const COLORS = {minimum: "#f97316", maximum: "#38bdf8"};
const long = rows.flatMap(d => [
  {region: d.region, year: d.year, kind: "minimum", v: d.min_extent, date: dateOf(d.year, d.min_doy)},
  {region: d.region, year: d.year, kind: "maximum", v: d.max_extent, date: dateOf(d.year, d.max_doy)}]);
const lines = fits.filter(f => KIND[f.measure]).flatMap(f => [f.first_year, f.last_year].map(y => ({region: f.region, kind: KIND[f.measure], year: y, v: f.intercept + f.slope * y, f})));
const labels = lines.filter(d => d.year === d.f.last_year);
return plot({
  height: Math.max(420, (fit?.height ?? 520) - 40),
  marginRight: 170, marginTop: 24,
  fy: {label: null},
  x: {label: "year →", tickFormat: "d", grid: true},
  y: {label: "↑ extent, 5-day mean (million km²)", grid: true, domain: [0, 21]},
  color: {legend: true, domain: ["minimum", "maximum"], range: [COLORS.minimum, COLORS.maximum]},
  marks: [
    Plot.dot(long, {fy: "region", x: "year", y: "v", fill: "kind", r: 3, tip: true,
      channels: {region: "region", year: "year", "extent (million km²)": "v", on: "date"}}),
    Plot.line(lines, {fy: "region", x: "year", y: "v", z: "kind", stroke: "kind", strokeWidth: 2}),
    Plot.text(labels, {fy: "region", x: "year", y: "v", fill: "kind", dx: 6, textAnchor: "start",
      text: d => `${d.f.pct_of_baseline_per_decade > 0 ? "+" : ""}${d.f.pct_of_baseline_per_decade}%/decade (p ${d.f.p_value < 0.001 ? "< 0.001" : "= " + d.f.p_value})`}),
  ],
});