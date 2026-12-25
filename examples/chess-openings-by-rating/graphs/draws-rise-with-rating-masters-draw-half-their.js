// Draw rate and games lost on time by rating band (Lichess blitz, 1 Nov 2026), with the masters' draw rate
// (classical, over the board, after 1.e4 and 1.d4 since {{since}}) as the last point. Log scale: 3% and 50% on one chart.
// data[0]: t_bands {band_label, games, white_pct, draw_pct, black_pct, white_score, flag_pct, mean_gap}
// data[1]: t_masters {move1, move2, opening, white, draws, black, avg_rating}
const [bands, masters] = data;
const rows = Array.isArray(bands) ? bands : [];
const m = Array.isArray(masters) ? masters : [];
const mn = d3.sum(m, d => d.white + d.draws + d.black);
const mrow = mn ? {band_label: "Masters (OTB)", games: mn, draw_pct: +(100 * d3.sum(m, d => d.draws) / mn).toFixed(1),
  white_pct: +(100 * d3.sum(m, d => d.white) / mn).toFixed(1), black_pct: +(100 * d3.sum(m, d => d.black) / mn).toFixed(1),
  white_score: +(100 * d3.sum(m, d => d.white + d.draws / 2) / mn).toFixed(1), flag_pct: null} : null;
const all = mrow ? [...rows, mrow] : rows;
const domain = all.map(d => d.band_label);
const long = rows.flatMap(d => [
  {band_label: d.band_label, what: "drawn", v: d.draw_pct, d},
  {band_label: d.band_label, what: "lost on time (flag)", v: d.flag_pct, d},
]);
const tip = d => `${d.band_label}: ${d.games.toLocaleString("en")} games\nWhite won ${d.white_pct}% · drawn ${d.draw_pct}% · Black won ${d.black_pct}%\nWhite's score ${d.white_score}%`
  + (d.flag_pct != null ? `\nended on time: ${d.flag_pct}% · mean rating gap ${d.mean_gap > 0 ? "+" : ""}${d.mean_gap} for White` : `\nmasters database, games since ${parameters?.since ?? "2015"}`);
return plot({
  marginLeft: 56, marginBottom: 44,
  x: {domain, label: "rating band (mean of both players' Lichess blitz ratings) →", tickRotate: -25},
  y: {type: "log", domain: [1.5, 80], label: "↑ share of games (%, log scale)", grid: true, tickFormat: d => d + "%"},
  color: {domain: ["drawn", "lost on time (flag)"], range: ["#38bdf8", "#f97316"]},
  marks: [
    Plot.line(long, {x: "band_label", y: "v", stroke: "what", strokeWidth: 2, marker: "circle"}),
    Plot.dot(long, {x: "band_label", y: "v", fill: "what", r: 4, title: d => `${d.what}: ${d.v}%\n` + tip(d.d), tip: true}),
    mrow ? Plot.dot([mrow], {x: "band_label", y: "draw_pct", r: 7, fill: "#38bdf8", stroke: "currentColor", title: tip, tip: true}) : null,
    mrow ? Plot.text([mrow], {x: "band_label", y: "draw_pct", text: d => `${d.draw_pct}% drawn`, dy: -14}) : null,
    Plot.text(rows.filter(d => d.band_label === "1200–1399" || d.band_label === "2400+"), {x: "band_label", y: "draw_pct", text: d => `${d.draw_pct}%`, dy: 14, fill: "#38bdf8"}),
  ].filter(Boolean),
});