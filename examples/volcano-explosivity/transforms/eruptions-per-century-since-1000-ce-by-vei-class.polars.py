# The recording bias: confirmed eruptions per century since 1000 CE (to 2025), by VEI class, and the share of each
# century's eruptions dated from observation (written reports, later instruments and satellites) rather than from
# radiocarbon, tephra layers or ice cores.
data.filter(col("confirmed") & (col("year") >= 1000) & (col("year") <= 2025))
    .with_columns(century = (col("year") // 100) * 100,
                  vei_class = when(col("vei").is_null()).then(lit("VEI unknown")).when(col("vei") <= 2).then(lit("VEI 0–2"))
                              .when(col("vei") == 3).then(lit("VEI 3")).otherwise(lit("VEI 4+")))
    .group_by("century", "vei_class")
    .agg(eruptions = len(), observed = (col("dating") == "observed").sum())
    .with_columns(century_eruptions = col("eruptions").sum().over("century"), century_observed = col("observed").sum().over("century"),
                  years_in_century = when(col("century") == 2000).then(26).otherwise(100))
    .with_columns(per_century = (col("eruptions").cast(Float64) / col("years_in_century") * 100).round(1),
                  observed_share = (col("century_observed").cast(Float64) / col("century_eruptions")).round(3))
    .sort("century", "vei_class")