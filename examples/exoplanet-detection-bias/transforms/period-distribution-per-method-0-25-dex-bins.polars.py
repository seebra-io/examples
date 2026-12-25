data.filter(col("log_p").is_not_null())
    .with_columns(bin = (col("log_p") / 0.25).floor() * 0.25)
    .group_by("method", "bin")
    .agg(planets = len(), median_p_transit = col("p_transit").median())
    .with_columns(share = col("planets") / col("planets").sum().over("method"),
                  in_method = col("planets").sum().over("method"),
                  p_lo = lit(10.0).pow(col("bin")), p_hi = lit(10.0).pow(col("bin") + 0.25))
    .with_columns(share = col("share").round(4), p_lo = col("p_lo").round(3), p_hi = col("p_hi").round(3), median_p_transit = col("median_p_transit").round(4))
    .sort("method", "bin")