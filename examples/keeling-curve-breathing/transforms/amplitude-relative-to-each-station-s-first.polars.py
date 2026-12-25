# Amplitude as a share of each station's first-decade mean (100 = its first ten years), with the
# fitted line on the same scale, so a 1 ppm cycle and a 19 ppm cycle share one axis
data.join(data1.select("station", "amp_first10", "slope_per_year", "intercept", "ppm_per_decade", "pct_of_start_per_decade", "p_value"),
          on="station", how="inner")
    .with_columns(rel = (100 * col("amplitude") / col("amp_first10")).round(1),
                  fit_rel = (100 * (col("intercept") + col("slope_per_year") * col("year")) / col("amp_first10")).round(1))
    .drop("intercept", "slope_per_year")
    .sort("station", "year")