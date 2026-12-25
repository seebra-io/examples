-- Each member against both fits: predicted Tb, residual, and R^2 per series and law (power, log).
WITH pred AS (
  SELECT s.series, s.name, s.n_c, s.tb_k, f.a, f.b, f.c, f.d, f.vt, f.members, f.n_min, f.n_max,
         f.a * EXP(f.b * s.ln_n) AS tb_power, f.c + f.d * s.ln_n AS tb_log
  FROM data s JOIN data1 f ON f.series = s.series
  WHERE s.n_c >= f.n_min
)
SELECT series, MIN(members) AS members, MIN(n_min) AS n_min, MAX(n_max) AS n_max,
       ROUND(MIN(a), 2) AS a_k, ROUND(MIN(b), 4) AS b_exponent,
       ROUND(1 - AVG((tb_k - tb_power) * (tb_k - tb_power)) / MIN(vt), 5) AS r2_power,
       ROUND(SQRT(AVG((tb_k - tb_power) * (tb_k - tb_power))), 2) AS rmse_power_k,
       ROUND(MIN(c), 2) AS c_k, ROUND(MIN(d), 2) AS d_k,
       ROUND(1 - AVG((tb_k - tb_log) * (tb_k - tb_log)) / MIN(vt), 5) AS r2_log,
       ROUND(SQRT(AVG((tb_k - tb_log) * (tb_k - tb_log))), 2) AS rmse_log_k
FROM pred
GROUP BY series
ORDER BY b_exponent