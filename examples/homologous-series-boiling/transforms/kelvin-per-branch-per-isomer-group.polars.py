# Per isomer group and branch count: mean drop below the straight chain; and per group, the least-squares
# slope of Tb on the branch count (kelvin per branch).
data.group_by("isomer_group")
    .agg(isomers = len(), mb = col("branches").cast(Float64).mean(), mt = col("tb_k").mean(),
         mbb = (col("branches") * col("branches")).cast(Float64).mean(), mbt = (col("branches") * col("tb_k")).mean(),
         lowest = col("tb_k").min(), highest = col("tb_k").max())
    .with_columns(k_per_branch = ((col("mbt") - col("mb") * col("mt")) / (col("mbb") - col("mb") * col("mb"))).round(2),
                  range_k = (col("highest") - col("lowest")).round(2))
    .select("isomer_group", "isomers", "k_per_branch", "range_k", "lowest", "highest")
    .sort("isomer_group")