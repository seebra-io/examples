# The alkane isomers C5-C8: each one's Tb against its straight-chain isomer (the n-alkane of the group), and its
# branch count from the SMILES. The chosen group ({{group}}) is flagged for the table.
data.filter(col("isomer_group").is_not_null() & col("tb_k").is_not_null())
    .with_columns(tb_straight = col("tb_k").max().over("isomer_group"))
    .with_columns(below_straight = (col("tb_k") - col("tb_straight")).round(2),
                  chosen = col("isomer_group") == "{{group}}")
    .sort("isomer_group", "branches", "tb_k")