# Completeness: the rate per century of each VEI class counted from a start year (1000, 1050, ... 1950) to 2025.
# Where the record is complete, moving the start later leaves the rate flat; where it is not, the rate climbs.
data.filter(col("confirmed") & col("vei").is_not_null() & (col("year") <= 2025))
    .join(data.with_row_index("k").filter(col("k") < 20).select(start = col("k").cast(Int64) * 50 + 1000), how="cross")
    .filter(col("year") >= col("start"))
    .with_columns(vei_class = when(col("vei") >= 5).then(lit("VEI 5+")).otherwise(concat_str([lit("VEI "), col("vei").cast(Utf8)])))
    .group_by("vei_class", "start")
    .agg(eruptions = len())
    .with_columns(per_century = (col("eruptions").cast(Float64) / (2026 - col("start")) * 100).round(3))
    .sort("vei_class", "start")