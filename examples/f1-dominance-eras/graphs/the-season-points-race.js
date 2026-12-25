// The {{season}} points race: cumulative race points of the season's eight top scorers, round by round.
// Hover a point for the race, the result and the gap to the leader; click it for the race on Wikipedia.
// data[0]: t_race {driver_id, rnd, driver, team, race, race_url, points, position, position_text, grid, total, cum_points, leader_points, gap_to_leader}
// data[1]: t_season_hhi {level, leader, leader_points, all_points, leader_share_pct, hhi, effective_n, competitors}
const [raceIn, hhiIn] = data;
const rows = Array.isArray(raceIn) ? raceIn : [];
const hhi = Array.isArray(hhiIn) ? hhiIn : [];
const last = d3.rollups(rows, v => v[v.length - 1], d => d.driver_id).map(d => d[1]);
const order = d3.sort(last, d => -d.cum_points).map(d => d.driver);
const dr = hhi.find(d => String(d.level).startsWith("Drivers"));
return plot({
  marginLeft: 50, marginRight: 110,
  x: {label: "round →", tickFormat: "d"},
  y: {label: "↑ race points so far", grid: true},
  color: {domain: order, scheme: "tableau10"},
  marks: [
    Plot.line(rows, {x: "rnd", y: "cum_points", z: "driver", stroke: "driver", strokeWidth: 2}),
    Plot.dot(rows, {x: "rnd", y: "cum_points", fill: "driver", r: 2.5, href: "race_url", target: "_blank", tip: true,
      title: d => `${d.driver} (${d.team}) after round ${d.rnd}, ${d.race}\nfinished ${d.position_text} from grid ${d.grid}: ${d.points} points\n${d.cum_points} so far, ${d.gap_to_leader === 0 ? "leading" : d.gap_to_leader + " behind the leader"}\nClick: the race on Wikipedia`}),
    Plot.text(last, {x: "rnd", y: "cum_points", text: d => `${d.driver.split(" ").slice(-1)[0]} ${d.cum_points}`, dx: 6, textAnchor: "start", fill: "driver", fontSize: 10}),
    dr ? Plot.text([dr], {frameAnchor: "top-left", dx: 8, dy: 8, textAnchor: "start", fontSize: 11,
      text: d => `Championship: ${d.leader} ${d.leader_points} of ${d.all_points} points (${d.leader_share_pct}%), HHI ${d.hhi} ≈ ${d.effective_n} equal drivers`}) : null,
  ].filter(Boolean),
});