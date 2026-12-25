// Pole-to-win: the share of each season's races won from grid slot 1 (dots), and by decade (bars).
// data[0]: t_seasons {season, races, pole_wins, pole_to_win_pct, top_driver, link}
// data[1]: t_decades {decade, races, pole_wins, pole_to_win_pct}
const [seasons, decades] = data;
const s = Array.isArray(seasons) ? seasons : [], dec = Array.isArray(decades) ? decades : [];
return plot({
  marginLeft: 50,
  x: {label: "season →", tickFormat: "d"},
  y: {domain: [0, 100], label: "↑ races won from pole position (%)", grid: true},
  marks: [
    Plot.rect(dec, {x1: "decade", x2: d => d.decade + 10, y1: 0, y2: "pole_to_win_pct", fill: "#38bdf8", fillOpacity: 0.2, inset: 1,
      title: d => `${d.decade}s: ${d.pole_wins} of ${d.races} races won from pole (${d.pole_to_win_pct}%)`, tip: true}),
    Plot.text(dec, {x: d => d.decade + 5, y: "pole_to_win_pct", text: d => `${d.pole_to_win_pct}%`, dy: -8, fontSize: 11, fill: "#38bdf8"}),
    Plot.dot(s, {x: d => d.season + 0.5, y: "pole_to_win_pct", r: 3, fill: "currentColor", href: "link", target: "_blank", tip: true,
      title: d => `${d.season}: ${d.pole_wins} of ${d.races} races won from pole (${d.pole_to_win_pct}%)\nClick: the season on Wikipedia`}),
  ],
});