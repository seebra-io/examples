// Round trips: pairs of companies with money going both ways (A pays B and
// B pays A, in any form), with each direction's total and what it is.
(() => {
  const rows = data;
  const key = (a, b) => [a, b].sort().join("|");
  const m = new Map();
  for (const d of rows) {
    const k = key(d.payer_id, d.payee_id);
    const [a, b] = k.split("|");
    const p = m.get(k) ?? {a, b, a_name: null, b_name: null, a_to_b: 0, b_to_a: 0, a_to_b_deals: [], b_to_a_deals: []};
    const dir = d.payer_id === a ? "a_to_b" : "b_to_a";
    if (d.payer_id === a) p.a_name = d.payer, p.b_name = d.payee; else p.a_name = d.payee, p.b_name = d.payer;
    p[dir] += d.amount_bn ?? 0;
    p[dir + "_deals"].push(`${d.type}${d.amount_bn != null ? ` $${d.amount_bn}B` : ""} (${d.certainty})`);
    m.set(k, p);
  }
  return [...m.values()].filter(p => p.a_to_b_deals.length && p.b_to_a_deals.length)
    .map(p => ({pair: `${p.a_name} ⇄ ${p.b_name}`, a: p.a_name, b: p.b_name, a_to_b_bn: +p.a_to_b.toFixed(1), b_to_a_bn: +p.b_to_a.toFixed(1),
      a_to_b: p.a_to_b_deals.join("; "), b_to_a: p.b_to_a_deals.join("; ")}))
    .sort((x, y) => (y.a_to_b_bn + y.b_to_a_bn) - (x.a_to_b_bn + x.b_to_a_bn));
})()