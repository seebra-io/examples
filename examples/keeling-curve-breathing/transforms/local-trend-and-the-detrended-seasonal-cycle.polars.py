# Detrending: each complete year's mean is the trend at mid-year; the local slope is the
# centred difference of the neighbouring years' means (ppm/yr), so the trend at month t is
# annual + (t - (year + 0.5)) * slope, and seasonal = ppm - trend.
# The first and last complete years have no neighbour on one side and drop out.
data.join(
        data.group_by("station", "year").agg(n = len(), annual = col("ppm").mean())
            .filter(col("n") == 12)
            .sort("station", "year")
            .with_columns(slope = (col("annual").shift(-1) - col("annual").shift(1)).over("station")
                                  / (col("year").shift(-1) - col("year").shift(1)).over("station")),
        on=["station", "year"], how="inner")
    .with_columns(trend = col("annual") + (col("t") - col("year") - 0.5) * col("slope"))
    .with_columns(seasonal = col("ppm") - col("trend"),
                  # NOAA's own de-seasonalised trend (Mauna Loa and global only): a check on ours
                  seasonal_noaa = col("ppm") - col("noaa_trend"))
    .filter(col("seasonal").is_not_null())
    .drop("n")
    .sort("station", "year", "month")