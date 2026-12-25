// Who is on each list, by kind: people, companies and groups, ships,
// aircraft. One bar per list; hover a segment for the count and the list's
// date and publisher. OFAC's SDN list is the longest by far, and the only
// one listing aircraft; the UK lists ships by IMO number.
const lists = data.lists ?? [];
const src = Object.fromEntries((data.sources ?? []).map(s => [s.list, s]));
const kinds = [["individuals", "People"], ["entities", "Companies and groups"], ["vessels", "Ships"], ["aircraft", "Aircraft"]];
const rows = lists.flatMap(l => kinds.map(([k, label]) => ({list: l.list, kind: label, n: l[k] ?? 0, total: l.targets})).filter(r => r.n > 0));
const order = d3.sort(lists, l => -l.targets).map(l => l.list);
return Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(260, Math.min((fit?.height ?? 420) - 10, 70 + 46 * order.length)),
  marginLeft: 130, marginRight: 70, style: {background: "transparent", color: "currentColor", fontSize: "12px"},
  x: {label: "Targets listed today →", grid: true, tickFormat: "~s"}, y: {domain: order, label: null},
  color: {legend: true, domain: kinds.map(k => k[1]), range: ["#4c9be8", "#c9a227", "#3fb68b", "#b07cd8"]},
  marks: [
    Plot.barX(rows, Plot.stackX({x: "n", y: "list", fill: "kind", order: kinds.map(k => k[1]), tip: true,
      title: d => `${d.list}: ${d.n.toLocaleString("en")} ${d.kind.toLowerCase()} of ${d.total.toLocaleString("en")}\n${src[d.list]?.publisher ?? ""}, as of ${src[d.list]?.as_of ?? ""}`})),
    Plot.text(lists, {x: "targets", y: "list", text: d => d.targets.toLocaleString("en"), dx: 6, textAnchor: "start"}),
    Plot.ruleX([0]),
  ],
});