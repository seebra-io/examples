# Least-squares trend per hemisphere and measure, with its standard error, two-sided p-value
# (t, n - 2 df) and the {{base_from}}-{{base_to}} mean it is compared with
data.with_columns(dx = col("year") - col("year").mean().over("region", "measure"),
                  dy = col("value") - col("value").mean().over("region", "measure"))
    .group_by("region", "measure")
    .agg(years = len(), first_year = col("year").min(), last_year = col("year").max(),
         mean_year = col("year").mean(), mean_value = col("value").mean(),
         sxy = (col("dx") * col("dy")).sum(), sxx = col("dx").pow(2).sum(), syy = col("dy").pow(2).sum(),
         baseline = when((col("year") >= {{base_from}}) & (col("year") <= {{base_to}})).then(col("value")).mean())
    .with_columns(slope = col("sxy") / col("sxx"), r = col("sxy") / (col("sxx") * col("syy")).sqrt())
    .with_columns(intercept = col("mean_value") - col("slope") * col("mean_year"),
                  se = col("slope").abs() * ((1 / col("r").pow(2) - 1) / (col("years") - 2)).sqrt())
    .with_columns(per_decade = (10 * col("slope")).round(3), se_per_decade = (10 * col("se")).round(3),
                  pct_of_baseline_per_decade = (1000 * col("slope") / col("baseline")).round(2),
                  p_value = (2 * (1 - t_cdf((col("slope") / col("se")).abs(), col("years") - 2))).round(4),
                  baseline = col("baseline").round(2), r = col("r").round(2))
    .drop("sxy", "sxx", "syy", "se", "mean_year", "mean_value")
    .sort("region", "measure", descending=[True, False])