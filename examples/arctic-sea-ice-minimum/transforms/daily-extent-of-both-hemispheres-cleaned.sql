-- NSIDC's daily files: a header with padded names (" Month", "     Extent"), then a units row
-- (YYYY, MM, DD, 10^6 sq km), so every column reads as text: drop the units row, trim, cast.
SELECT 'Arctic' AS region,
       TRY_CAST(TRIM("Year") AS INTEGER) AS year,
       TRY_CAST(TRIM(" Month") AS INTEGER) AS month,
       TRY_CAST(TRIM(" Day") AS INTEGER) AS day,
       TRY_CAST(TRIM("     Extent") AS DOUBLE) AS extent
FROM data WHERE "Year" <> 'YYYY'
UNION ALL
SELECT 'Antarctic' AS region,
       TRY_CAST(TRIM("Year") AS INTEGER) AS year,
       TRY_CAST(TRIM(" Month") AS INTEGER) AS month,
       TRY_CAST(TRIM(" Day") AS INTEGER) AS day,
       TRY_CAST(TRIM("     Extent") AS DOUBLE) AS extent
FROM data1 WHERE "Year" <> 'YYYY'
