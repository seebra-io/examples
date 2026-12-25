// Branching: every alkane isomer of C5–C8, boiling point against its number of branches (from the SMILES).
// The straight chain is ringed; the chosen group (parameter `group`, the dropdown) is drawn bold. Hover for
// the name, SMILES and how far below the straight chain it boils.
const [rows, eff] = data;
const style = {background: "transparent", color: "currentColor", fontSize: "12px"};
const group = String(parameters?.group ?? "C7");
const k = new Map(eff.map(e => [e.isomer_group, e]));
return Plot.plot({
  width: Math.max(560, fit?.width ?? 900), height: Math.max(360, (fit?.height ?? 500) - 10), marginLeft: 56, marginTop: 34, style,
  fx: {label: null, tickFormat: g => `${g}: ${k.get(g)?.isomers} isomers, ${k.get(g)?.k_per_branch} K per branch`},
  x: {label: "branches →", ticks: [0, 1, 2, 3, 4], tickFormat: "d", domain: [-0.5, 4.5]},
  y: {label: "↑ Tb (K)", grid: true},
  marks: [
    Plot.linearRegressionY(rows, {fx: "isomer_group", x: "branches", y: "tb_k", stroke: "#f97316", ci: 0}),
    Plot.dot(rows, {fx: "isomer_group", x: "branches", y: "tb_k", r: 5,
      fill: d => d.branches === 0 ? "none" : d.isomer_group === group ? "#4c9be8" : "#a1a1aa",
      stroke: d => d.isomer_group === group ? "#1d4ed8" : "#71717a", strokeWidth: d => d.branches === 0 ? 2 : 1,
      href: "pubchem_page", target: "_blank", tip: true,
      title: d => `${d.name} (${d.smiles})\nTb = ${d.tb_k} K (${d.tb_c} °C), ${d.below_straight} K against the straight chain\nfrom ${d.tb_from}`}),
  ],
});