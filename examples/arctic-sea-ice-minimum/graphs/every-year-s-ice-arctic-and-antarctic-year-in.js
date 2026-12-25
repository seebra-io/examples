// Every year's seasonal cycle of sea-ice extent (weekly means), Arctic and Antarctic, coloured by year;
// the year in parameter `year` in red and each hemisphere's record-low year in black.
// data: cycle {region, year, week, doy, extent, days}
const rows = Array.isArray(data) ? data : [];
const YEAR = +"{{year}}";
const RECORD = {Arctic: 2012, Antarctic: 2023};
const MONTH_START = [1, 32, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dateOf = doy => { const i = d3.bisectRight(MONTH_START, doy) - 1; return `${MONTHS[i]} ${Math.round(doy - MONTH_START[i] + 1)}`; };
const other = rows.filter(d => d.year !== YEAR && d.year !== RECORD[d.region]);
const hi = rows.filter(d => d.year === YEAR || d.year === RECORD[d.region]);
return plot({
  height: Math.max(420, (fit?.height ?? 520) - 40),
  marginTop: 24,
  fy: {label: null},
  x: {label: null, ticks: MONTH_START, tickFormat: d => MONTHS[MONTH_START.indexOf(d)], domain: [1, 366]},
  y: {label: "↑ sea-ice extent (million km²)", grid: true},
  color: {type: "sequential", scheme: "blues", domain: [1979, 2026], legend: true, label: "year", tickFormat: "d"},
  marks: [
    Plot.lineY(other, {fy: "region", x: "doy", y: "extent", z: "year", stroke: "year", strokeWidth: 0.8, strokeOpacity: 0.7}),
    Plot.lineY(hi, {fy: "region", x: "doy", y: "extent", z: "year", stroke: d => d.year === YEAR ? "#dc2626" : "currentColor", strokeWidth: 2.2}),
    Plot.text(hi.filter(d => d.week === 20), {fy: "region", x: "doy", y: "extent", text: d => String(d.year), dy: -8, fill: d => d.year === YEAR ? "#dc2626" : "currentColor", fontWeight: "bold"}),
    Plot.tip(rows, Plot.pointer({fy: "region", x: "doy", y: "extent", channels: {region: "region", year: "year", week: d => `around ${dateOf(d.doy)}`, "extent (million km²)": "extent"}})),
  ],
});