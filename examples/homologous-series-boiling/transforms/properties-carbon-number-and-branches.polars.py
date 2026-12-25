# PubChem's computed properties, one row per compound: formula, molar mass, SMILES, H-bond donors.
# Carbon number from the formula (the digits after C, "C" alone is 1); branches from the SMILES (one "(" per branch).
data.rows("PropertyTable.Properties")
    .select(cid = col("CID").cast(Int64), formula = col("MolecularFormula"), molar_mass = col("MolecularWeight").cast(Float64),
            smiles = col("SMILES"), iupac = col("IUPACName"), hbd = col("HBondDonorCount"), hba = col("HBondAcceptorCount"),
            xlogp = col("XLogP"), tpsa = col("TPSA"))
    .with_columns(c_part = col("formula").str.split("H").list.get(0))
    .with_columns(n_c = when(col("c_part") == "C").then(lit(1)).otherwise(col("c_part").str.slice(1).cast(Int64, strict=False)),
                  branches = col("smiles").str.len_chars() - col("smiles").str.replace_all("(", "", literal=True).str.len_chars())
    .drop("c_part")