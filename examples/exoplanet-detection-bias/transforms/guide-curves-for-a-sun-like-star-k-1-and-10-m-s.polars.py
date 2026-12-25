data.with_row_index("k").filter(col("k") < 61)
    .select(log_p = -1.0 + col("k").cast(Float64) * 0.1)
    .with_columns(period_d = lit(10.0).pow(col("log_p")))
    .with_columns(period_yr = col("period_d") / 365.25)
    # around a Sun-like star (1 M☉, 1 R☉): the mass that makes the star wobble at K, and the odds that the orbit transits
    .with_columns(mass_k1 = 317.83 * (1.0 / 28.4329) * col("period_yr").pow(1.0 / 3.0),
                  mass_k10 = 317.83 * (10.0 / 28.4329) * col("period_yr").pow(1.0 / 3.0),
                  p_transit_sun = 0.00465047 / col("period_yr").pow(2.0 / 3.0),
                  # the radius valley's centre as Van Eylen et al. (2018) fitted it: log₁₀ R = −0.09 log₁₀ P + 0.37
                  valley_r = lit(10.0).pow(0.37 - 0.09 * col("log_p")))
    .with_columns(mass_k1 = col("mass_k1").round(3), mass_k10 = col("mass_k10").round(3), p_transit_sun = col("p_transit_sun").round(5), valley_r = col("valley_r").round(3), period_d = col("period_d").round(3))