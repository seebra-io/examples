data.filter((col("method") == "Transit") & col("radius_re").is_between(0.5, 8.0) & (col("period_d") < {{max_period}}))
    # the sample: every transiting planet, or only those whose radius is known to better than max_rad_err (Fulton et al. 2017 used about 10%)
    .with_columns(precise = col("rel_radius_err") < {{max_rad_err}}, bin = (col("log_r") / 0.04).floor() * 0.04)
    .group_by("bin")
    .agg(all_transiting = len(), precise = col("precise").cast(Float64).sum())
    .with_columns(r_lo = lit(10.0).pow(col("bin")), r_hi = lit(10.0).pow(col("bin") + 0.04),
                  all_share = col("all_transiting") / col("all_transiting").sum(), precise_share = col("precise") / col("precise").sum())
    .with_columns(r_lo = col("r_lo").round(3), r_hi = col("r_hi").round(3), all_share = col("all_share").round(4), precise_share = col("precise_share").round(4))
    .sort("bin")