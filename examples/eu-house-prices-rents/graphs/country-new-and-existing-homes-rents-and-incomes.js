// Drill down into the country in parameter `country` (the dropdown): its
// house prices for all, new and existing dwellings, its rents (HICP) and its
// median household income (EU-SILC, the year's income at mid-year), all
// 2015 = 100. Hover for a quarter's values.
// data[0]: country {quarter, all_dwellings, new_dwellings, existing_dwellings, rent, ratio, country}
// data[1]: afford {geo, year, income_idx, price_to_income, income_flag}
const [q, afford] = Array.isArray(data) ? data : [[], []];
const pick = String(parameters?.country ?? "");
const toDate = s => new Date(+s.slice(0, 4), (+s.slice(6) - 1) * 3, 1);
const name = (q || []).find(d => d.country)?.country ?? pick;
const series = [["all_dwellings", "house prices, all dwellings"], ["new_dwellings", "new dwellings"],
                ["existing_dwellings", "existing dwellings"], ["rent", "rents (HICP)"]];
const long = (q || []).flatMap(d => series.filter(([k]) => d[k] != null).map(([k, l]) => ({...d, date: toDate(d.quarter), what: l, v: d[k]})));
const inc = (afford || []).filter(d => d.geo === pick).map(d => ({...d, date: new Date(d.year, 6, 1), what: "median income (EU-SILC)", v: d.income_idx}));
const tip = d => d.what === "median income (EU-SILC)"
  ? `${name}, income year ${d.year}\nmedian equivalised net income ${d.income_idx} (2015 = 100)\nprice-to-income ${d.price_to_income}`
  : `${name}, ${d.quarter}: ${d.what} ${d.v.toFixed(1)}\nall dwellings ${d.all_dwellings ?? "–"}, new ${d.new_dwellings ?? "–"}, existing ${d.existing_dwellings ?? "–"}\nrents ${d.rent ?? "–"}, price-to-rent ${d.ratio ?? "–"}`;
const domain = [...series.map(s => s[1]), "median income (EU-SILC)"];
return plot({
  marginRight: 20,
  x: {label: null},
  y: {label: `↑ ${name}: index, 2015 = 100`, grid: true},
  color: {legend: true, domain, range: ["#4e79a7", "#76b7b2", "#a0cbe8", "#f28e2b", "#59a14f"]},
  marks: [
    Plot.ruleY([100], {strokeDasharray: "4,3"}),
    Plot.lineY(long, {x: "date", y: "v", stroke: "what", z: "what", strokeWidth: d => d.what === "house prices, all dwellings" ? 3 : 1.5}),
    Plot.line(inc, {x: "date", y: "v", stroke: "what", strokeWidth: 2, strokeDasharray: "5,3", marker: "circle"}),
    Plot.dot([...long, ...inc], Plot.pointer({x: "date", y: "v", fill: "what", r: 4, tip: true, title: tip})),
  ],
});