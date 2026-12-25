# The mean seasonal cycle of one station (parameter station: MLO, BRW, SPO or GLOBAL), decade by decade
data.filter(col("station") == "{{station}}")
    .with_columns(decade = (col("year") // 10) * 10)
    .group_by("station", "site", "decade", "month")
    .agg(seasonal = col("seasonal").mean(), sd = col("seasonal").std(), years = col("year").n_unique())
    .with_columns(seasonal = col("seasonal").round(2), sd = col("sd").round(2))
    .sort("decade", "month")