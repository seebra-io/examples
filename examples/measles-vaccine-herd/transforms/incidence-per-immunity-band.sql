-- Pooled incidence per immunity band: all cases over all person-years in the band (2010 on), and the
-- median country-year. Pooling weights big countries; the median shows the typical country.
SELECT band,
       COUNT(*) AS country_years,
       SUM(cases) AS cases,
       SUM(population) AS person_years,
       ROUND(1000000.0 * SUM(cases) / SUM(population), 1) AS pooled_per_million,
       ROUND(MEDIAN(per_million), 2) AS median_per_million,
       MIN(immune) AS immune_min,
       MAX(immune) AS immune_max
FROM data
GROUP BY band
ORDER BY band