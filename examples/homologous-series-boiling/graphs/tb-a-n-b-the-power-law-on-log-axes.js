// The power law tested: ln Tb against ln n is a straight line of slope b if Tb = a·n^b. Dots: members from
// n = fit_from on; lines: the fit. Labels: b and R² per series (t_fit_check). Hover for the residual.
const SERIES = ["carboxylic acids", "1-alcohols", "1-amines", "aldehydes", "1-chloroalkanes", "n-alkanes", "1-alkenes"];
const RANGE = ["#e45756", "#f59e0b", "#b07cd8", "#3fb68b", "#4c9be8", "#71717a", "#a3a3a3"];
const style = {background: "transparent", color: "currentColor", fontSize: "12px"};
const W = Math.max(560, fit?.width ?? 900), Hh = Math.max(380, (fit?.height ?? 520) - 10);
const tip = d => `${d.name} (${d.formula}, ${d.molar_mass} g/mol)\nTb = ${d.tb_k} K (${d.tb_c} °C)\nfrom ${d.tb_from}${d.pubchem_text ? `: "${d.pubchem_text}"` : ""}`
  + `${d.ch2_increment != null ? `\n+${d.ch2_increment} K on the previous member` : ""}\nclick: PubChem's boiling-point section`;
const [rows, lines, check] = data;
const from = +(parameters?.fit_from ?? 2);
const fitOf = new Map(check.map(c => [c.series, c]));
const pts = rows.filter(d => d.n_c >= from);
return Plot.plot({
  width: W, height: Hh, marginLeft: 56, marginRight: 20, style,
  x: {type: "log", label: "carbon atoms n (log) →", grid: true, ticks: [1, 2, 3, 4, 6, 8, 10, 16], tickFormat: "d"},
  y: {type: "log", label: "↑ Tb (K, log)", grid: true, ticks: [150, 200, 250, 300, 400, 500], tickFormat: "d"},
  color: {domain: SERIES, range: RANGE},
  marks: [
    Plot.line(lines, {x: "n", y: "tb_fit", stroke: "series"}),
    Plot.dot(pts, {x: "n_c", y: "tb_k", fill: "series", r: 3.5, href: "pubchem_page", target: "_blank", tip: true,
      title: d => { const f = fitOf.get(d.series); const p = f.a_k * Math.pow(d.n_c, f.b_exponent);
        return `${d.name}: ${d.tb_k} K\nfit ${f.a_k}·n^${f.b_exponent} = ${p.toFixed(1)} K (residual ${(d.tb_k - p).toFixed(1)} K)`; }}),
    // the fits as a legend, steepest first
    ...SERIES.filter(s => fitOf.has(s)).sort((p, q) => fitOf.get(q).b_exponent - fitOf.get(p).b_exponent).map((s, i) =>
      Plot.text([s], {frameAnchor: "top-left", dx: 8, dy: 8 + 16 * i, fill: d => d,
        text: d => { const f = fitOf.get(d); return `${d}: Tb = ${f.a_k.toFixed(0)}·n^${f.b_exponent.toFixed(2)}, R² = ${f.r2_power.toFixed(3)}`; }})),
  ],
});