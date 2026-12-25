// Two ways to say "expensive", latest year with incomes (2015 = 100):
// x, house prices against rents; y, house prices against median household
// income (EU-SILC). Top right: prices outran both rents and incomes. Bottom
// right: prices outran rents, but incomes kept up. Hover for the indices.
// data: afford_latest {geo, country, year, hpi, rent, income_idx, ratio, price_to_income, rent_to_income, income_flag}
const rows = Array.isArray(data) ? data : [];
const pick = String(parameters?.country ?? "");
const flag = f => f === "b" ? " (break in the income series)" : f === "p" ? " (provisional)" : "";
const tip = d => `${d.country}, ${d.year}\nprice-to-rent ${d.ratio}, price-to-income ${d.price_to_income}\n` +
  `house prices ${d.hpi}, rents ${d.rent}, median income ${d.income_idx}${flag(d.income_flag)} (all 2015 = 100)\n` +
  `rent-to-income ${d.rent_to_income}: ${d.rent_to_income < 100 ? "rents rose less than incomes" : "rents rose more than incomes"}`;
return plot({
  inset: 20,
  x: {label: "price-to-rent ratio (2015 = 100) →", grid: true},
  y: {label: "↑ price-to-income ratio (2015 = 100)", grid: true},
  marks: [
    Plot.ruleX([100], {strokeDasharray: "4,3"}),
    Plot.ruleY([100], {strokeDasharray: "4,3"}),
    Plot.dot(rows, {x: "ratio", y: "price_to_income", r: d => d.geo === pick ? 8 : 5,
      fill: d => d.geo === pick ? "#e15759" : "#4e79a7", fillOpacity: 0.8, tip: true, title: tip}),
    Plot.text(rows, {x: "ratio", y: "price_to_income", text: "geo", dy: -10, fontSize: 10,
      fontWeight: d => d.geo === pick ? 700 : 400}),
  ],
});