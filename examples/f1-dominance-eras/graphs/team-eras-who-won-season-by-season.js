// Team eras: each team's share of the season's race wins (colour), for the 15 teams with 10 or more wins since 1950,
// ordered by career wins. Read a row for a team's eras, a column for who shared a season. Click a cell for the team.
// data: t_eras {season, team, team_url, wins, races, win_share_pct, career_wins, first_win, last_win, seasons_with_wins}
const rows = Array.isArray(data) ? data : [];
const teams = [...new Map(rows.map(d => [d.team, d.career_wins])).entries()].sort((a, b) => b[1] - a[1]).map(d => d[0]);
const career = new Map(rows.map(d => [d.team, d]));
return plot({
  marginLeft: 120, marginRight: 50,
  x: {label: "season →", tickFormat: "d", domain: [1950, d3.max(rows, d => d.season) + 1]},
  y: {domain: teams, label: null, tickFormat: t => `${t} (${career.get(t).career_wins})`},
  color: {type: "sqrt", scheme: "OrRd", domain: [0, 100], label: "share of the season's wins (%)", legend: true},
  marks: [
    Plot.rect(rows, {x1: "season", x2: d => d.season + 1, y: "team", fill: "win_share_pct", inset: 0.3,
      href: "team_url", target: "_blank", tip: true,
      title: d => `${d.team}, ${d.season}: ${d.wins} of ${d.races} races (${d.win_share_pct}%)\n${d.career_wins} wins in all, ${d.first_win}–${d.last_win}, in ${d.seasons_with_wins} seasons\nClick: the team on Wikipedia`}),
  ],
});