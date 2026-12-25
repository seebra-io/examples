// What the functional group adds over the hydrocarbon: each member's Tb minus the n-alkane with the same carbon
// number (left), and minus the n-alkane closest in molar mass (right, roughly the same dispersion forces).
const SERIES = ["carboxylic acids", "1-alcohols", "1-amines", "aldehydes", "1-chloroalkanes", "n-alkanes", "1-alkenes"];
const RANGE = ["#e45756", "#f59e0b", "#b07cd8", "#3fb68b", "#4c9be8", "#71717a", "#a3a3a3"];
const style = {background: "transparent", color: "currentColor", fontSize: "12px"};
const W = Math.max(560, fit?.width ?? 900), Hh = Math.max(380, (fit?.height ?? 520) - 10);
const tip = d => `${d.name} (${d.formula}, ${d.molar_mass} g/mol)\nTb = ${d.tb_k} K (${d.tb_c} °C)\nfrom ${d.tb_from}${d.pubchem_text ? `: "${d.pubchem_text}"` : ""}`
  + `${d.ch2_increment != null ? `\n+${d.ch2_increment} K on the previous member` : ""}\nclick: PubChem's boiling-point section`;
const long = data.flatMap(d => [
  {...d, what: "against the n-alkane with the same n", off: d.offset_same_n, ref: d.alk_name},
  {...d, what: "against the n-alkane of nearest molar mass", off: d.offset_same_mass, ref: d.alk_same_mass}]);
return Plot.plot({
  width: W, height: Hh, marginLeft: 56, marginTop: 30, style,
  fx: {label: null, domain: ["against the n-alkane with the same n", "against the n-alkane of nearest molar mass"]}, x: {label: "carbon atoms n →", grid: true},
  y: {label: "↑ Tb offset (K)", grid: true},
  color: {domain: SERIES.filter(s => s !== "n-alkanes"), range: RANGE.filter((c, i) => SERIES[i] !== "n-alkanes"), legend: true},
  marks: [
    Plot.ruleY([0]),
    Plot.line(long, {fx: "what", x: "n_c", y: "off", stroke: "series"}),
    Plot.dot(long, {fx: "what", x: "n_c", y: "off", fill: "series", r: 3.5, href: "pubchem_page", target: "_blank", tip: true,
      title: d => `${d.name} (${d.molar_mass} g/mol): ${d.tb_k} K\n${d.off > 0 ? "+" : ""}${d.off} K against ${d.ref}\nH-bond donors: ${d.hbd}`}),
  ],
});