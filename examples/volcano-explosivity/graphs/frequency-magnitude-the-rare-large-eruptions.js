// Frequency × magnitude: the tephra each VEI class erupts per century (rate × a typical volume), next to how many
// eruptions it takes. Each VEI step is ten times the volume but only a few times rarer, so the rare large eruptions
// put out most of the material. Hover a bar.
const rows = (Array.isArray(data) ? data : []).filter(d => d.vei >= 2);
const long = rows.flatMap(d => [
  {vei: d.vei, what: "share of the eruptions (VEI ≥ 2)", v: d.per_century / d3.sum(rows, r => r.per_century), d},
  {vei: d.vei, what: "share of the tephra erupted", v: d.tephra_share, d}]);
return plot({
  height: Math.max(340, (fit?.height ?? 420) - 30),
  fx: {label: null},
  x: {label: "VEI →", domain: rows.map(d => d.vei)},
  y: {label: "↑ share", tickFormat: ".0%", grid: true},
  color: {domain: ["share of the eruptions (VEI ≥ 2)", "share of the tephra erupted"], range: ["#38bdf8", "#f97316"], legend: true},
  marks: [
    Plot.barY(long, {fx: "what", x: "vei", y: "v", fill: "what", tip: true,
      channels: {VEI: "vei", share: d => `${(100 * d.v).toFixed(1)}%`, "eruptions per century": d => d.d.per_century,
                 "typical tephra per eruption (km³)": d => d.d.typical_tephra_m3 / 1e9, "tephra per century (km³)": d => d.d.tephra_km3_per_century}}),
    Plot.ruleY([0]),
  ],
});