# Day of year (N = floor(275 m / 9) - K floor((m + 9) / 12) + d - 30, K = 1 in leap years, else 2),
# and NSIDC's 5-day trailing mean of the extent (the one its minimum and maximum use)
data.filter(col("extent").is_not_null() & col("year").is_not_null())
    .with_columns(doy = (275 * col("month")) // 9 - when(col("year") % 4 == 0).then(1).otherwise(2) * ((col("month") + 9) // 12) + col("day") - 30)
    .sort("region", "year", "month", "day")
    .with_columns(extent5 = ((col("extent") + col("extent").shift(1) + col("extent").shift(2) + col("extent").shift(3) + col("extent").shift(4)) / 5).over("region"))