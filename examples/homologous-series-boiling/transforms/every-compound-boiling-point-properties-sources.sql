-- Every compound: the kept PubChem boiling point (PUG View snapshot) joined to PubChem's live properties and to
-- Wikidata's live value by CID. tb_k is PubChem's where it has one, else Wikidata's median (tb_from says which).
-- data: the snapshot's compounds, data1: properties, data2: Wikidata per CID.
WITH snap AS (
  SELECT cid AS s_cid, name, series, isomer_group, pubchem_tb_k, pubchem_text, pubchem_source, pubchem_values,
         pubchem_spread_k, pubchem_page
  FROM data
),
wd AS (SELECT cid AS w_cid, qid, wd_tb_k, wd_values, wd_spread_k FROM data2)
SELECT snap.s_cid AS cid, snap.name, snap.series, snap.isomer_group,
       data1.formula, data1.molar_mass, data1.smiles, data1.iupac, data1.n_c, data1.branches, data1.hbd, data1.hba, data1.xlogp,
       COALESCE(snap.pubchem_tb_k, wd.wd_tb_k) AS tb_k,
       ROUND(COALESCE(snap.pubchem_tb_k, wd.wd_tb_k) - 273.15, 2) AS tb_c,
       CASE WHEN snap.pubchem_tb_k IS NOT NULL THEN CONCAT('PubChem: ', snap.pubchem_source)
            WHEN wd.wd_tb_k IS NOT NULL THEN 'Wikidata (median)' END AS tb_from,
       snap.pubchem_tb_k, snap.pubchem_text, snap.pubchem_values, snap.pubchem_spread_k,
       wd.wd_tb_k, wd.wd_values, wd.wd_spread_k, ROUND(snap.pubchem_tb_k - wd.wd_tb_k, 2) AS pubchem_minus_wd,
       snap.pubchem_page,
       CONCAT('https://www.wikidata.org/wiki/', wd.qid) AS wikidata_page
FROM snap
JOIN data1 ON data1.cid = snap.s_cid
LEFT JOIN wd ON wd.w_cid = snap.s_cid
ORDER BY snap.series, data1.n_c, snap.isomer_group