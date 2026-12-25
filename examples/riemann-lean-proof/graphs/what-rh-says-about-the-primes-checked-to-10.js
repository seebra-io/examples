// What RH says about the primes, checked to 10⁷: Schoenfeld's bound
// |ψ(x) − x| < √x·log²x / 8π (x ≥ 73.2), which Sutherland proved
// equivalent to RH in Lean on 26 Nov 2026. Plotted: the error divided by
// the bound, so RH holds up to 10⁷ as long as the band stays inside ±1.
// The band is each log-spaced bin's lowest and highest value. Hover for the bin.
const s = data || {};
const rows = (s.rows || []).filter(d => d.x >= 73.2).map(d => ({...d, rlo: d.lo / d.bound, rhi: d.hi / d.bound}));
const w = s.worst || {};
return plot({
  height: Math.max(360, (fit?.height ?? 440) - 30),
  x: {type: "log", label: "x (log scale) →", grid: true},
  y: {label: "↑ (ψ(x) − x) / (√x·log²x / 8π)", domain: [-1.1, 1.1], grid: true},
  marks: [
    Plot.ruleY([-1, 1], {stroke: "#ef4444", strokeDasharray: "4,3"}),
    Plot.ruleY([0], {stroke: "currentColor", strokeOpacity: 0.4}),
    Plot.areaY(rows, {x: "x", y1: "rlo", y2: "rhi", fill: "#a78bfa", fillOpacity: 0.45}),
    Plot.lineY(rows, {x: "x", y: "rlo", stroke: "#a78bfa", strokeWidth: 0.8}),
    Plot.lineY(rows, {x: "x", y: "rhi", stroke: "#a78bfa", strokeWidth: 0.8}),
    Plot.dot(w.x ? [w] : [], {x: "x", y: d => d.error / d.bound, r: 5, stroke: "#f97316", strokeWidth: 2}),
    Plot.text(w.x ? [w] : [], {x: "x", y: d => d.error / d.bound, text: d => `closest: x = ${d.x}, ${(100 * d.ratio).toFixed(0)}% of the bound`, dx: 10, textAnchor: "start", fill: "#f97316"}),
    Plot.tip(rows, Plot.pointerX({x: "x", y: "rhi", channels: {"x ≈": d => d3.format(",.0f")(d.x), "lowest (ψ − x)/√x": d => d.lo.toFixed(3), "highest (ψ − x)/√x": d => d.hi.toFixed(3), "log²x / 8π": d => d.bound.toFixed(2)}})),
  ],
});