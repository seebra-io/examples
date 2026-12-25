# Every 3-hour Kp since 1932 as a row, in time order (the file keeps a day's eight Kp in thirds: 14 = 5-, 15 = 5o),
# its NOAA G level (SWPC rounds Kp: 5- is G1, 9- is G5) and where a storm starts (G1+ after a quieter interval;
# a strong storm: G3+ after below G3). Then one row per UTC day: its highest Kp and G level, storm intervals
# and storm starts, with GFZ's daily Ap and sunspot number.
data.select("date", "ap", "sn", "definitive", k = col("kp_thirds").str.split(" "))
    .explode("k")
    .with_row_index("i")
    .with_columns(k3 = col("k").cast(Int64))
    .with_columns(g = when(col("k3") >= 26).then(5).when(col("k3") >= 23).then(4).when(col("k3") >= 20).then(3).when(col("k3") >= 17).then(2).when(col("k3") >= 14).then(1).otherwise(0))
    .with_columns(prev_g = col("g").shift(1).fill_null(0))
    .with_columns(onset = (col("g") >= 1) & (col("prev_g") < 1), onset_strong = (col("g") >= 3) & (col("prev_g") < 3))
    .group_by("date")
    .agg(ap = col("ap").first(), sn = col("sn").first(), definitive = col("definitive").first(),
         kp_max_thirds = col("k3").max(), g_max = col("g").max(), storm_intervals = (col("g") >= 1).sum(),
         storms_starting = col("onset").sum(), strong_storms_starting = col("onset_strong").sum())
    .with_columns(year = col("date").str.slice(0, 4).cast(Int64), kp_max = (col("kp_max_thirds").cast(Float64) / 3).round(2))
    .sort("date")