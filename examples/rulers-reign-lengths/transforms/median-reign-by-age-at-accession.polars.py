# Age at accession against reign length: the median reign per ten-year band of age (birth date known, legendary emperors left out).
data.filter(col("legendary").not_() & col("age_at_start").is_not_null() & (col("age_at_start") >= 0) & (col("age_at_start") < 90))
    .with_columns(age_band = (col("age_at_start") / 10).floor() * 10)
    .group_by("age_band")
    .agg(reigns = len(), median_years = col("years").median(), mean_years = col("years").mean(), killed = col("violent").sum())
    .with_columns(age_mid = col("age_band") + 5, median_years = col("median_years").round(1), mean_years = col("mean_years").round(1),
                  share_killed = (col("killed") / col("reigns")).round(3))
    .filter(col("reigns") >= 5)
    .sort("age_band")