SELECT rir, ipv4_addresses AS ipv4_available, asns AS asns_available
FROM data
WHERE status = 'available' AND rir <> 'iana'