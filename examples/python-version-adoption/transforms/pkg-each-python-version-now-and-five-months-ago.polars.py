# Per version: downloads in the window's last 30 days (now) and first 30 days (then), each as a share of
# all versions, the change, the monthly growth rate of the share over the ~5 months between the two
# windows, the version's age and time to end of life on the last day (asof), and its support status then.
data.with_columns(day = col("date").cast(Int64))
    .with_columns(last_30d = when(col("day") > col("day").max() - 30).then(col("downloads")).otherwise(0),
                  first_30d = when(col("day") < col("day").min() + 30).then(col("downloads")).otherwise(0),
                  asof = col("date").max())
    .group_by("version", "vkey", "released", "bugfix_end", "eol", "asof")
    .agg(last_30d = col("last_30d").sum(), first_30d = col("first_30d").sum(), downloads_180d = col("downloads").sum())
    .with_columns(share_now_pc = (100 * col("last_30d") / col("last_30d").sum()).round(2),
                  share_then_pc = (100 * col("first_30d") / col("first_30d").sum()).round(2))
    .with_columns(change_pp = (col("share_now_pc") - col("share_then_pc")).round(2),
                  monthly_growth_pc = (100 * (((col("last_30d") / col("last_30d").sum()) / (col("first_30d") / col("first_30d").sum())).log() / 5).exp() - 100).round(1),
                  age_years = ((col("asof").cast(Int64) - col("released").cast(Int64)) / 365.25).round(2),
                  years_to_eol = ((col("eol").cast(Int64) - col("asof").cast(Int64)) / 365.25).round(2),
                  status = when(col("released").is_null()).then(lit("pre-release"))
                      .when(col("eol") <= col("asof")).then(lit("end of life"))
                      .when(col("bugfix_end").is_null() | (col("bugfix_end") <= col("asof"))).then(lit("security fixes only"))
                      .otherwise(lit("bugfix")))
    .sort("vkey")