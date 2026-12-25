// Every deal as a row: who pays whom, how much, how sure. Payer → payee is
// the way money goes (or would go); amounts are headline USD billions.
(() => {
  const name = Object.fromEntries(data.companies.map(c => [c.id, c.name]));
  const role = Object.fromEntries(data.companies.map(c => [c.id, c.role]));
  const sure = {firm: "firm", up_to: "up to", conditional: "conditional", loi: "letter of intent", reported: "press-reported", estimate: "estimate"};
  return data.deals.map(d => ({id: d.id, payer: name[d.payer], payee: name[d.payee], payer_id: d.payer, payee_id: d.payee,
    payer_role: role[d.payer], payee_role: role[d.payee], type: d.type.replace("_", " "), amount_bn: d.amount_bn,
    measure: d.measure, certainty: sure[d.certainty] ?? d.certainty, firm: d.certainty === "firm", date: d.date, note: d.note, source: d.source}));
})()