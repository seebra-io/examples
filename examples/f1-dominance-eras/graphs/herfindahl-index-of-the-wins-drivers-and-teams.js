// How concentrated the wins were: the Herfindahl-Hirschman index (sum of squared shares of the season's wins, ×10,000)
// for drivers and for teams, on a log scale, with the "effective number" of equal winners on the right-hand axis
// (1/HHI). 10,000 = one winner took every race.
// data: t_seasons {season, hhi_drivers, hhi_teams, effective_winners, effective_teams, winners, winning_teams, top_driver, top_team, link}
const rows = Array.isArray(data) ? data : [];
const long = rows.flatMap(d => [
  {season: d.season, who: "drivers", hhi: d.hhi_drivers, eff: d.effective_winners, n: d.winners, top: d.top_driver, d},
  {season: d.season, who: "teams", hhi: d.hhi_teams, eff: d.effective_teams, n: d.winning_teams, top: d.top_team, d},
]);
const ext = [...long].filter(d => d.who === "teams").sort((a, b) => b.hhi - a.hhi);
const marks = [ext[0], ext[1], ext[ext.length - 1]].filter(Boolean);
return plot({
  marginLeft: 56, marginRight: 60,
  x: {label: "season →", tickFormat: "d"},
  y: {type: "log", domain: [800, 10000], label: "↑ HHI of the season's wins (log)", grid: true,
      ticks: [1000, 2000, 3000, 5000, 10000], tickFormat: d => `${d} (${(10000 / d).toFixed(1)})`},
  color: {domain: ["drivers", "teams"], range: ["#38bdf8", "#f97316"]},
  marks: [
    Plot.ruleY([2500], {stroke: "currentColor", strokeOpacity: 0.3, strokeDasharray: "4,3"}),
    Plot.text([2500], {x: 1950, y: d => d, text: () => "2,500: 'highly concentrated' in antitrust", textAnchor: "start", dy: -6, fontSize: 10, fillOpacity: 0.7}),
    Plot.line(long, {x: "season", y: "hhi", stroke: "who", strokeWidth: 1.5}),
    Plot.dot(long, {x: "season", y: "hhi", fill: "who", r: 2.5, href: d => d.d.link, target: "_blank", tip: true,
      title: d => `${d.season}, ${d.who}: HHI ${d.hhi} ≈ ${d.eff} equal winners (${d.n} actually won)\nmost wins: ${d.top}`}),
    Plot.text(marks, {x: "season", y: "hhi", text: d => `${d.top} ${d.season}`, dy: d => (d.hhi > 5000 ? -10 : 12), fontSize: 10}),
  ],
});