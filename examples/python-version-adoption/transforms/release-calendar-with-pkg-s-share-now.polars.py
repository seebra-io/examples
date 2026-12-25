data.filter(col("vkey") >= 207)
    .join(data1.select("version", "share_now_pc", "last_30d", "status", "asof"), on="version", how="left")
    .sort("vkey")