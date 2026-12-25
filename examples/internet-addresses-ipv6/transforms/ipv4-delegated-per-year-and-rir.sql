SELECT year, rir, ipv4_addresses / 1000000.0 AS ipv4_millions, ipv4_blocks, ipv6_blocks, asns
FROM data
WHERE year >= 1983
ORDER BY year, rir