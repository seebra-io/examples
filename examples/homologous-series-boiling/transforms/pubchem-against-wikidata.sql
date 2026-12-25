-- Where the sources disagree: PubChem's kept value against Wikidata's median, and the spread among PubChem's own
-- sources, for every compound with both; largest disagreement first.
SELECT name, cid, formula, pubchem_tb_k, pubchem_text, pubchem_values, pubchem_spread_k, wd_tb_k, wd_values, wd_spread_k,
       pubchem_minus_wd, pubchem_page, wikidata_page
FROM data
WHERE pubchem_tb_k IS NOT NULL AND wd_tb_k IS NOT NULL
ORDER BY ABS(pubchem_minus_wd) DESC