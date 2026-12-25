// Boiling point against carbon number for seven homologous series (dots: measured, PubChem or Wikidata;
// dashed: the power law Tb = a·n^b fitted per series in t_fit). Hover a dot for the compound, its value and
// where it comes from; click it for PubChem's page.
const SERIES = ["carboxylic acids", "1-alcohols", "1-amines", "aldehydes", "1-chloroalkanes", "n-alkanes", "1-alkenes"];
const RANGE = ["#e45756", "#f59e0b", "#b07cd8", "#3fb68b", "#4c9be8", "#71717a", "#a3a3a3"];
const style = {background: "transparent", color: "currentColor", fontSize: "12px"};
const W = Math.max(560, fit?.width ?? 900), Hh = Math.max(380, (fit?.height ?? 520) - 10);
const tip = d => `${d.name} (${d.formula}, ${d.molar_mass} g/mol)\nTb = ${d.tb_k} K (${d.tb_c} °C)\nfrom ${d.tb_from}${d.pubchem_text ? `: "${d.pubchem_text}"` : ""}`
  + `${d.ch2_increment != null ? `\n+${d.ch2_increment} K on the previous member` : ""}\nclick: PubChem's boiling-point section`;
const [rows, lines] = data;
const last = SERIES.map(s => rows.filter(d => d.series === s).at(-1)).filter(Boolean);
return Plot.plot({
  width: W, height: Hh, marginLeft: 56, marginRight: 120, style,
  x: {label: "carbon atoms n →", grid: true, domain: [0.5, 16.5]},
  y: {label: "↑ normal boiling point Tb (K)", grid: true},
  color: {domain: SERIES, range: RANGE, legend: true},
  marks: [
    Plot.ruleY([273.15], {stroke: "#38bdf8", strokeDasharray: "2,3"}),
    Plot.text(["0 °C"], {x: 16.5, y: 273.15, dy: -6, textAnchor: "end", fill: "#38bdf8"}),
    Plot.line(lines, {x: "n", y: "tb_fit", stroke: "series", strokeDasharray: "4,3", strokeOpacity: 0.8}),
    Plot.line(rows, {x: "n_c", y: "tb_k", stroke: "series", z: "series", strokeOpacity: 0.35}),
    Plot.dot(rows, {x: "n_c", y: "tb_k", fill: "series", r: 4, href: "pubchem_page", target: "_blank", tip: true, title: tip}),
    Plot.text(last, {x: "n_c", y: "tb_k", text: "series", fill: "series", dx: 8, textAnchor: "start"}),
  ],
});