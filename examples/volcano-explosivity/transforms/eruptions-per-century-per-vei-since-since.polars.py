# Frequency against magnitude: confirmed eruptions per VEI that started from {{since}} to 2025, as rates per century,
# the rate of eruptions at least that large, and a typical tephra volume per eruption (VEI ≥ 2: 10^(VEI+5.5) m³, the
# geometric middle of the class, 10^(VEI+5) to 10^(VEI+6) m³), so rate × volume says which sizes erupt most material.
data.filter(col("confirmed") & col("vei").is_not_null() & (col("year") >= {{since}}) & (col("year") <= 2025))
    .group_by("vei")
    .agg(eruptions = len(), uncertain_vei = (col("vei_modifier") == "?").sum(), latest_year = col("year").max())
    .with_columns(window_years = lit(2026 - {{since}}))
    .sort("vei", descending=True)
    .with_columns(at_least = col("eruptions").cum_sum())
    .with_columns(per_century = (col("eruptions").cast(Float64) / col("window_years") * 100).round(3),
                  at_least_per_century = (col("at_least").cast(Float64) / col("window_years") * 100).round(3),
                  typical_tephra_m3 = when(col("vei") >= 2).then(lit(10.0).pow(col("vei") + 5.5)).otherwise(None))
    .with_columns(log_rate = col("per_century").log(10),
                  tephra_km3_per_century = (col("per_century") * col("typical_tephra_m3") / 1e9).round(2))
    .with_columns(tephra_share = (col("tephra_km3_per_century") / col("tephra_km3_per_century").sum()).round(3))
    .sort("vei")