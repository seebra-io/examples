// Seven days of checking: every run on the verification pages, as a bar
// from start to finish (UTC); a tick where only the finish is known.
// Colour: edition; red outline: not completed. Hover for the tool, the
// machine and the note; click a bar for its log or page.
const rows = (Array.isArray(data) ? data : []).filter(d => d.finished);
const label = d => `${d.edition.replace(/ \(.*\)/, "")} · ${d.check}`;
const order = rows.slice().sort((a, b) => (a.start ?? a.finished).localeCompare(b.start ?? b.finished)).map(label);
const editions = ["Original (Alpöge)", "Short, readable (grh/)", "Short, compact (grh-compact/)"];
const span = rows.filter(d => d.start), ticks = rows.filter(d => !d.start);
const tip = {tool: "tool", verdict: "verdict", hours: "hours", where: "where", "peak GB": "peak_gb", note: "note"};
return plot({
  height: Math.max(420, 15 * order.length + 80),
  marginLeft: 330,
  x: {type: "utc", label: null, grid: true},
  y: {label: null, domain: order, tickSize: 0},
  color: {domain: editions, range: ["#a78bfa", "#38bdf8", "#34d399"], legend: true},
  marks: [
    Plot.ruleX([new Date("2026-11-20T14:47:49Z")], {stroke: "currentColor", strokeDasharray: "3,3", strokeOpacity: 0.5}),
    Plot.text([new Date("2026-11-20T14:47:49Z")], {x: d => d, frameAnchor: "top", text: () => "original released", dy: -2, dx: 4, textAnchor: "start", fillOpacity: 0.7}),
    Plot.ruleX([new Date("2026-11-25T20:42:55Z")], {stroke: "currentColor", strokeDasharray: "3,3", strokeOpacity: 0.5}),
    Plot.text([new Date("2026-11-25T20:42:55Z")], {x: d => d, frameAnchor: "top", text: () => "short proof published", dy: -2, dx: -4, textAnchor: "end", fillOpacity: 0.7}),
    Plot.barX(span, {x1: d => new Date(d.start), x2: d => new Date(d.finished), y: label, fill: "edition", fillOpacity: 0.85,
      stroke: d => d.verdict === "pass" ? "none" : "#ef4444", strokeWidth: 2, href: "log", target: "_blank", tip: true, channels: tip}),
    Plot.tickX(ticks, {x: d => new Date(d.finished), y: label, stroke: "edition", strokeWidth: 3, href: "log", target: "_blank", tip: true, channels: tip}),
  ],
});