// The short proof's readable edition, every file a rectangle sized by its
// code lines: New (the argument, warm colours) and Lib (theories Mathlib
// lacks, cool colours), by the guide's topics. Hover a file for its title;
// click it to read it on GitHub.
const rows = Array.isArray(data) ? data : [];
const W = Math.max(600, fit?.width ?? 1000), H = Math.max(420, (fit?.height ?? 600) - 10);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
const PAD_TOP = 16, FONT = "11px system-ui, sans-serif";
const topics = (part) => [...new Set(rows.filter(d => d.part === part).map(d => d.topic))];
const color = new Map([
  ...topics("New").map((t, i, a) => [`New|${t}`, d3.interpolateYlOrRd(0.3 + 0.6 * i / Math.max(1, a.length - 1))]),
  ...topics("Lib").map((t, i, a) => [`Lib|${t}`, d3.interpolateGnBu(0.35 + 0.6 * i / Math.max(1, a.length - 1))]),
]);
// hierarchy: part → topic → file
const root = d3.hierarchy({children: ["New", "Lib"].map(part => ({name: part,
    children: topics(part).map(topic => ({name: topic, part, children: rows.filter(d => d.part === part && d.topic === topic)}))}))})
  .sum(d => d.code_lines ?? 0).sort((a, b) => b.value - a.value);
d3.treemap().size([W, H]).paddingTop(d => d.depth === 2 ? PAD_TOP : d.depth === 1 ? 18 : 0).paddingInner(1).round(true)(root);

const box = document.createElement("div");
box.style.cssText = `position:relative;font:${FONT};`;
const svg = d3.select(box).append("svg").attr("width", W).attr("height", H).attr("viewBox", `0 0 ${W} ${H}`);
const tipEl = d3.select(box).append("div")
  .style("position", "absolute").style("pointer-events", "none").style("display", "none").style("max-width", "320px")
  .style("background", "var(--plot-background, #18181b)").style("color", "currentColor").style("border", "1px solid #71717a")
  .style("border-radius", "4px").style("padding", "6px 8px").style("font", FONT);

// layer 1: part and topic headers
for (const n of root.descendants().filter(n => n.depth === 1 || n.depth === 2)) {
  const g = svg.append("g");
  g.append("rect").attr("x", n.x0).attr("y", n.y0).attr("width", n.x1 - n.x0).attr("height", n.y1 - n.y0)
    .attr("fill", "none").attr("stroke", "currentColor").attr("stroke-opacity", n.depth === 1 ? 0.5 : 0.2);
  const text = n.depth === 1 ? `${n.data.name === "New" ? "New: the argument" : "Lib: background theories"} · ${d3.format(",")(n.value)} lines`
    : `${n.data.name} · ${d3.format(",")(n.value)}`;
  if (n.x1 - n.x0 > 40) g.append("text").attr("x", n.x0 + 3).attr("y", n.y0 + 12).attr("fill", "currentColor")
    .attr("font-weight", n.depth === 1 ? "bold" : "normal").text(text.length * 6 > n.x1 - n.x0 ? text.slice(0, Math.floor((n.x1 - n.x0) / 6) - 1) + "…" : text);
}
// layer 2: one rectangle per file, highlighted on hover, linked to GitHub
const leaves = svg.append("g").selectAll("a").data(root.leaves()).join("a").attr("href", d => d.data.url).attr("target", "_blank");
leaves.append("rect").attr("x", d => d.x0).attr("y", d => d.y0)
  .attr("width", d => Math.max(0, d.x1 - d.x0)).attr("height", d => Math.max(0, d.y1 - d.y0))
  .attr("fill", d => color.get(`${d.data.part}|${d.data.topic}`)).attr("fill-opacity", 0.85)
  .on("mousemove", (event, d) => {
    const [x, y] = d3.pointer(event, box);
    leaves.selectAll("rect").attr("fill-opacity", e => e === d ? 1 : 0.45);
    tipEl.style("display", "block").style("left", `${Math.min(x + 12, W - 330)}px`).style("top", `${Math.min(y + 12, H - 90)}px`)
      .html(`<b>${esc(d.data.module)}</b><br>${esc(d.data.title)}<br>${d3.format(",")(d.data.code_lines)} code lines · ${esc(d.data.topic)}<br><i>${esc(d.data.step)}</i>`);
  })
  .on("mouseleave", () => { leaves.selectAll("rect").attr("fill-opacity", 0.85); tipEl.style("display", "none"); });
return box;