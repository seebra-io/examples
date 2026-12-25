// The CH2 increment: how much each added CH2 raises the boiling point (Tb(n) − Tb(n−1)), per series.
// Hover for the pair of compounds.
const SERIES = ["carboxylic acids", "1-alcohols", "1-amines", "aldehydes", "1-chloroalkanes", "n-alkanes", "1-alkenes"];
const RANGE = ["#e45756", "#f59e0b", "#b07cd8", "#3fb68b", "#4c9be8", "#71717a", "#a3a3a3"];
const style = {background: "transparent", color: "currentColor", fontSize: "12px"};
const W = Math.max(560, fit?.width ?? 900), Hh = Math.max(380, (fit?.height ?? 520) - 10);
const tip = d => `${d.name} (${d.formula}, ${d.molar_mass} g/mol)\nTb = ${d.tb_k} K (${d.tb_c} °C)\nfrom ${d.tb_from}${d.pubchem_text ? `: "${d.pubchem_text}"` : ""}`
  + `${d.ch2_increment != null ? `\n+${d.ch2_increment} K on the previous member` : ""}\nclick: PubChem's boiling-point section`;
const rows = data.filter(d => d.ch2_increment != null);
return Plot.plot({
  width: W, height: Hh, marginLeft: 56, style,
  x: {label: "carbon atoms n (step from n − 1) →", grid: true},
  y: {label: "↑ ΔTb per added CH₂ (K)", grid: true, domain: [0, 80]},
  color: {domain: SERIES, range: RANGE, legend: true},
  marks: [
    Plot.line(rows, {x: "n_c", y: "ch2_increment", stroke: "series", strokeWidth: d => d.series === "n-alkanes" ? 2.5 : 1.2}),
    Plot.dot(rows, {x: "n_c", y: "ch2_increment", fill: "series", r: 3.5, href: "pubchem_page", target: "_blank", tip: true,
      title: d => `${d.name}: +${d.ch2_increment} K on its predecessor\nTb = ${d.tb_k} K (${d.tb_from})`}),
  ],
});