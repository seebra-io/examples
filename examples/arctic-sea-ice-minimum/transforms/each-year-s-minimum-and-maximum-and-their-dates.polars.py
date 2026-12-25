# Each year's lowest and highest 5-day mean extent and the day they fell on
data.filter((col("year") >= 1979) & col("extent5").is_not_null())
    .group_by("region", "year")
    .agg(days = len(),
         min_extent = col("extent5").min(),
         min_doy = when(col("extent5") == col("extent5").min()).then(col("doy")).min(),
         max_extent = col("extent5").max(),
         max_doy = when(col("extent5") == col("extent5").max()).then(col("doy")).min())
    .sort("region", "year")