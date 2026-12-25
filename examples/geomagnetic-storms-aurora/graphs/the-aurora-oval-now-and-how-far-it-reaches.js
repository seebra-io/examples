// The aurora oval now: OVATION Prime's 30–90-minute forecast of the chance of visible aurora, seen from above
// each pole (left north, right south; outer circle 40° latitude). Cells: 2° squares where the chance is at least
// `aurora_pct`%; white dots: the oval's equatorward edge at each longitude, the ring marks its lowest reach.
// Hover a cell or an edge dot; reference places show who might see it (low on the poleward horizon from a few
// degrees outside the edge).
const [cells = [], edge = []] = data;
const W = fit?.width ?? 900, H = fit?.height ?? 480;
const SIZE = Math.max(220, Math.min(W / 2 - 16, H - 36));
const PLACES = [["Tromsø", 18.96, 69.65], ["Reykjavík", -21.9, 64.15], ["Fairbanks", -147.7, 64.84], ["Stockholm", 18.07, 59.33],
  ["Edinburgh", -3.19, 55.95], ["Winnipeg", -97.14, 49.9], ["Berlin", 13.4, 52.52], ["Chicago", -87.63, 41.88],
  ["Hobart", 147.33, -42.88], ["Invercargill", 168.35, -46.41], ["Ushuaia", -68.3, -54.8], ["Mawson", 62.87, -67.6]];
const color = d3.scaleSequential([0, Math.max(10, d3.max(cells, d => d.p_max) ?? 10)], t => d3.interpolateYlGn(0.3 + 0.7 * t));
const wrap = d3.create("div").style("display", "flex").style("gap", "12px").style("flex-wrap", "wrap").style("font", "11px sans-serif");
for (const hemi of ["north", "south"]) {
  const s = hemi === "north" ? 1 : -1;
  const proj = d3.geoOrthographic().rotate([0, -90 * s])
    .clipAngle(50)   // a disc from the pole down to 40° latitude
    .fitExtent([[6, 6], [SIZE - 6, SIZE - 6]], d3.geoCircle().center([0, 90 * s]).radius(50)());
  const path = d3.geoPath(proj);
  const pxPerDeg = proj.scale() * Math.PI / 180;
  const box = wrap.append("div");
  const myEdge = edge.filter(d => d.hemisphere === hemi);
  const low = myEdge.find(d => d.edge_abs === d.reach);
  box.append("div").style("font-weight", "600").style("margin-bottom", "2px")
    .text(low ? `${hemi === "north" ? "North" : "South"}: edge reaches ${low.reach}°${hemi === "north" ? "N" : "S"} at ${Math.abs(low.lon180)}°${low.lon180 < 0 ? "W" : "E"} (mean ${low.mean_edge}° over ${low.longitudes} longitudes)` : `${hemi}: no oval at this threshold`);
  const svg = box.append("svg").attr("width", SIZE).attr("height", SIZE).style("color", "currentColor");
  // globe, graticule, land
  svg.append("path").attr("d", path({type: "Sphere"})).attr("fill", "#0b1220").attr("stroke", "#334155");
  svg.append("path").attr("d", path(d3.geoGraticule().step([30, 10])())).attr("fill", "none").attr("stroke", "#1e293b");
  svg.append("path").attr("d", path(atlas.land)).attr("fill", "#1f2a3d").attr("stroke", "#475569").attr("stroke-width", 0.6);
  // the oval: one circle per 2° cell, brighter for a higher chance
  svg.append("g").selectAll("circle").data(cells.filter(d => Math.sign(d.lat) === s)).join("circle")
    .attr("transform", d => `translate(${proj([d.lon, d.lat])})`)
    .attr("r", d => Math.max(1.2, pxPerDeg * Math.cos(d.lat * Math.PI / 180) * 1.1))
    .attr("fill", d => color(d.p_max)).attr("fill-opacity", 0.8)
    .on("pointermove", (event, d) => seebra.tooltip.show(`<b>${d.p_max}% chance of visible aurora</b> (2° cell max; mean ${d.p_mean}%)<br>` +
      `${Math.abs(d.lat)}°${d.lat > 0 ? "N" : "S"}, ${d.lon > 180 ? 360 - d.lon + "°W" : d.lon + "°E"}`, event))
    .on("pointerleave", () => seebra.tooltip.hide());
  // equatorward edge per longitude, and a ring at its lowest reach
  if (low) svg.append("path").attr("d", path(d3.geoCircle().center([0, 90 * s]).radius(90 - low.reach)()))
    .attr("fill", "none").attr("stroke", "#fde68a").attr("stroke-dasharray", "3,3").attr("stroke-opacity", 0.7);
  svg.append("g").selectAll("circle").data(myEdge).join("circle")
    .attr("transform", d => `translate(${proj([d.lon, d.edge_lat])})`).attr("r", 1.6).attr("fill", "#f8fafc")
    .on("pointermove", (event, d) => seebra.tooltip.show(`<b>Edge at ${d.edge_abs}°${s > 0 ? "N" : "S"}</b> along ${Math.abs(d.lon180)}°${d.lon180 < 0 ? "W" : "E"}<br>` +
      `oval ${d.width_deg}° wide (to ${d.poleward_abs}°), peak ${d.p_peak}%<br>lowest edge in this hemisphere: ${d.reach}°<br>` +
      `<span style="color:#a1a1aa">OVATION run for ${String(d.forecast).replace("T", " ").slice(0, 16)} UTC</span>`, event))
    .on("pointerleave", () => seebra.tooltip.hide());
  // reference places
  const pl = PLACES.filter(p => Math.sign(p[2]) === s);
  const g = svg.append("g");
  g.selectAll("circle").data(pl).join("circle").attr("transform", p => `translate(${proj([p[1], p[2]])})`).attr("r", 2.5).attr("fill", "#f472b6");
  g.selectAll("text").data(pl).join("text").attr("transform", p => `translate(${proj([p[1], p[2]])})`).attr("dx", 4).attr("dy", 3)
    .attr("fill", "#fbcfe8").attr("paint-order", "stroke").attr("stroke", "#0b1220").attr("stroke-width", 3).text(p => p[0]);
}
return wrap.node();