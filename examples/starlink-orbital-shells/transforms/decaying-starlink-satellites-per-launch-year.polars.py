data.filter(col("constellation") == "Starlink")
    .group_by("launch_year")
    .agg(in_orbit = len(), decaying = (col("status").str.starts_with("decaying")).cast(Float64).sum(),
         raising = (col("status").str.starts_with("raising")).cast(Float64).sum(), median_alt = col("alt_km").median())
    .with_columns(decaying_share = (col("decaying") / col("in_orbit")).round(4), median_alt = col("median_alt").round(1))
    .sort("launch_year")