// Share of users in the chosen country whose browsers reach a test object over
// IPv6 (APNIC Labs' ad-based measurement, 30-day smoothing, weekly), against the
// world (monthly). Hover for the week's capable and preferred shares; the dashed
// line is the share that prefers IPv6 when it can use both.
const cc = String(parameters?.cc ?? "");
const [mine, world] = data;
const rows = [
  ...(mine ?? []).flatMap(d => [{date: new Date(d.date), series: `${cc}: capable`, pc: d.capable_pc, n: d.samples_day},
                                 {date: new Date(d.date), series: `${cc}: prefers IPv6`, pc: d.preferred_pc, n: d.samples_day}]),
  ...(world ?? []).map(d => ({date: new Date(d.date), series: "World: capable", pc: d.ipv6_capable_pc, n: null})),
];
const last = (mine ?? []).at(-1);
return plot({
  height: Math.max(340, (fit?.height ?? 440) - 30),
  x: {label: null},
  y: {label: "↑ users reaching IPv6 (%)", domain: [0, 100], grid: true},
  color: {legend: true, domain: [`${cc}: capable`, `${cc}: prefers IPv6`, "World: capable"], range: ["#38bdf8", "#38bdf8", "#8a8f98"]},
  marks: [
    Plot.lineY(rows.filter(d => !d.series.endsWith("prefers IPv6")), {x: "date", y: "pc", stroke: "series", z: "series", strokeWidth: 2}),
    Plot.lineY(rows.filter(d => d.series.endsWith("prefers IPv6")), {x: "date", y: "pc", stroke: "series", strokeWidth: 1.5, strokeDasharray: "4,3"}),
    Plot.dot(rows, Plot.pointerX({x: "date", y: "pc", fill: "series", r: 3.5, tip: true,
      title: d => `${d.series}, ${d3.utcFormat("%-d %b %Y")(d.date)}\n${d.pc}% of users` + (d.n ? `\n${Math.round(d.n).toLocaleString("en")} samples that day` : "")})),
    ...(last ? [Plot.text([last], {x: d => new Date(d.date), y: "capable_pc", text: d => `${d.capable_pc}%`, dx: 6, textAnchor: "start", fill: "#38bdf8"})] : []),
  ],
});