// Discoveries per year, by the facility that found them. Kepler's two spikes are statistical validations of whole catalogues of candidates at once
// (2014: Rowe et al., Lissauer et al.; 2016: Morton et al.), not two good years at the telescope.
// data: t_by_year {disc_year, facility, planets, share_of_year, year_total, median_period_d, median_radius_re}
const rows = Array.isArray(data) ? data : [];
const order = ["Kepler", "K2", "TESS", "Other transit surveys (WASP, HAT, KELT, CoRoT…)", "RV spectrographs", "Microlensing (KMTNet, OGLE, MOA)", "Other (imaging, timing, other telescopes)"];
const range = ["#38bdf8", "#0ea5e9", "#2563eb", "#7dd3fc", "#f97316", "#a78bfa", "#a1a1aa"];
const totals = d3.rollups(rows, v => d3.sum(v, d => d.planets), d => d.disc_year).map(([disc_year, n]) => ({disc_year, n}));
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 30), marginLeft: 50,
  x: {label: "discovery year →", tickFormat: "d", interval: 1, ticks: d3.range(1992, 2027, 2)},
  y: {label: "↑ planets discovered", grid: true},
  color: {domain: order, range, legend: true},
  marks: [
    Plot.barY(rows, Plot.stackY({x: "disc_year", y: "planets", fill: "facility", order, tip: true,
      channels: {year: "disc_year", facility: "facility", planets: "planets", "share of the year": d => `${(100 * d.share_of_year).toFixed(0)}%`,
                 "year total": "year_total", "median period (d)": "median_period_d", "median radius (R⊕)": "median_radius_re"}})),
    Plot.text(totals.filter(t => t.n > 500), {x: "disc_year", y: "n", text: d => `${d.n.toLocaleString("en")}`, dy: -8, fill: "currentColor", fontSize: 10}),
    Plot.ruleY([0]),
  ],
});