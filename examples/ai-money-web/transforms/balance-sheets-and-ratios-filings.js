// Balance sheets from the filings (USD billions), with the ratios the board
// compares: debt to equity, net debt, capex against operating cash flow,
// backlog (remaining performance obligations) in years of revenue.
(() => {
  const c = Object.fromEntries(data.companies.map(x => [x.id, x]));
  const r = (x, d = 2) => x == null || !isFinite(x) ? null : +x.toFixed(d);
  return data.balance_sheets.map(b => ({company: c[b.company].name, id: b.company, ticker: c[b.company].ticker, cik: c[b.company].cik,
    role: c[b.company].role, period: b.period, debt_bn: b.debt, leases_bn: b.leases ?? null, cash_bn: b.cash, equity_bn: b.equity,
    assets_bn: b.assets, ocf_ttm_bn: b.ocf_ttm ?? null, capex_ttm_bn: b.capex_ttm ?? null, revenue_ttm_bn: b.revenue_ttm ?? null,
    rpo_bn: b.rpo ?? null, debt_to_equity: r(b.debt / b.equity), net_debt_bn: r(b.debt - b.cash, 1),
    capex_to_ocf: r(b.capex_ttm / b.ocf_ttm), rpo_years: r(b.rpo / b.revenue_ttm, 1), note: b.note ?? "", source: b.source}));
})()