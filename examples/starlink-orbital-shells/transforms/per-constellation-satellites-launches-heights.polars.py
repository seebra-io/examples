data.group_by("constellation")
    .agg(satellites = len(), launches = col("launch").n_unique(), first_launch = col("launch").min(), last_launch = col("launch").max(),
         median_alt_km = col("alt_km").median(), alt_p10 = col("alt_km").quantile(0.1, "linear"), alt_p90 = col("alt_km").quantile(0.9, "linear"),
         median_period_min = col("period_min").median(), inclinations = col("inc_shell").n_unique(),
         below_400_km = (col("alt_km") < 400).cast(Float64).sum(), newest_epoch = col("epoch_day").max())
    .with_columns(median_alt_km = col("median_alt_km").round(1), alt_p10 = col("alt_p10").round(1), alt_p90 = col("alt_p90").round(1), median_period_min = col("median_period_min").round(2))
    .sort("satellites", descending=True)