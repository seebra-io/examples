# Is the breathing deepening? Least-squares trend of the amplitude against the year, per station,
# with its standard error and two-sided p-value (t with n - 2 degrees of freedom), and the mean
# amplitude of the first and the last ten years.
data.with_columns(dx = col("year") - col("year").mean().over("station"),
                  dy = col("amplitude") - col("amplitude").mean().over("station"),
                  y0 = col("year").min().over("station"),
                  y1 = col("year").max().over("station"))
    .group_by("station", "site", "lat")
    .agg(years = len(), first_year = col("year").min(), last_year = col("year").max(),
         mean_year = col("year").mean(), mean_amp = col("amplitude").mean(),
         sxy = (col("dx") * col("dy")).sum(), sxx = col("dx").pow(2).sum(), syy = col("dy").pow(2).sum(),
         amp_first10 = when(col("year") < col("y0") + 10).then(col("amplitude")).mean(),
         amp_last10 = when(col("year") > col("y1") - 10).then(col("amplitude")).mean(),
         peak_month = col("peak_month").median(), trough_month = col("trough_month").median())
    .with_columns(slope_per_year = col("sxy") / col("sxx"), r = col("sxy") / (col("sxx") * col("syy")).sqrt())
    .with_columns(intercept = col("mean_amp") - col("slope_per_year") * col("mean_year"),
                  se = col("slope_per_year").abs() * ((1 / col("r").pow(2) - 1) / (col("years") - 2)).sqrt())
    .with_columns(ppm_per_decade = (10 * col("slope_per_year")).round(3), se_per_decade = (10 * col("se")).round(3),
                  pct_of_start_per_decade = (1000 * col("slope_per_year") / col("amp_first10")).round(1),
                  change_pct = (100 * (col("amp_last10") / col("amp_first10") - 1)).round(1),
                  p_value = (2 * (1 - t_cdf((col("slope_per_year") / col("se")).abs(), col("years") - 2))).round(4),
                  amp_first10 = col("amp_first10").round(2), amp_last10 = col("amp_last10").round(2), r = col("r").round(2))
    .drop("sxy", "sxx", "syy", "se", "mean_year", "mean_amp")
    .sort("lat", descending=True, nulls_last=True)