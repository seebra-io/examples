-- One row per hemisphere, measure and year, so one Polars step fits all the trends
SELECT region, 'annual minimum (million km²)' AS measure, year, min_extent AS value FROM data
UNION ALL SELECT region, 'annual maximum (million km²)' AS measure, year, max_extent AS value FROM data
UNION ALL SELECT region, 'day of the minimum' AS measure, year, CAST(min_doy AS DOUBLE) AS value FROM data
UNION ALL SELECT region, 'day of the maximum' AS measure, year, CAST(max_doy AS DOUBLE) AS value FROM data
UNION ALL SELECT region, 'freeze-up day (back at the threshold)' AS measure, year, CAST(freeze_doy AS DOUBLE) AS value FROM data WHERE freeze_doy IS NOT NULL
