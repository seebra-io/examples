// Decay: Starlink satellites below decay_km + 60 km, height against how fast the orbit shrinks (from the mean motion's rate of change),
// on a symlog axis. Below about 300 km drag wins quickly: kilometres a day, then tens. Colour: launch year.
// data: t_decay {name, intdes, launch, launch_year, alt_km, perigee_km, inc, ndot, fall_km_day, bstar, status, link}
const rows = Array.isArray(data) ? data : [];
const cut = Number(parameters?.decay_km ?? 330);
const dec = rows.filter(d => d.status.startsWith("decaying"));
return plot({
  height: Math.max(380, (fit?.height ?? 460) - 30), marginLeft: 56,
  x: {label: "height (km) →", grid: true, reverse: true},
  y: {type: "symlog", label: "↑ orbit shrinking (km/day; negative: rising)", grid: true, ticks: [-1, 0, 0.1, 1, 10, 30], tickFormat: "~g"},
  color: {type: "ordinal", scheme: "turbo", legend: true, label: "launch year"},
  marks: [
    Plot.ruleX([cut], {stroke: "#ef4444", strokeDasharray: "4,3"}),
    Plot.text([`decay_km = ${cut}`], {x: cut, frameAnchor: "top", dx: 4, textAnchor: "start", fill: "#ef4444", fontSize: 10}),
    Plot.ruleY([0], {strokeOpacity: 0.4}),
    Plot.dot(rows, {x: "alt_km", y: "fall_km_day", fill: d => String(d.launch_year), r: 2.4, fillOpacity: 0.8, href: "link", target: "_blank", tip: true,
      channels: {satellite: "name", object: "intdes", "height (km)": "alt_km", "perigee (km)": "perigee_km", "shrinking (km/day)": "fall_km_day",
                 inclination: d => `${d.inc}°`, "elements of": "epoch_day", status: "status", "B* drag term": "bstar"}}),
  ],
  caption: `${dec.length} satellites below ${cut} km and falling (red line), of ${rows.length} below ${cut + 60} km. Click one for its SATCAT record. The rate comes from MEAN_MOTION_DOT, which manoeuvres and solar activity move.`,
});