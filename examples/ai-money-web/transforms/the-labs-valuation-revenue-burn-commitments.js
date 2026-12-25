// The labs' own numbers: valuations, revenue, burn and commitments.
(() => {
  const c = Object.fromEntries(data.companies.map(x => [x.id, x.name]));
  return data.labs.map(l => ({company: c[l.company], metric: l.metric, value_bn: l.value_bn, date: l.date, note: l.note ?? "", source: l.source}));
})()