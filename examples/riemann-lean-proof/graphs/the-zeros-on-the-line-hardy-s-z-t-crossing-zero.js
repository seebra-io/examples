// Hardy's Z(t): real, with |Z(t)| = |ζ(1/2 + it)|, so every sign change is
// a zero of ζ exactly on the critical line. Computed here by the
// Riemann–Siegel formula; the dots are Odlyzko's zeros. Hover a dot for
// our value against his.
const s = data || {};
const curve = s.curve || [], zeros = (s.check || []).filter(d => d.odlyzko <= 80);
return plot({
  height: Math.max(360, (fit?.height ?? 440) - 30),
  x: {label: "t, the height on the critical line s = 1/2 + it →", grid: true},
  y: {label: "↑ Z(t)", grid: true},
  marks: [
    Plot.ruleY([0], {stroke: "currentColor", strokeOpacity: 0.6}),
    Plot.areaY(curve, {x: "t", y: "Z", fill: "#38bdf8", fillOpacity: 0.12}),
    Plot.lineY(curve, {x: "t", y: "Z", stroke: "#38bdf8", strokeWidth: 1.6}),
    Plot.dot(zeros, {x: "odlyzko", y: 0, r: 4, fill: "#f97316", stroke: "var(--plot-background)", tip: true,
      channels: {zero: "n", "γ (Odlyzko)": "odlyzko", "γ (Riemann–Siegel, here)": "ours", difference: "diff"}}),
    Plot.text(zeros.slice(0, 1), {x: "odlyzko", y: 0, text: d => `first zero: 1/2 + ${d.odlyzko.toFixed(6)}i`, dy: -12, dx: -4, textAnchor: "end", fill: "#f97316"}),
  ],
});