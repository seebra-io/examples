-- Every country-year since 2010 with cases, coverage and population, for the scatter (about 2,800 points),
-- with a band of estimated immunity relative to the herd-immunity threshold.
SELECT iso3, country, region, year, mcv1, mcv2, cases, population, per_million, immune, herd_low, herd_high, who_page,
       CASE WHEN immune < 70 THEN '1: under 70%'
            WHEN immune < 80 THEN '2: 70-80%'
            WHEN immune < herd_low THEN '3: 80% to the threshold'
            WHEN immune < herd_high THEN '4: inside the threshold band'
            ELSE '5: above the band' END AS band
FROM data
WHERE iso3 <> 'GLOBAL' AND year >= 2010 AND cases IS NOT NULL AND immune IS NOT NULL AND population IS NOT NULL