-- What the functional group adds: each member's Tb minus the n-alkane with the same carbon number (same skeleton),
-- and minus the n-alkane closest in molar mass (same size of electron cloud, roughly the same dispersion forces).
WITH alk AS (SELECT n_c AS a_n, tb_k AS alk_tb, molar_mass AS alk_m, name AS alk_name FROM data WHERE series = 'n-alkanes'),
s AS (SELECT * FROM data WHERE series <> 'n-alkanes'),
bymass AS (
  SELECT s.cid, alk.alk_tb AS alk_tb_m, alk.alk_name AS alk_name_m, ABS(alk.alk_m - s.molar_mass) AS dm
  FROM s CROSS JOIN alk
),
best AS (SELECT cid, MIN(dm) AS dm_min FROM bymass GROUP BY cid),
nearest AS (SELECT b.cid, FIRST(b.alk_tb_m) AS alk_tb_m, FIRST(b.alk_name_m) AS alk_name_m
            FROM bymass b JOIN best ON best.cid = b.cid AND b.dm = best.dm_min GROUP BY b.cid)
SELECT s.series, s.name, s.formula, s.n_c, s.molar_mass, s.hbd, s.tb_k, alk.alk_name, alk.alk_tb,
       ROUND(s.tb_k - alk.alk_tb, 2) AS offset_same_n,
       nearest.alk_name_m AS alk_same_mass, ROUND(s.tb_k - nearest.alk_tb_m, 2) AS offset_same_mass,
       s.pubchem_page
FROM s
JOIN alk ON alk.a_n = s.n_c
JOIN nearest ON nearest.cid = s.cid
ORDER BY s.series, s.n_c