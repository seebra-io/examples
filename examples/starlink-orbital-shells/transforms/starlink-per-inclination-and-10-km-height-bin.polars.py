data.filter(col("constellation") == "Starlink")
    .group_by("inc_shell", "alt_bin")
    .agg(satellites = len(), median_alt = col("alt_km").median(), launches = col("launch").n_unique(),
         first_launch = col("launch").min(), last_launch = col("launch").max(), decaying = (col("status").str.starts_with("decaying")).cast(Float64).sum())
    .with_columns(share = col("satellites") / col("satellites").sum(), median_alt = col("median_alt").round(1))
    .with_columns(share = col("share").round(4))
    .sort("satellites", descending=True)