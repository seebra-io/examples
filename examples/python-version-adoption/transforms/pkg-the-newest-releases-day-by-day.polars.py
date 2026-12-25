# Daily share of each version, kept for the versions released within 400 days before the window
# opened (today 3.14 and 3.15) and pre-releases (3.16): how fast a new Python is picked up.
data.with_columns(share_pc = (100 * col("downloads") / col("downloads").sum().over("date")).round(3),
                  days_since_release = col("date").cast(Int64) - col("released").cast(Int64))
    .filter(col("released").is_null() | (col("released").cast(Int64) >= col("date").cast(Int64).min() - 400))
    .sort("vkey", "date")