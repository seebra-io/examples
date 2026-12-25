// The world's Holocene volcanoes (Smithsonian GVP). Circle area: confirmed eruptions since `since`; colour: the
// largest VEI among them; grey rings: volcanoes with none in that window. Hover for the record, click for its GVP
// page; drag to pan, scroll to zoom. The ten most active are labelled.
const rows = Array.isArray(data) ? data : [];
const W = fit?.width ?? 960, H = fit?.height ?? 520;
const since = parameters?.since ?? "1900";
const projection = d3.geoNaturalEarth1().fitSize([W, H], {type: "Sphere"});
const path = d3.geoPath(projection);
const r = d3.scaleSqrt().domain([0, d3.max(rows, d => d.eruptions) || 1]).range([0, 16]);
const VEI_COLORS = ["#fde68a", "#fcd34d", "#fb923c", "#f97316", "#ef4444", "#dc2626", "#b91c1c", "#7f1d1d"];
const color = d => d.largest_vei == null ? "#a1a1aa" : VEI_COLORS[Math.min(7, d.largest_vei)];
const wrap = d3.create("div").style("position", "relative");
const svg = wrap.append("svg").attr("width", W).attr("height", H).style("font", "11px sans-serif");
const g = svg.append("g");
// globe and land
g.append("path").attr("d", path({type: "Sphere"})).attr("fill", "#0b1220").attr("stroke", "#27272a");
g.append("path").attr("d", path(d3.geoGraticule10())).attr("fill", "none").attr("stroke", "#1f2937").attr("vector-effect", "non-scaling-stroke");
g.append("path").attr("d", path(atlas.land)).attr("fill", "#1c2333").attr("stroke", "#52617d").attr("stroke-width", 0.6).attr("vector-effect", "non-scaling-stroke");
// quiet volcanoes: small grey rings
const tip = d => `<b>${d.volcano}</b> (${d.country})<br>${d.volcano_type ?? ""}, ${d.elevation_m ?? "?"} m · ${d.tectonic ?? ""}<br>` +
  (d.eruptions ? `<b>${d.eruptions}</b> confirmed eruptions since ${since} (#${d.rank}), ${d.first_year}–${d.last_year}<br>largest VEI ${d.largest_vei ?? "unknown"} (VEI known for ${d.vei_known})`
               : `no confirmed eruption since ${since}; last: ${d.last_eruption_year == null ? "unknown" : d.last_eruption_year < 0 ? -d.last_eruption_year + " BCE" : d.last_eruption_year}`) +
  `<br><span style="color:#a1a1aa">click: its page at the Global Volcanism Program</span>`;
const quiet = rows.filter(d => !d.eruptions && d.lat != null);
const active = d3.sort(rows.filter(d => d.eruptions && d.lat != null), d => -d.eruptions);
const marks = g.append("g");
marks.selectAll("circle.q").data(quiet).join("circle").attr("class", "q")
  .attr("transform", d => `translate(${projection([d.lon, d.lat])})`).attr("r", 1.6)
  .attr("fill", "none").attr("stroke", "#71717a").attr("stroke-width", 0.6);
marks.selectAll("circle.a").data(active).join("circle").attr("class", "a")
  .attr("transform", d => `translate(${projection([d.lon, d.lat])})`).attr("r", d => Math.max(2, r(d.eruptions)))
  .attr("fill", color).attr("fill-opacity", 0.75).attr("stroke", "#09090b").attr("stroke-width", 0.5);
marks.selectAll("circle").style("cursor", "pointer")
  .on("pointerenter", function () { d3.select(this).attr("stroke", "#fff").attr("stroke-width", 1.5).raise(); })
  .on("pointermove", (event, d) => seebra.tooltip.show(tip(d), event))
  .on("pointerleave", function () { d3.select(this).attr("stroke", this.classList.contains("q") ? "#71717a" : "#09090b").attr("stroke-width", this.classList.contains("q") ? 0.6 : 0.5); seebra.tooltip.hide(); })
  .on("click", (event, d) => window.open(d.url, "_blank", "noopener"));
// labels for the ten most active
g.append("g").style("pointer-events", "none").selectAll("text").data(active.slice(0, 10)).join("text")
  .attr("transform", d => `translate(${projection([d.lon, d.lat])})`).attr("dx", d => r(d.eruptions) + 3).attr("dy", 3)
  .attr("fill", "#fde68a").attr("paint-order", "stroke").attr("stroke", "#09090b").attr("stroke-width", 3)
  .text(d => `${d.volcano} ${d.eruptions}`);
// legend: VEI colours
const leg = svg.append("g").attr("transform", `translate(12, ${H - 26})`);
leg.append("text").attr("y", -6).attr("fill", "currentColor").text(`largest VEI since ${since}`);
VEI_COLORS.forEach((c, i) => { leg.append("rect").attr("x", i * 26).attr("width", 24).attr("height", 10).attr("fill", c);
  leg.append("text").attr("x", i * 26 + 12).attr("y", 21).attr("text-anchor", "middle").attr("fill", "currentColor").text(i); });
// zoom: circles keep their screen size
svg.call(d3.zoom().scaleExtent([1, 12]).on("zoom", e => {
  g.attr("transform", e.transform);
  g.selectAll("circle.a").attr("r", d => Math.max(2, r(d.eruptions)) / e.transform.k);
  g.selectAll("circle.q").attr("r", 1.6 / e.transform.k);
  g.selectAll("text").attr("font-size", 11 / e.transform.k).attr("dx", d => (r(d.eruptions) + 3) / e.transform.k).attr("stroke-width", 3 / e.transform.k);
})).on("dblclick.zoom", () => svg.transition().call(d3.zoom().transform, d3.zoomIdentity));
return wrap.node();