// Are all the zeros accounted for? Riemann–von Mangoldt: up to height T
// there are N(T) = T/2π·log(T/2πe) + 7/8 + S(T) zeros in the critical strip.
// At each of Odlyzko's 100,000 zeros on the line, S = n − ½ − (smooth part).
// If a zero ever left the line, the zeros on it would fall behind the count
// for good and S would sink by 2 (they come in pairs off the line). It
// wanders, and stays within about ±1.
const s = data || {};
const rows = s.count || [];
return plot({
  height: Math.max(340, (fit?.height ?? 420) - 30),
  x: {type: "log", label: "γ, the height of the n-th zero (log scale) →", grid: true},
  y: {label: "↑ S = n − ½ − N̄(γ)", domain: [-2.2, 1.6], grid: true},
  marks: [
    Plot.ruleY([0], {stroke: "currentColor", strokeOpacity: 0.5}),
    Plot.ruleY([-2], {stroke: "#ef4444", strokeDasharray: "4,3"}),
    Plot.text([-2], {y: d => d, frameAnchor: "left", text: () => "where S would sit if two zeros had left the line", dy: -8, dx: 6, textAnchor: "start", fill: "#ef4444"}),
    Plot.dot(rows, {x: "gamma", y: "S", r: 1.1, fill: "#a78bfa", fillOpacity: 0.6}),
    Plot.tip(rows, Plot.pointerX({x: "gamma", y: "S", channels: {zero: "n", "smooth count": d => d.smooth.toFixed(2)}})),
  ],
});