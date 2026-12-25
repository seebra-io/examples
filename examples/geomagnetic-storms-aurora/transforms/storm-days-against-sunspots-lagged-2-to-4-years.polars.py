# Do storms follow the sunspot cycle, and how late? Pearson r between the mean sunspot number in year y and
# storm days in year y + lag, for lags −2 to +4 years, complete years only (1932–2025).
data.filter(col("days") >= 365).select("year", sn = col("sn").cast(Float64))
    .join(data.with_row_index("k").filter(col("k") < 7).select(lag = col("k").cast(Int64) - 2), how="cross")
    .with_columns(storm_year = col("year") + col("lag"))
    .join(data.filter(col("days") >= 365).select(storm_year = col("year"), d1 = col("storm_days").cast(Float64), d3 = col("g3plus_days").cast(Float64)),
          on="storm_year")
    .group_by("lag")
    .agg(years = len(), ms = col("sn").mean(), ss = col("sn").std(ddof=0),
         m1 = col("d1").mean(), s1 = col("d1").std(ddof=0), ms1 = (col("sn") * col("d1")).mean(),
         m3 = col("d3").mean(), s3 = col("d3").std(ddof=0), ms3 = (col("sn") * col("d3")).mean())
    .select("lag", "years",
            r_storm_days = ((col("ms1") - col("ms") * col("m1")) / (col("ss") * col("s1"))).round(3),
            r_strong_days = ((col("ms3") - col("ms") * col("m3")) / (col("ss") * col("s3"))).round(3))
    .sort("lag")