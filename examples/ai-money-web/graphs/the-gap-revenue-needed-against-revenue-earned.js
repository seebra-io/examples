// The gap: revenue the build-out needs (published estimates) against what
// the two largest labs earn, and the yearly depreciation of 2026's capex at
// the useful life you choose: 3 years (the sceptics) to 6 (the books).
const F = data ?? {};
const life = Math.max(2, Math.min(8, +(parameters?.life ?? 5) || 5));
const capex = d3.sum(F.capex_2026 ?? [], d => d.capex_bn);
const rows = [
  ...(F.projections ?? []).filter(p => p.kind === "needed" || p.kind === "actual").map(p => ({label: `${p.who}: ${p.what}`, bn: p.value_bn, kind: p.kind, note: `${p.date}${p.note ? " · " + p.note : ""}`, source: p.source})),
  {label: `Depreciation per year of 2026's capex at ${life} years`, bn: capex / life, kind: "depreciation",
    note: `$${d3.format(",")(capex)}B guided by Amazon, Alphabet, Microsoft, Meta, Oracle, CoreWeave and Nebius, straight-line over ${life} years`},
];
const color = {needed: "#e45756", actual: "#54a24b", depreciation: "#c9a227"};
const box = document.createElement("div");
box.style.cssText = "font:11px system-ui,sans-serif;color:currentColor";
const bar = document.createElement("div");
bar.style.cssText = "display:flex;gap:6px;align-items:center;margin-bottom:6px";
bar.append("Useful life of the servers:");
for (const y of [3, 4, 5, 6]) {
  const b = document.createElement("button");
  b.textContent = `${y} years`;
  b.style.cssText = `font:inherit;cursor:pointer;border-radius:4px;padding:2px 8px;color:inherit;border:1px solid #71717a;background:${y === life ? "#3f3f46" : "transparent"}`;
  b.onclick = () => setParameter("life", String(y));
  bar.append(b);
}
box.append(bar);
box.append(Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(320, Math.min((fit?.height ?? 480) - 40, 60 + 34 * rows.length)),
  marginLeft: 520, marginRight: 70, style: {background: "transparent", color: "currentColor", fontSize: "11px"},
  x: {type: "log", label: "USD billions a year (log scale) →", grid: true}, y: {domain: d3.sort(rows, d => -d.bn).map(d => d.label), label: null},
  color: {domain: ["needed", "actual", "depreciation"], range: Object.values(color), legend: true},
  marks: [
    Plot.barX(rows, {y: "label", x: "bn", x1: 10, fill: "kind", fillOpacity: 0.85, tip: true, title: d => `${d.label}\n$${d3.format(",.0f")(d.bn)}B\n${d.note}`}),
    Plot.text(rows, {y: "label", x: "bn", text: d => `$${d3.format(",.0f")(d.bn)}B`, dx: 4, textAnchor: "start", fill: "currentColor"}),
  ],
}));
return box;