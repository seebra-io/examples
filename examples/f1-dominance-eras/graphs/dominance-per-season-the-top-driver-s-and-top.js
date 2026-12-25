// Dominance per season: the share of the season's races won by its most successful driver (bars, coloured by
// that driver's team) and by its most successful team (dots). Click a bar for the season on Wikipedia.
// data: t_seasons {season, races, winners, winning_teams, top_driver, top_driver_wins, top_driver_share_pct, top_team,
//   top_team_share_pct, hhi_drivers, hhi_teams, effective_winners, effective_teams, pole_to_win_pct, link}
const rows = Array.isArray(data) ? data : [];
const top = [...rows].sort((a, b) => b.top_driver_share_pct - a.top_driver_share_pct).slice(0, 4);
const teams = d3.groupSort(rows, v => -v.length, d => d.top_team.split(" & ")[0]).slice(0, 9);
const team = d => (teams.includes(d.top_team.split(" & ")[0]) ? d.top_team.split(" & ")[0] : "other teams");
const tip = d => `${d.season}: ${d.races} races, ${d.winners} different winners from ${d.winning_teams} teams\n`
  + `top driver ${d.top_driver}: ${d.top_driver_wins} wins (${d.top_driver_share_pct}%)\n`
  + `top team ${d.top_team}: ${d.top_team_share_pct}% of the wins\n`
  + `HHI of wins: drivers ${d.hhi_drivers}, teams ${d.hhi_teams} (≈ ${d.effective_winners} equal winners, ${d.effective_teams} equal teams)\n`
  + `won from pole: ${d.pole_to_win_pct}%\nClick: the season on Wikipedia`;
return plot({
  marginLeft: 50, marginBottom: 36,
  x: {label: "season →", tickFormat: "d", ticks: 16},
  y: {domain: [0, 100], label: "↑ share of the season's races won (%)", grid: true},
  color: {domain: [...teams, "other teams"], scheme: "tableau10"},
  marks: [
    Plot.rectY(rows, {x: "season", interval: 1, y: "top_driver_share_pct", fill: team, inset: 0.5, href: "link", target: "_blank", title: tip, tip: true}),
    Plot.dot(rows, {x: d => d.season + 0.5, y: "top_team_share_pct", r: 2.5, fill: "currentColor", fillOpacity: 0.7}),
    Plot.text(top, {x: d => d.season + 0.5, y: "top_driver_share_pct", text: d => `${d.top_driver.split(" ").slice(-1)[0]} ${d.season}`, dy: -10, fontSize: 10}),
  ],
});