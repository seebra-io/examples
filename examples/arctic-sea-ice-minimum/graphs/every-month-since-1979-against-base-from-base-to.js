// The anomaly of every month since 1979 against the {{base_from}}-{{base_to}} mean for the same days:
// years down, months across, one panel per hemisphere. Hover a cell for the month's extent, the baseline and the anomaly.
// data: monthly {region, year, month, days, extent, clim, anomaly, anomaly_pct}
const rows = Array.isArray(data) ? data : [];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const lim = Math.max(1, d3.quantile(rows.map(d => Math.abs(d.anomaly)), 0.99));
return plot({
  height: Math.max(560, (fit?.height ?? 640) - 30),
  marginTop: 24, marginLeft: 44,
  fx: {label: null},
  x: {label: null, domain: d3.range(1, 13), tickFormat: m => MONTHS[m - 1]},
  y: {label: null, reverse: true, tickFormat: "d", ticks: d3.range(1980, 2030, 5)},
  color: {type: "diverging", scheme: "RdBu", domain: [-lim, lim], legend: true, label: "anomaly (million km²)"},
  marks: [
    Plot.cell(rows, {fx: "region", x: "month", y: "year", fill: "anomaly", inset: 0.3, tip: true,
      channels: {region: "region", month: d => `${MONTHS[d.month - 1]} ${d.year}`, "extent (million km²)": "extent",
                 "baseline (million km²)": "clim", "anomaly (million km²)": "anomaly", "anomaly (%)": "anomaly_pct", days: "days"}}),
  ],
});