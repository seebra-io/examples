data.with_columns(alt_bin20 = (col("alt_km") / 20).floor() * 20)
    .group_by("constellation", "inc_shell", "alt_bin20")
    .agg(satellites = len(), median_alt = col("alt_km").median(), median_period_min = col("period_min").median(), launches = col("launch").n_unique())
    .with_columns(share_of_constellation = (col("satellites") / col("satellites").sum().over("constellation")).round(4),
                  median_alt = col("median_alt").round(1), median_period_min = col("median_period_min").round(2))
    .sort("constellation", "satellites", descending=[False, True])