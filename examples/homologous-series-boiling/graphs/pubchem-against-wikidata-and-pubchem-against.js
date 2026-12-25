// Where the sources disagree: for each compound with both, PubChem's kept value minus Wikidata's median (dot),
// and the spread among PubChem's own sources' values (bar, from the snapshot). The 25 largest of either.
const rows = data.map(d => ({...d, worst: Math.max(Math.abs(d.pubchem_minus_wd), d.pubchem_spread_k ?? 0)}))
  .sort((a, b) => b.worst - a.worst).slice(0, 25);
const style = {background: "transparent", color: "currentColor", fontSize: "12px"};
return Plot.plot({
  width: Math.max(560, fit?.width ?? 900), height: Math.max(380, Math.min((fit?.height ?? 560) - 10, 60 + 20 * rows.length)),
  marginLeft: 150, style,
  x: {type: "symlog", label: "kelvin (symlog) →", grid: true, ticks: [-5, -1, 0, 1, 5, 10, 50, 100, 250], tickFormat: "~f"},
  y: {domain: rows.map(d => d.name), label: null},
  color: {legend: true, domain: ["spread among PubChem's sources", "PubChem − Wikidata"], range: ["#e4575666", "#4c9be8"]},
  marks: [
    Plot.ruleX([0]),
    Plot.barX(rows, {y: "name", x1: 0, x2: "pubchem_spread_k", fill: () => "spread among PubChem's sources", href: "pubchem_page", target: "_blank", tip: true,
      title: d => `${d.name}: ${d.pubchem_values} values from PubChem's kept sources span ${d.pubchem_spread_k} K\nkept: "${d.pubchem_text}" = ${d.pubchem_tb_k} K`}),
    Plot.dot(rows, {y: "name", x: "pubchem_minus_wd", fill: () => "PubChem − Wikidata", r: 5, href: "wikidata_page", target: "_blank", tip: true,
      title: d => `${d.name}: PubChem ${d.pubchem_tb_k} K, Wikidata ${d.wd_tb_k} K (median of ${d.wd_values}, spread ${d.wd_spread_k} K)\nclick: the Wikidata item`}),
  ],
});