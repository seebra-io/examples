# APNIC's daily series, 30-day smoothed, one row a week (Mondays): about 690 rows instead of 4,800.
data.rows("data")
    .select(date = col("date").str.to_date("%Y-%m-%d"),
            capable_pc = col("30").struct.field("capable_pc").round(2),
            preferred_pc = col("30").struct.field("preferred_pc").round(2),
            samples_day = col("raw").struct.field("seen"))
    .filter(col("date").dt.weekday() == 1)
    .sort("date")