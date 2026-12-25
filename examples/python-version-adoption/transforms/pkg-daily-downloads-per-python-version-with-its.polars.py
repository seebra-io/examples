# data: pypistats' answer; data1: the releases. 'null' (no version reported) goes; so do junk versions
# (3.32, 2.8: not a release and under 10,000 downloads in the window). A pre-release such as 3.16 stays.
data.rows("data")
    .filter(col("category") != "null")
    .select(version = col("category"), date = col("date").str.to_date("%Y-%m-%d"), downloads = col("downloads"))
    .join(data1.select("version", "released", "bugfix_end", "eol"), on="version", how="left")
    .filter(col("released").is_not_null() | (col("downloads").sum().over("version") >= 10000))
    .with_columns(vkey = col("version").str.split(".").list.get(0, null_on_oob=True).cast(Int64, strict=False) * 100
                       + col("version").str.split(".").list.get(1, null_on_oob=True).cast(Int64, strict=False))
    .sort("date", "vkey")