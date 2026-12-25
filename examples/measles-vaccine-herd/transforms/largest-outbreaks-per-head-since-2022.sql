-- The 25 largest outbreaks per head since 2022 (countries over 1 million people), with coverage that year.
SELECT country, iso3, region, year, cases, per_million, mcv1, mcv2, immune, herd_low, who_page
FROM data
WHERE year >= 2022 AND iso3 <> 'GLOBAL' AND cases IS NOT NULL AND population >= 1000000
ORDER BY per_million DESC
LIMIT 25