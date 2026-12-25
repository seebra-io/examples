-- One row per country (and the world) and year since 2000: WHO/UNICEF (WUENIC) coverage of the first and
-- second measles dose, reported cases, World Bank population, cases per million, and an estimate of the share
-- of the birth cohort made immune by vaccination: one dose protects about 93%, two about 97%
-- (WHO measles position paper 2017), so immune = 0.93 MCV1 + 0.04 MCV2 (MCV2 capped at MCV1; no MCV2 = 0).
-- The herd-immunity threshold 1 - 1/R0 for R0 = {{r0_low}} to {{r0_high}} is carried as herd_low and herd_high (%).
-- data: MCV1, data1: MCV2, data2: cases (WHO GHO OData), data3: WHO country names, data4: population.
WITH cov AS (
  SELECT SpatialDim AS iso3, TimeDim AS year, ParentLocation AS who_region, NumericValue AS mcv1,
         CASE WHEN SpatialDim = 'GLOBAL' THEN 'WLD' ELSE SpatialDim END AS wb_code
  FROM data
),
dose2 AS (SELECT SpatialDim AS m2_iso3, TimeDim AS m2_year, NumericValue AS mcv2 FROM data1),
reported AS (SELECT SpatialDim AS k_iso3, TimeDim AS k_year, NumericValue AS cases FROM data2),
names AS (SELECT Code AS n_iso3, Title AS who_name FROM data3),
pop AS (SELECT iso3 AS p_code, year AS p_year, population FROM data4),
joined AS (
  SELECT cov.iso3, cov.year, cov.who_region, cov.mcv1, dose2.mcv2, reported.cases, names.who_name, pop.population
  FROM cov
  LEFT JOIN dose2 ON dose2.m2_iso3 = cov.iso3 AND dose2.m2_year = cov.year
  LEFT JOIN reported ON reported.k_iso3 = cov.iso3 AND reported.k_year = cov.year
  LEFT JOIN names ON names.n_iso3 = cov.iso3
  LEFT JOIN pop ON pop.p_code = cov.wb_code AND pop.p_year = cov.year
)
SELECT iso3,
       CASE WHEN iso3 = 'GLOBAL' THEN 'World' ELSE COALESCE(who_name, iso3) END AS country,
       COALESCE(who_region, 'World') AS region,
       year, mcv1, mcv2, cases, population,
       ROUND(1000000.0 * cases / population, 2) AS per_million,
       ROUND(0.93 * mcv1 + 0.04 * LEAST(COALESCE(mcv2, 0.0), mcv1), 1) AS immune,
       CAST(ROUND(100.0 * (1.0 - 1.0 / {{r0_low}}), 1) AS DOUBLE) AS herd_low,
       CAST(ROUND(100.0 * (1.0 - 1.0 / {{r0_high}}), 1) AS DOUBLE) AS herd_high,
       CONCAT('https://www.who.int/countries/', LOWER(iso3), '/') AS who_page
FROM joined
ORDER BY iso3, year