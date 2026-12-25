-- data: registry per country; data1: World Bank population; data2: APNIC IPv6-capable users.
-- World Bank aggregates (regions, income groups) have no registry match and drop out in the join;
-- 'EU' is a registry code for EU-wide holders, not a country.
SELECT r.cc, p.country, r.rir, p.population, p.pop_year,
       r.ipv4_addresses, r.ipv6_48s, r.asns, r.holders_any, r.holders_v4, r.holders_v6, r.holders_both,
       ROUND(r.ipv4_addresses * 1.0 / p.population, 3) AS ipv4_per_person,
       ROUND(r.asns * 1000000.0 / p.population, 2) AS asns_per_million,
       CASE WHEN r.holders_v4 > 0 THEN ROUND(100.0 * r.holders_both / r.holders_v4, 1) END AS v4_holders_with_v6_pc,
       a.ipv6_capable_pc, a.ipv6_preferred_pc, a.samples AS apnic_samples
FROM data r
JOIN data1 p ON r.cc = p.cc
LEFT JOIN data2 a ON r.cc = a.cc
WHERE p.population >= 100000 AND r.cc <> 'EU'
ORDER BY r.ipv4_addresses DESC