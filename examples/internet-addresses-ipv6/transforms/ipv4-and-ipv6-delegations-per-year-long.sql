SELECT year, rir, 'IPv4' AS family, ipv4_blocks AS delegations FROM data WHERE year >= 1999
UNION ALL
SELECT year, rir, 'IPv6' AS family, ipv6_blocks AS delegations FROM data WHERE year >= 1999
ORDER BY rir, year