data.filter(col("constellation") == "Starlink")
    # a shell: one inclination (0.5° bins) and a 25-km height band
    .with_columns(band = (col("alt_km") / 25).floor() * 25)
    .group_by("inc_shell", "band")
    .agg(satellites = len(), median_alt_km = col("alt_km").median(), alt_p10 = col("alt_km").quantile(0.1, "linear"), alt_p90 = col("alt_km").quantile(0.9, "linear"),
         median_period_min = col("period_min").median(), launches = col("launch").n_unique(), first_launch = col("launch").min(), last_launch = col("launch").max(),
         median_launch_year = col("launch_year").median())
    .filter(col("satellites") >= 20)
    .with_columns(height_band = concat_str([col("band").cast(Int64).cast(String), lit("–"), (col("band") + 25).cast(Int64).cast(String), lit(" km")]),
                  median_alt_km = col("median_alt_km").round(1), alt_p10 = col("alt_p10").round(1), alt_p90 = col("alt_p90").round(1), median_period_min = col("median_period_min").round(2))
    .select("inc_shell", "height_band", "satellites", "median_alt_km", "alt_p10", "alt_p90", "median_period_min", "launches", "first_launch", "last_launch", "median_launch_year")
    .sort("satellites", descending=True)