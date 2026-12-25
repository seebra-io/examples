// Frequency against magnitude: eruptions per century in each VEI class (bars) and of at least that VEI (dots),
// counted from `since` to 2025, log scale. Orange: the fitted power law over VEI `vei_lo`–`vei_hi`, dashed where
// extrapolated. Purple: the Holocene's observed rate of VEI 7 eruptions.
const [rows = [], [fitp = {}] = [{}]] = data;
const veis = d3.range(0, 8);
const law = veis.map(v => ({vei: v, rate: Math.pow(10, fitp.intercept + fitp.slope * v)}));
const lo = +(parameters?.vei_lo ?? 2), hi = +(parameters?.vei_hi ?? 6);
const holo = fitp.holocene_vei7 ? 100 / fitp.holocene_vei7_every_years : null;
return plot({
  height: Math.max(360, (fit?.height ?? 440) - 30),
  x: {label: "Volcanic Explosivity Index (VEI) → (each step ≈ 10× the tephra volume)", domain: [-0.5, 7.5], ticks: veis},
  y: {type: "log", label: "↑ eruptions per century (log)", grid: true, tickFormat: "~s", nice: true},
  marks: [
    Plot.rect(rows.filter(d => d.per_century > 0), {x1: d => d.vei - 0.4, x2: d => d.vei + 0.4, y1: 0.01, y2: "per_century", fill: "#a1a1aa", fillOpacity: 0.55, tip: true,
      channels: {VEI: "vei", eruptions: "eruptions", "per century": "per_century", "of them VEI uncertain (?)": "uncertain_vei", "latest": "latest_year", "window (years)": "window_years"}}),
    Plot.dot(rows, {x: "vei", y: "at_least_per_century", fill: "#38bdf8", r: 4, tip: true, channels: {VEI: "vei", "VEI ≥ this, per century": "at_least_per_century", eruptions: "at_least"}}),
    Plot.line(law.filter(d => d.vei >= lo && d.vei <= hi), {x: "vei", y: "rate", stroke: "#f97316", strokeWidth: 2}),
    Plot.line(law.filter(d => d.vei >= hi), {x: "vei", y: "rate", stroke: "#f97316", strokeWidth: 2, strokeDasharray: "5,4"}),
    holo ? Plot.dot([{vei: 7, rate: holo}], {x: "vei", y: "rate", stroke: "#a855f7", r: 7, strokeWidth: 2, symbol: "diamond", tip: true,
      channels: {"Holocene VEI 7 eruptions": () => fitp.holocene_vei7, "one every (years)": () => fitp.holocene_vei7_every_years}}) : null,
    Plot.text([[`log₁₀(rate per century) = ${fitp.intercept} ${fitp.slope < 0 ? "−" : "+"} ${Math.abs(fitp.slope)} · VEI   (R² = ${fitp.r2}, ${fitp.points} classes)`,
               `each VEI step ${fitp.fewer_per_step}× rarer; fit: a VEI 6 every ${fitp.fit_vei6_every_years} yr, a VEI 7 every ${fitp.fit_vei7_every_years} yr`,
               `Holocene record: ${fitp.holocene_vei7} VEI 7 eruptions, one every ${fitp.holocene_vei7_every_years} yr`].join("\n")],
      {frameAnchor: "top-right", dx: -6, dy: 6, lineAnchor: "top", textAnchor: "end", fontSize: 11, lineHeight: 1.3}),
  ],
});