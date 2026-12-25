-- The chosen isomer group ({{group}}) for its table: highest boiling first.
SELECT name, iupac, smiles, branches, tb_k, tb_c, below_straight, tb_from, pubchem_text, pubchem_page, wikidata_page
FROM data
WHERE chosen
ORDER BY tb_k DESC