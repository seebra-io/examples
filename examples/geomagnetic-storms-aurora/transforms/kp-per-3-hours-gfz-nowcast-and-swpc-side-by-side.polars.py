# GFZ Potsdam's nowcast Kp comes as parallel arrays (datetime, Kp, status): one row per 3-hour interval,
# with SWPC's real-time Kp for the same interval beside it (left join on the interval's start).
# Kp in thirds (k3): 14 = 5-, 15 = 5o, 16 = 5+. The G level follows SWPC, which rounds Kp: 5- (4.67) is G1, 9- (8.67) is G5.
# h: hours since 1970-01-01 UTC, the clock the solar-wind step uses too.
data.rows("datetime").with_row_index("i").select("i", time = col("value").str.slice(0, 19))
    .join(data.rows("Kp").with_row_index("i").select("i", kp = col("value").cast(Float64)), on="i")
    .join(data.rows("status").with_row_index("i").select("i", status = col("value")), on="i")
    .join(data1.filter(col("observed") == "observed").select(time = col("time_tag"), kp_swpc = col("kp").cast(Float64)), on="time", how="left")
    .with_columns(k3 = (col("kp") * 3).round(0).cast(Int64), k3_swpc = (col("kp_swpc") * 3).round(0).cast(Int64),
                  h = col("time").str.slice(0, 10).str.to_date("%Y-%m-%d").cast(Int64) * 24 + col("time").str.slice(11, 2).cast(Int64))
    .with_columns(g = when(col("k3") >= 26).then(5).when(col("k3") >= 23).then(4).when(col("k3") >= 20).then(3).when(col("k3") >= 17).then(2).when(col("k3") >= 14).then(1).otherwise(0),
                  diff_thirds = col("k3_swpc") - col("k3"))
    .select("time", "h", "kp", "k3", "g", "status", "kp_swpc", "k3_swpc", "diff_thirds")
    .sort("time")