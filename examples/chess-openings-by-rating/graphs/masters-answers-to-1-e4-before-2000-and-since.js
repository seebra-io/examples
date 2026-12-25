// How masters answer 1.e4, then and now: each reply's share of the masters' 1.e4 games before 2000 (grey) and since
// {{since}} (orange), with the draw rate in the hover. A reply that grew is a fashion, or a fix: the Berlin and the
// Petrov made 1...e5 a drawing weapon at the top.
// data: t_shift {reply, opening, old_games, new_games, old_share, new_share, change, old_draw, new_draw, old_score, new_score, avg_rating}
const rows = Array.isArray(data) ? data : [];
const order = [...rows].sort((a, b) => b.new_share - a.new_share).map(d => d.reply);
const since = parameters?.since ?? "2015";
const long = rows.flatMap(d => [
  {reply: d.reply, era: "before 2000", share: d.old_share, games: d.old_games, draw: d.old_draw, score: d.old_score, d},
  {reply: d.reply, era: `since ${since}`, share: d.new_share, games: d.new_games, draw: d.new_draw, score: d.new_score, d},
]);
const label = r => { const d = rows.find(x => x.reply === r); return `1...${r}  ${d?.opening ?? ""}`; };
return plot({
  marginLeft: 210, marginRight: 60,
  x: {label: "share of the masters' 1.e4 games (%) →", grid: true},
  y: {domain: order, label: null, tickFormat: label},
  color: {domain: ["before 2000", `since ${since}`], range: ["#a1a1aa", "#f97316"]},
  marks: [
    Plot.link(rows, {y1: "reply", y2: "reply", x1: "old_share", x2: "new_share", stroke: "currentColor", strokeOpacity: 0.35, markerEnd: "arrow"}),
    Plot.dot(long, {x: "share", y: "reply", fill: "era", r: 5, tip: true,
      title: d => `1.e4 ${d.reply} (${d.d.opening ?? ""}), masters ${d.era}\n${d.games.toLocaleString("en")} games, ${d.share}% of 1.e4 games\n${d.draw}% drawn, White scored ${d.score}%`}),
    Plot.text(rows, {x: d => Math.max(d.old_share, d.new_share), y: "reply", text: d => `${d.change > 0 ? "+" : ""}${d.change}`, dx: 22, fontSize: 10}),
  ],
});