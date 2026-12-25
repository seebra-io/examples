# Weeks start on Monday; the first and last weeks of the window are partial (days says how many).
data.with_columns(week = col("date").dt.truncate("1w"))
    .group_by("week", "version", "vkey")
    .agg(downloads = col("downloads").sum(), days = col("date").n_unique())
    .with_columns(share_pc = (100 * col("downloads") / col("downloads").sum().over("week")).round(2))
    .join(data1.select("version", "status", "eol"), on="version", how="left")
    .sort("week", "vkey")