-- Per WHO region and year: reported cases, cases per million and population-weighted MCV1 and immunity
-- (only countries with both coverage and population count in the weights).
SELECT region, year,
       SUM(cases) AS cases,
       ROUND(1000000.0 * SUM(cases) / SUM(CASE WHEN cases IS NOT NULL THEN population END), 1) AS per_million,
       ROUND(SUM(mcv1 * population) / SUM(CASE WHEN mcv1 IS NOT NULL THEN population END), 1) AS mcv1,
       ROUND(SUM(immune * population) / SUM(CASE WHEN immune IS NOT NULL THEN population END), 1) AS immune,
       COUNT(cases) AS reporting
FROM data
WHERE iso3 <> 'GLOBAL' AND year >= 2010
GROUP BY region, year
ORDER BY region, year