-- The bills slide's two panels as long rows: the share of bills (top) and the
-- two average rates (bottom), one row per month and measure.
SELECT month, 'Bills, % of marketable debt held by the public' AS panel, 'bills share' AS measure, bills_pct AS value, bills_b, marketable_b FROM data
UNION ALL
SELECT month, 'Average interest rate (%)' AS panel, 'on bills' AS measure, bills_rate AS value, bills_b, marketable_b FROM data
UNION ALL
SELECT month, 'Average interest rate (%)' AS panel, 'on all marketable debt' AS measure, all_rate AS value, bills_b, marketable_b FROM data
ORDER BY panel, measure, month