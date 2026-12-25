# HICP actual rentals for housing (prc_hicp_minr, COICOP 2018 CP041: rents paid
# by tenants, 2015 = 100), monthly, averaged to quarters so they line up with
# the house price index. Only complete quarters (three months) are kept.
# max_step_pct: the largest one-month change in the quarter, so a break in the
# series (a method change, a regulated reset) shows instead of hiding in a mean.
data.select(geo = col("geo"), month = col("TIME_PERIOD"), rent = col("OBS_VALUE").cast(Float64))
    .filter(col("rent").is_not_null())
    .sort("geo", "month")
    .with_columns(step_pct = 100 * (col("rent") / col("rent").shift(1).over("geo") - 1))
    .with_columns(quarter = concat_str([col("month").str.slice(0, 4), lit("-Q"),
                                        ((col("month").str.slice(5, 2).cast(Int64) + 2) // 3).cast(Utf8)]))
    .group_by("geo", "quarter")
    .agg(rent = col("rent").mean(), months = len(), max_step_pct = col("step_pct").max().round(1))
    .filter(col("months") == 3)
    .sort("geo", "quarter")