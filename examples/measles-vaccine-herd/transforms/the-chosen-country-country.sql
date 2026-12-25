-- The chosen country ({{country}}), year by year.
SELECT country, iso3, region, year, mcv1, mcv2, immune, cases, per_million, population, herd_low, herd_high, who_page
FROM data
WHERE country = '{{country}}'
ORDER BY year