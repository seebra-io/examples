data.group_by("method")
    .agg(planets = len(),
         median_period_d = col("period_d").median(), median_radius_re = col("radius_re").median(), median_mass_me = col("mass_me").median(),
         median_k_ms = col("k_ms").median(), median_dist_pc = col("dist_pc").median(),
         share_k_below_1 = (col("k_ms") < 1).cast(Float64).mean(),
         share_mass_from_radius = (col("mass_kind") == "estimated from radius").cast(Float64).mean(),
         share_mass_measured = (col("mass_kind") == "measured").cast(Float64).mean(),
         first_year = col("disc_year").min())
    .with_columns(median_period_d = col("median_period_d").round(2), median_radius_re = col("median_radius_re").round(2), median_mass_me = col("median_mass_me").round(1),
                  median_k_ms = col("median_k_ms").round(2), median_dist_pc = col("median_dist_pc").round(0),
                  share_k_below_1 = col("share_k_below_1").round(3), share_mass_from_radius = col("share_mass_from_radius").round(3), share_mass_measured = col("share_mass_measured").round(3))
    .sort("planets", descending=True)