// Backlog in years of revenue: remaining performance obligations (contracted
// revenue not yet recognised; live from SEC where the quarter has it, else
// the filing) divided by the last twelve months' revenue. Oracle and
// CoreWeave have sold many years of their current revenue ahead, much of
// it to OpenAI.
const [bs, R] = Array.isArray(data) ? data : [];
const q = String(parameters?.quarter ?? "");
const rows = (bs ?? []).map(b => {
  const live = (R?.data ?? []).find(r => r.cik === b.cik);
  const rpo = live ? live.val / 1e9 : b.rpo_bn;
  return {company: b.company, rpo, rev: b.revenue_ttm_bn, years: rpo != null && b.revenue_ttm_bn ? rpo / b.revenue_ttm_bn : null,
    src: live ? `SEC frames ${q} (${live.end})` : `filing, ${b.period}`, note: b.note};
}).filter(d => d.years != null && d.years > 0.05);
const conc = {"Oracle": "More than half is OpenAI (BofA)", "CoreWeave": "OpenAI ~$22B and Meta ~$14B of it", "Amazon (AWS)": "AWS's backlog against all of Amazon's revenue"};
return Plot.plot({
  width: Math.max(640, fit?.width ?? 1000), height: Math.max(320, Math.min((fit?.height ?? 480) - 10, 60 + 34 * rows.length)),
  marginLeft: 150, marginRight: 260, style: {background: "transparent", color: "currentColor", fontSize: "11px"},
  x: {label: "Backlog ÷ revenue (TTM), years →", grid: true}, y: {domain: d3.sort(rows, d => -d.years).map(d => d.company), label: null},
  marks: [
    Plot.barX(rows, {x: "years", y: "company", fill: d => d.years > 5 ? "#e45756" : "#4c9be8", fillOpacity: 0.85, tip: true,
      title: d => `${d.company}\nBacklog $${d.rpo.toFixed(1)}B (${d.src})\nRevenue TTM $${d.rev}B\n${d.years.toFixed(1)} years${d.note ? "\n" + d.note : ""}`}),
    Plot.text(rows, {x: "years", y: "company", text: d => `${d.years.toFixed(1)} yrs · $${d3.format(",.0f")(d.rpo)}B${conc[d.company] ? " · " + conc[d.company] : ""}`, dx: 6, textAnchor: "start", fill: "currentColor"}),
    Plot.ruleX([0], {stroke: "currentColor"}),
  ],
});