-- Eurostat's house price index (prc_hpi_q: all dwellings, new and existing,
-- 2015 = 100), one row per country and quarter, with the country's name.
-- SDMX-CSV from Eurostat's SDMX 2.1 API arrives flat (one observation per
-- row), so no JSON-stat unpacking is needed.
SELECT geo,
       CASE
       WHEN geo = 'EU27_2020' THEN 'EU-27'
       WHEN geo = 'AT' THEN 'Austria'
       WHEN geo = 'BE' THEN 'Belgium'
       WHEN geo = 'BG' THEN 'Bulgaria'
       WHEN geo = 'CY' THEN 'Cyprus'
       WHEN geo = 'CZ' THEN 'Czechia'
       WHEN geo = 'DE' THEN 'Germany'
       WHEN geo = 'DK' THEN 'Denmark'
       WHEN geo = 'EE' THEN 'Estonia'
       WHEN geo = 'ES' THEN 'Spain'
       WHEN geo = 'FI' THEN 'Finland'
       WHEN geo = 'FR' THEN 'France'
       WHEN geo = 'HR' THEN 'Croatia'
       WHEN geo = 'HU' THEN 'Hungary'
       WHEN geo = 'IE' THEN 'Ireland'
       WHEN geo = 'IT' THEN 'Italy'
       WHEN geo = 'LT' THEN 'Lithuania'
       WHEN geo = 'LU' THEN 'Luxembourg'
       WHEN geo = 'LV' THEN 'Latvia'
       WHEN geo = 'MT' THEN 'Malta'
       WHEN geo = 'NL' THEN 'Netherlands'
       WHEN geo = 'PL' THEN 'Poland'
       WHEN geo = 'PT' THEN 'Portugal'
       WHEN geo = 'RO' THEN 'Romania'
       WHEN geo = 'SE' THEN 'Sweden'
       WHEN geo = 'SI' THEN 'Slovenia'
       WHEN geo = 'SK' THEN 'Slovakia'
       WHEN geo = 'NO' THEN 'Norway'
       ELSE geo END AS country,
       TIME_PERIOD AS quarter,
       CAST(SUBSTR(TIME_PERIOD, 1, 4) AS INTEGER) AS year,
       CAST(OBS_VALUE AS DOUBLE) AS hpi,
       OBS_FLAG AS hpi_flag
FROM data
WHERE OBS_VALUE IS NOT NULL
ORDER BY geo, quarter