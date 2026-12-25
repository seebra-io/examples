# Debt to the Penny (US Treasury, every business day since {{since}}) as one row
# per month: the month's last reading, in trillions of US$, split into debt held
# by the public and intragovernmental holdings (trust funds such as Social
# Security's, which the Treasury owes to itself).
data.rows("data")
    .select(day = col("record_date"), month = col("record_date").str.slice(0, 7),
            public_t = col("debt_held_public_amt").cast(Float64, strict=False) / 1e12,
            intragov_t = col("intragov_hold_amt").cast(Float64, strict=False) / 1e12,
            total_t = col("tot_pub_debt_out_amt").cast(Float64, strict=False) / 1e12)
    .filter(col("total_t").is_not_null())
    .sort("day")
    .group_by("month")
    .agg(day = col("day").last(), public_t = col("public_t").last(), intragov_t = col("intragov_t").last(),
         total_t = col("total_t").last(), readings = len())
    .sort("month")
    .with_columns(yoy_t = col("total_t") - col("total_t").shift(12), public_pct = 100 * col("public_t") / col("total_t"))
    .with_columns(yoy_pct = 100 * col("yoy_t") / (col("total_t") - col("yoy_t")))
    .with_columns(public_t = col("public_t").round(3), intragov_t = col("intragov_t").round(3), total_t = col("total_t").round(3),
                  yoy_t = col("yoy_t").round(3), yoy_pct = col("yoy_pct").round(1), public_pct = col("public_pct").round(1))