// The solar wind at L1 (ACE, hourly) above the Kp it drives: speed, the field's north–south component Bz
// (GSM; southward, Bz < 0, opens the magnetosphere), Newell's coupling, and Kp. Panels share the time axis;
// hover any panel for the hour's values. The wind takes about an hour from L1 to Earth.
const [wind = [], kp = []] = data;
const T = s => new Date(String(s).slice(0, 19) + "Z");
const W = fit?.width ?? 900, H = Math.max(440, fit?.height ?? 560);
const h = Math.floor((H - 10) / 4);
const xdom = d3.extent([...wind.map(d => T(d.time)), ...kp.map(d => T(d.time))]);
const panel = (rows, y, label, color, extra = [], opts = {}) => plot({
  width: W, height: h, marginTop: 8, marginBottom: 30, marginLeft: 56,
  x: {type: "utc", domain: xdom, label: null}, y: {label, grid: true, ...opts},
  marks: [...extra,
    Plot.line(rows, {x: d => T(d.time), y, stroke: color, strokeWidth: 1.2}),
    Plot.tip(rows, Plot.pointerX({x: d => T(d.time), y, channels: {hour: d => d.time.replace("T", " ").slice(0, 16) + " UTC",
      "V (km/s)": "v", "Bz (nT)": "bz", "By (nT)": "by", "density (cm⁻³)": "density", "V·Bs (mV/m)": "vbs", "Newell ÷1000": "newell"}}))],
});
const kpPanel = plot({
  width: W, height: h, marginTop: 8, marginBottom: 30, marginLeft: 56,
  x: {type: "utc", domain: xdom, label: null}, y: {label: "Kp (GFZ)", domain: [0, 9], grid: true},
  color: {domain: ["below G1", "G1 or more"], range: ["#64748b", "#f97316"]},
  marks: [Plot.rectY(kp, {x1: d => T(d.time), x2: d => new Date(+T(d.time) + 3 * 3600e3), y: "kp", fill: d => d.g ? "G1 or more" : "below G1", inset: 0.2, tip: true,
    channels: {interval: d => d.time.replace("T", " ").slice(0, 16) + " UTC", Kp: "kp"}}), Plot.ruleY([14 / 3], {stroke: "#facc15", strokeDasharray: "4,3"})],
});
const div = d3.create("div");
div.append(() => panel(wind, "v", "V (km/s)", "#38bdf8"));
div.append(() => panel(wind, "bz", "Bz GSM (nT)", "#a78bfa", [Plot.ruleY([0], {stroke: "currentColor", strokeOpacity: 0.4}),
  Plot.areaY(wind, {x: d => T(d.time), y1: 0, y2: d => Math.min(0, d.bz), fill: "#ef4444", fillOpacity: 0.35})]));
div.append(() => panel(wind, "newell", "Newell ÷1000", "#34d399"));
div.append(() => kpPanel);
return div.node();