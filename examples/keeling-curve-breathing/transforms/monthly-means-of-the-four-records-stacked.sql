-- NOAA's four monthly records stacked, one row per station and month.
-- The CSVs open with a block of # comments (licence, notes) that the reader
-- skips; the in-situ files are space-separated. In-situ: -999.99 is missing
-- and a qcflag starting with * is rejected. Every column is named in every
-- part: polars-sql names unnamed constants alike, and they would collapse.
SELECT 'MLO' AS station, 'Mauna Loa, Hawaii (19.5°N, 3,397 m)' AS site, CAST(19.54 AS DOUBLE) AS lat,
       CAST("year" AS BIGINT) AS "year", CAST("month" AS BIGINT) AS "month", CAST(average AS DOUBLE) AS ppm,
       CASE WHEN deseasonalized > 0 THEN CAST(deseasonalized AS DOUBLE) ELSE NULL END AS noaa_trend,
       CASE WHEN ndays >= 0 THEN CAST(ndays AS BIGINT) ELSE NULL END AS days
FROM data WHERE average > 0
UNION ALL
SELECT 'GLOBAL' AS station, 'Global marine surface average' AS site, CAST(NULL AS DOUBLE) AS lat,
       CAST("year" AS BIGINT) AS "year", CAST("month" AS BIGINT) AS "month", CAST(average AS DOUBLE) AS ppm,
       CASE WHEN trend > 0 THEN CAST(trend AS DOUBLE) ELSE NULL END AS noaa_trend,
       CAST(NULL AS BIGINT) AS days
FROM data1 WHERE average > 0
UNION ALL
SELECT 'BRW' AS station, 'Utqiaġvik (Barrow), Alaska (71.3°N)' AS site, CAST(71.32 AS DOUBLE) AS lat,
       CAST("year" AS BIGINT) AS "year", CAST("month" AS BIGINT) AS "month", CAST(value AS DOUBLE) AS ppm,
       CAST(NULL AS DOUBLE) AS noaa_trend,
       CASE WHEN nvalue >= 0 THEN CAST(nvalue AS BIGINT) ELSE NULL END AS days
FROM data2 WHERE value > 0 AND qcflag NOT LIKE '*%'
UNION ALL
SELECT 'SPO' AS station, 'South Pole (90°S)' AS site, CAST(-89.98 AS DOUBLE) AS lat,
       CAST("year" AS BIGINT) AS "year", CAST("month" AS BIGINT) AS "month", CAST(value AS DOUBLE) AS ppm,
       CAST(NULL AS DOUBLE) AS noaa_trend,
       CASE WHEN nvalue >= 0 THEN CAST(nvalue AS BIGINT) ELSE NULL END AS days
FROM data3 WHERE value > 0 AND qcflag NOT LIKE '*%'