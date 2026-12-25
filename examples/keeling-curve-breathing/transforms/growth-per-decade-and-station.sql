SELECT station, site, decade, COUNT(*) AS years,
       ROUND(AVG(growth), 2) AS growth_ppm_per_year,
       ROUND(MIN(growth), 2) AS slowest_year_ppm,
       ROUND(MAX(growth), 2) AS fastest_year_ppm,
       ROUND(MIN(annual), 1) AS start_ppm,
       ROUND(MAX(annual), 1) AS end_ppm
FROM data
GROUP BY station, site, decade
ORDER BY station, decade