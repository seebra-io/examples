# endoflife.date: one row per Python minor version. eoasFrom is the end of active (bugfix) support,
# eolFrom the end of security fixes; old releases have no bugfix date.
data.rows("result.releases")
    .select(version = col("name"),
            released = col("releaseDate").str.to_date("%Y-%m-%d"),
            bugfix_end = col("eoasFrom").str.to_date("%Y-%m-%d"),
            eol = col("eolFrom").str.to_date("%Y-%m-%d"),
            latest = col("latest").struct.field("name"),
            latest_date = col("latest").struct.field("date"),
            link = col("latest").struct.field("link"),
            pep = col("custom").struct.field("pep"))
    .with_columns(vkey = col("version").str.split(".").list.get(0, null_on_oob=True).cast(Int64, strict=False) * 100
                       + col("version").str.split(".").list.get(1, null_on_oob=True).cast(Int64, strict=False))
    .sort("vkey")