data.join(data1.select("version", "released", "bugfix_end", "eol"), on="version", how="left")
    .with_columns(window_end = col("window_end").str.to_date("%Y-%m-%d"),
                  vkey = col("version").str.split(".").list.get(0, null_on_oob=True).cast(Int64, strict=False) * 100
                       + col("version").str.split(".").list.get(1, null_on_oob=True).cast(Int64, strict=False))
    .with_columns(share_pc = (100 * col("downloads_30d") / col("downloads_30d").sum().over("package")).round(2),
                  status = when(col("released").is_null()).then(lit("pre-release"))
                      .when(col("eol") <= col("window_end")).then(lit("end of life"))
                      .when(col("bugfix_end").is_null() | (col("bugfix_end") <= col("window_end"))).then(lit("security fixes only"))
                      .otherwise(lit("bugfix")))
    .sort("package", "vkey")