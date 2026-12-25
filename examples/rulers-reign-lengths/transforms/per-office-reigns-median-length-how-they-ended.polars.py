# Per office (legendary emperors of Japan left out): how many reigns, how long (median, mean, longest), how they ended, and the Kaplan–Meier median (data1).
data.filter(col("legendary").not_())
    .group_by("office", "tradition")
    .agg(reigns = len(), first_start = col("start").min(), median_years = col("years").median(), mean_years = col("years").mean(),
         longest_years = col("years").max(), share_under_2y = (col("years") < 2).cast(Float64).mean(),
         killed_in_office = col("violent").sum(),
         manner_recorded = (col("death_kind") != "not recorded").cast(Int64).sum(),
         died_in_office = col("ending").str.starts_with("died in office").cast(Int64).sum() + col("violent").sum() + (col("ending") == "suicide or accident in office").cast(Int64).sum(),
         left_alive = (col("ending") == "left office alive").cast(Int64).sum(),
         still_reigning = col("current").cast(Int64).sum())
    .join(data1.filter(col("surv") <= 0.5).group_by("office").agg(km_median_years = col("t").min()), on="office", how="left")
    .with_columns(share_killed = (col("killed_in_office") / col("reigns")).round(3),
                  share_manner_recorded = (col("manner_recorded") / col("reigns")).round(3),
                  median_years = col("median_years").round(1), mean_years = col("mean_years").round(1), longest_years = col("longest_years").round(1),
                  share_under_2y = col("share_under_2y").round(3), first_start = col("first_start").floor().cast(Int64))
    .sort("median_years")