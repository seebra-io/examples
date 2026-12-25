// Who pays whom: every deal as an arrow from payer to payee, width by the
// headline amount, colour by kind, line style by how sure it is. Labs sit in
// the middle, hyperscalers around them, chips, neoclouds and financiers
// outside. Hover a company to see only its deals, an arrow for the deal;
// click an arrow for its source. The buttons filter by kind.
const F = data ?? {};
const comps = F.companies ?? [], deals = F.deals ?? [];
const W = Math.max(640, fit?.width ?? 1000), H = Math.max(520, (fit?.height ?? 660) - 40);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
const FONT = "11px system-ui, sans-serif";
const ROLE = {lab: ["AI labs", "#e45756"], hyperscaler: ["Hyperscalers", "#4c78a8"], chips: ["Chips", "#54a24b"],
  neocloud: ["Neoclouds", "#b279a2"], finance: ["Financiers", "#c9a227"]};
const KIND = {equity: ["Equity", "#f58518"], cloud: ["Cloud / compute", "#4c9be8"], chips: ["Chips", "#5fbf5a"],
  revenue: ["Revenue (realised)", "#72b7b2"], vendor_finance: ["Vendor financing", "#ff5d6c"], guarantee: ["Guarantee / backstop", "#ff9da6"],
  debt: ["Debt", "#b08a6e"], warrant: ["Warrant to customer", "#d6a5ff"]};
const DASH = {firm: null, up_to: "7,4", conditional: "7,4", loi: "2,4", reported: "2,4", estimate: "2,4"};
const SURE = {firm: "firm", up_to: "up to", conditional: "conditional", loi: "letter of intent, lapsed", reported: "press-reported", estimate: "estimate"};
const money = (x) => x == null ? "amount not disclosed" : x >= 1000 ? `$${(x / 1000).toFixed(2)}T` : `$${x}B`;

// totals per company: paid out and received (headline, and firm only)
const tot = new Map(comps.map(c => [c.id, {out: 0, inn: 0, outFirm: 0, innFirm: 0, n: 0}]));
for (const d of deals) {
  const a = tot.get(d.payer), b = tot.get(d.payee), x = d.amount_bn ?? 0;
  a.out += x; b.inn += x; a.n++; b.n++;
  if (d.certainty === "firm") { a.outFirm += x; b.innFirm += x; }
}
const R0 = Math.min(W, H) / 2 - 40;
const ring = {lab: 0.08, hyperscaler: 0.5, chips: 0.85, neocloud: 0.85, finance: 1};
const nodes = comps.filter(c => tot.get(c.id).n).map(c => ({...c, ...tot.get(c.id),
  r: 5 + Math.sqrt(tot.get(c.id).out + tot.get(c.id).inn) * 0.75}));
const byId = new Map(nodes.map(n => [n.id, n]));
// separate the arcs of deals between the same two companies
const seen = new Map();
const links = deals.map(d => {
  const k = [d.payer, d.payee].sort().join("|");
  const i = seen.get(k) ?? 0; seen.set(k, i + 1);
  return {...d, url: d.source, source: d.payer, target: d.payee, bend: (i + 1) * (d.payer < d.payee ? 1 : -1)};
});
const sim = d3.forceSimulation(nodes)
  .force("link", d3.forceLink(links).id(d => d.id).distance(90).strength(0.05))
  .force("charge", d3.forceManyBody().strength(-260))
  .force("collide", d3.forceCollide(d => d.r + 16))
  .force("radial", d3.forceRadial(d => ring[d.role] * R0, W / 2, H / 2).strength(0.9))
  .stop();
for (let i = 0; i < 400; i++) sim.tick();
for (const n of nodes) { n.x = Math.max(n.r + 4, Math.min(W - n.r - 4, n.x)); n.y = Math.max(n.r + 14, Math.min(H - n.r - 4, n.y)); }

const box = document.createElement("div");
box.style.cssText = `position:relative;font:${FONT};color:currentColor`;
// filters: one button per kind, and firm only
const bar = d3.select(box).append("div").style("display", "flex").style("flex-wrap", "wrap").style("gap", "6px").style("margin-bottom", "6px");
const on = new Set(Object.keys(KIND)); let firmOnly = false;
const btn = (label, color, click) => bar.append("button").style("font", FONT).style("cursor", "pointer").style("border-radius", "4px")
  .style("padding", "2px 8px").style("background", "transparent").style("color", "currentColor")
  .style("border", `1px solid ${color}`).html(label).on("click", click);
for (const [k, [label, color]] of Object.entries(KIND)) {
  const b = btn(`<span style="color:${color}">■</span> ${label}`, color, () => { on.has(k) ? on.delete(k) : on.add(k); b.style("opacity", on.has(k) ? 1 : 0.4); show(); });
}
const fb = btn("Firm only", "#a1a1aa", () => { firmOnly = !firmOnly; fb.style("background", firmOnly ? "#3f3f46" : "transparent"); show(); });

const svg = d3.select(box).append("svg").attr("width", W).attr("height", H).attr("viewBox", `0 0 ${W} ${H}`);
const defs = svg.append("defs");
for (const [k, [, color]] of Object.entries(KIND))
  defs.append("marker").attr("id", `arr-${k}`).attr("viewBox", "0 -4 8 8").attr("refX", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 9).attr("markerHeight", 9)
    .attr("orient", "auto").append("path").attr("d", "M0,-4L8,0L0,4").attr("fill", color);
const tip = d3.select(box).append("div").style("position", "absolute").style("pointer-events", "none").style("display", "none")
  .style("max-width", "340px").style("background", "var(--plot-background, #18181b)").style("border", "1px solid #71717a")
  .style("border-radius", "4px").style("padding", "6px 8px").style("font", FONT).style("line-height", "1.35");
const place = (ev, html) => {
  const [x, y] = d3.pointer(ev, box);
  tip.style("display", "block").html(html).style("left", `${Math.min(x + 14, W - 350)}px`).style("top", `${Math.min(y + 14, H - 120)}px`);
};
const path = (d) => {
  const s = d.source, t = d.target, dx = t.x - s.x, dy = t.y - s.y, len = Math.hypot(dx, dy) || 1;
  const k = 0.12 * d.bend * len, mx = (s.x + t.x) / 2 - dy / len * k, my = (s.y + t.y) / 2 + dx / len * k;
  // end on the payee's rim
  const ex = t.x - (t.x - mx) / Math.hypot(t.x - mx, t.y - my) * (t.r + 3), ey = t.y - (t.y - my) / Math.hypot(t.x - mx, t.y - my) * (t.r + 3);
  return `M${s.x},${s.y}Q${mx},${my} ${ex},${ey}`;
};
const width = (d) => d.amount_bn == null ? 1.2 : 1 + Math.sqrt(d.amount_bn) * 0.55;
const L = svg.append("g").attr("fill", "none").selectAll("a").data(links.sort((a, b) => (b.amount_bn ?? 0) - (a.amount_bn ?? 0))).join("a")
  .attr("href", d => d.url).attr("target", "_blank");
const P = L.append("path").attr("d", path).attr("stroke", d => KIND[d.type]?.[1] ?? "#888").attr("stroke-width", width)
  .attr("stroke-dasharray", d => DASH[d.certainty]).attr("stroke-opacity", 0.75).attr("marker-end", d => `url(#arr-${d.type})`)
  .style("cursor", "pointer")
  .on("mousemove", (ev, d) => place(ev, `<b>${esc(d.source.name)} → ${esc(d.target.name)}</b><br>${esc(KIND[d.type]?.[0])}: <b>${money(d.amount_bn)}</b> ${esc(d.measure)}<br>` +
    `<i>${esc(SURE[d.certainty])}</i> · ${esc(d.date)}<br>${esc(d.note)}<br><span style="opacity:.7">Click for the source</span>`))
  .on("mouseenter", function () { d3.select(this).attr("stroke-opacity", 1); })
  .on("mouseleave", function () { d3.select(this).attr("stroke-opacity", 0.75); tip.style("display", "none"); });
const N = svg.append("g").selectAll("g").data(nodes).join("g").attr("transform", d => `translate(${d.x},${d.y})`).style("cursor", "default");
N.append("circle").attr("r", d => d.r).attr("fill", d => ROLE[d.role][1]).attr("fill-opacity", 0.85).attr("stroke", "currentColor").attr("stroke-opacity", 0.4);
N.append("text").attr("y", d => -d.r - 4).attr("text-anchor", "middle").attr("fill", "currentColor").attr("font-weight", d => d.role === "lab" ? "bold" : null)
  .text(d => d.name.replace(/ \(.*\)$/, ""));
N.on("mouseenter", (ev, n) => {
  P.attr("stroke-opacity", d => d.source.id === n.id || d.target.id === n.id ? 0.95 : 0.06);
  place(ev, `<b>${esc(n.name)}</b> · ${esc(ROLE[n.role][0])}<br>Pays out ${money(+n.out.toFixed(1))} (firm ${money(+n.outFirm.toFixed(1))})<br>` +
    `Receives ${money(+n.inn.toFixed(1))} (firm ${money(+n.innFirm.toFixed(1))})<br>${n.n} deals${n.ticker ? ` · ${esc(n.ticker)}` : ""}`);
}).on("mouseleave", () => { show(); tip.style("display", "none"); });
function show() {
  L.style("display", d => on.has(d.type) && (!firmOnly || d.certainty === "firm") ? null : "none");
  P.attr("stroke-opacity", 0.75);
}
// legend: roles and line styles
const lg = svg.append("g").attr("transform", `translate(8,${H - 70})`);
Object.values(ROLE).forEach(([label, color], i) => {
  const g = lg.append("g").attr("transform", `translate(0,${i * 13})`);
  g.append("circle").attr("r", 5).attr("cx", 5).attr("fill", color);
  g.append("text").attr("x", 14).attr("y", 4).attr("fill", "currentColor").text(label);
});
const ls = svg.append("g").attr("transform", `translate(${W - 190},${H - 44})`);
[["firm", null], ["up to / conditional", "7,4"], ["reported / estimate / LOI", "2,4"]].forEach(([label, dash], i) => {
  const g = ls.append("g").attr("transform", `translate(0,${i * 14})`);
  g.append("line").attr("x2", 28).attr("stroke", "currentColor").attr("stroke-width", 2).attr("stroke-dasharray", dash);
  g.append("text").attr("x", 34).attr("y", 4).attr("fill", "currentColor").text(label);
});
show();
return box;