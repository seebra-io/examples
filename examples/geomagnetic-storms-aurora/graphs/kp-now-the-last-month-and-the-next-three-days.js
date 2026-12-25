// Kp, 3-hourly. Bars: GFZ Potsdam's nowcast from `recent_from`, coloured by NOAA G level. Dots: SWPC's
// real-time Kp for the same intervals (last 7 days). Pale bars on the right: SWPC's estimate for today and its
// 3-day forecast. Dashed lines: the G-scale thresholds as SWPC rounds Kp (5- = G1 ... 9- = G5).
// Hover a bar for both agencies' values.
const [gfz = [], swpc = []] = data;
const T = s => new Date(String(s).slice(0, 19) + "Z");
const H3 = 3 * 3600e3;
const G = ["below G1", "G1 minor", "G2 moderate", "G3 strong", "G4 severe", "G5 extreme"];
const COLORS = ["#64748b", "#facc15", "#fb923c", "#ef4444", "#b91c1c", "#a855f7"];
const gOf = k => { const t = Math.round(k * 3); return t >= 26 ? 5 : t >= 23 ? 4 : t >= 20 ? 3 : t >= 17 ? 2 : t >= 14 ? 1 : 0; };
const kpText = k => { if (k == null) return "–"; const t = Math.round(k * 3), b = Math.floor((t + 1) / 3); return b + (t % 3 === 0 ? "o" : t % 3 === 1 ? "+" : "-"); };
const observed = swpc.filter(d => d.observed === "observed");
const ahead = swpc.filter(d => d.observed !== "observed");
const top = d3.greatest(gfz, d => d.kp);
const counts = d3.rollup(gfz, v => v.length, d => d.g);
return plot({
  height: Math.max(340, (fit?.height ?? 440) - 30),
  marginRight: 70,
  x: {type: "utc", label: null},
  y: {domain: [0, 9], label: "↑ Kp (3-hour planetary index, 0–9)", grid: true, ticks: d3.range(0, 10)},
  color: {domain: G, range: COLORS, legend: true},
  marks: [
    // one rule and label per G threshold, each in its level's colour (constants, so not on the colour scale)
    ...[1, 2, 3, 4, 5].flatMap(g => [
      Plot.ruleY([(11 + 3 * g) / 3], {stroke: COLORS[g], strokeDasharray: "4,3", strokeOpacity: 0.8}),
      Plot.text([`G${g} (${kpText((11 + 3 * g) / 3)})`], {frameAnchor: "right", y: (11 + 3 * g) / 3, dx: 66, textAnchor: "end", fill: COLORS[g], fontSize: 10})]),
    Plot.rectY(gfz, {x1: d => T(d.time), x2: d => new Date(+T(d.time) + H3), y: "kp", fill: d => G[d.g], inset: 0.3, tip: true,
      channels: {interval: d => `${d.time.replace("T", " ").slice(0, 16)} UTC + 3 h`, "Kp, GFZ nowcast": d => kpText(d.kp), "Kp, SWPC": d => kpText(d.kp_swpc),
                 "SWPC − GFZ (thirds)": d => d.diff_thirds ?? "–", level: d => G[d.g], "GFZ status": "status"}}),
    Plot.dot(observed, {x: d => new Date(+T(d.time_tag) + H3 / 2), y: "kp", r: 2.2, fill: "currentColor", fillOpacity: 0.85}),
    Plot.rectY(ahead, {x1: d => T(d.time_tag), x2: d => new Date(+T(d.time_tag) + H3), y: "kp", fill: d => G[gOf(d.kp)], fillOpacity: 0.25,
      stroke: d => G[gOf(d.kp)], strokeDasharray: "2,2", inset: 0.3, tip: true,
      channels: {interval: d => `${d.time_tag.replace("T", " ").slice(0, 16)} UTC + 3 h`, "Kp, SWPC": d => kpText(d.kp), kind: "observed"}}),
    ahead.length ? Plot.ruleX([T(ahead[0].time_tag)], {stroke: "currentColor", strokeOpacity: 0.5}) : null,
    ahead.length ? Plot.text([T(ahead[0].time_tag)], {x: d => d, frameAnchor: "top", dx: 4, textAnchor: "start", text: () => "SWPC estimate and forecast →", fontSize: 10}) : null,
    top ? Plot.text([top], {x: d => new Date(+T(d.time) + H3 / 2), y: "kp", text: d => `peak Kp ${kpText(d.kp)} · ${d.time.slice(5, 10)}`, dy: -8, fontSize: 10}) : null,
  ],
  caption: `${gfz.length} intervals from GFZ: ${G.map((g, i) => counts.get(i) ? `${counts.get(i)} ${g}` : null).filter(Boolean).join(", ")}. ` +
    "SWPC (8 US-run stations, in real time) and GFZ (13 observatories, the official Kp) differ by a third of a Kp unit or more in many intervals.",
});