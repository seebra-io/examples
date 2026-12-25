// When today's targets were listed, month by month, by the UK, the EU and
// the UN (OFAC's files carry no dates: see the next slide). The spike is
// February-March 2022, Russia's full-scale invasion of Ukraine. Delisted
// targets are gone from today's files, so this is the age of today's lists,
// not every listing ever made. From the year in parameter `since`.
const since = String(parameters?.since ?? "2014");
const rows = (data.monthly ?? []).filter(r => r.month >= since).map(r => ({...r, date: new Date(r.month + "-01")}));
const events = [
  {date: new Date("2014-03-01"), label: "Crimea annexed"},
  {date: new Date("2022-02-01"), label: "Russia invades Ukraine"},
].filter(e => e.date >= new Date(since + "-01-01"));
return Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(320, Math.min((fit?.height ?? 480) - 10, 480)),
  marginLeft: 50, style: {background: "transparent", color: "currentColor", fontSize: "12px"},
  y: {type: "symlog", label: "↑ Targets designated that month (symlog)", grid: true, ticks: [0, 1, 10, 100, 1000]},
  x: {label: null}, color: {legend: true, domain: ["UK", "EU", "UN"], range: ["#4c9be8", "#c9a227", "#3fb68b"]},
  marks: [
    Plot.ruleX(events, {x: "date", stroke: "#e45756", strokeDasharray: "4,3"}),
    Plot.text(events, {x: "date", text: "label", frameAnchor: "top", dx: 4, textAnchor: "start", fill: "#e45756"}),
    Plot.lineY(rows, {x: "date", y: "designated", stroke: "list", curve: "step", strokeWidth: 1.4}),
    Plot.dot(rows, Plot.pointerX({x: "date", y: "designated", fill: "list", r: 4, tip: true,
      title: d => `${d.list}, ${d.month}: ${d.designated.toLocaleString("en")} of today's targets designated`})),
  ],
});