-- The world's series (WHO's GLOBAL rows): reported cases, MCV1 and MCV2 coverage, estimated immune share.
SELECT year, cases, mcv1, mcv2, immune, herd_low, herd_high, per_million
FROM data
WHERE iso3 = 'GLOBAL'
ORDER BY year