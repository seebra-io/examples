-- The fitted power law per series at each carbon number from n_min to n_max (the dashed curves).
WITH grid AS (SELECT DISTINCT n_c AS gn FROM data)
SELECT f.series, CAST(grid.gn AS DOUBLE) AS n, f.a * EXP(f.b * LN(CAST(grid.gn AS DOUBLE))) AS tb_fit
FROM data1 f CROSS JOIN grid
WHERE grid.gn >= f.n_min AND grid.gn <= f.n_max
ORDER BY f.series, n