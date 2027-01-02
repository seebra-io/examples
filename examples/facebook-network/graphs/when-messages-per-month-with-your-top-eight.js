// Messages per month with the eight people you message most (their own
// messages in group chats, both ways in your 1:1 chat), the rest grey as
// "others": when each relationship was active, and when one went quiet.
// Hover a band for the month, the person and the count. The colours are
// people here, not circles (the 3D view's colours).
const rows = Array.isArray(data) ? data : [];
const totals = d3.rollups(rows.filter((r) => r.top), (v) => d3.sum(v, (r) => r.messages), (r) => r.person).sort((a, b) => b[1] - a[1]);
const order = totals.map(([p]) => p).concat(["others"]);
const range = ["#338ced", "#e76624", "#00a888", "#d28e05", "#e24d8b", "#0aac23", "#9887ef", "#eb6263"].slice(0, totals.length).concat(["#52525b"]);
const parse = d3.utcParse("%Y-%m");
const pts = rows.map((r) => ({ ...r, date: parse(r.month) }));
return plot({
  marginLeft: 52,
  x: { label: "Month", type: "utc" },
  y: { label: "Messages per month", grid: true },
  color: { domain: order, range, legend: true },
  marks: [
    Plot.areaY(pts, Plot.stackY({ x: "date", y: "messages", z: "person", fill: "person", order, curve: "step",
      channels: { month: "month", person: "person", messages: "messages" }, tip: true })),
    Plot.ruleY([0]),
  ],
});