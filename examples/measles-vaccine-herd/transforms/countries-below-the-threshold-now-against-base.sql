-- Who slipped: each country's estimated immune share in {{base_year}} against its latest year with coverage,
-- for those below the threshold's lower end now. 'slipped below' were at or above it in {{base_year}}.
WITH latest AS (SELECT MAX(year) AS last_year FROM data WHERE mcv1 IS NOT NULL AND iso3 <> 'GLOBAL'),
base AS (SELECT iso3, immune AS immune_base, mcv1 AS mcv1_base, mcv2 AS mcv2_base, cases AS cases_base
         FROM data WHERE year = {{base_year}}),
cur AS (SELECT d.* FROM data d CROSS JOIN latest l WHERE d.year = l.last_year)
SELECT cur.country, cur.iso3, cur.region, cur.year AS last_year,
       base.immune_base, cur.immune AS immune_now, ROUND(cur.immune - base.immune_base, 1) AS change,
       base.mcv1_base, cur.mcv1 AS mcv1_now, base.mcv2_base, cur.mcv2 AS mcv2_now,
       base.cases_base, cur.cases AS cases_now, cur.per_million AS per_million_now, cur.herd_low, cur.who_page,
       CASE WHEN base.immune_base >= cur.herd_low THEN 'slipped below' ELSE 'already below' END AS status
FROM cur JOIN base ON base.iso3 = cur.iso3
WHERE cur.immune < cur.herd_low AND cur.iso3 <> 'GLOBAL'
ORDER BY change