# Freeze-up: the first day after the minimum when the 5-day extent is back at {{freeze_at}} million km²,
# joined to the year's extremes
data1.join(
        data.join(data1.select("region", "year", "min_doy"), on=["region", "year"], how="inner")
            .filter((col("doy") > col("min_doy")) & (col("extent5") >= {{freeze_at}}))
            .group_by("region", "year")
            .agg(freeze_doy = col("doy").min()),
        on=["region", "year"], how="left")
    .with_columns(min_extent = col("min_extent").round(3), max_extent = col("max_extent").round(3),
                  range = (col("max_extent") - col("min_extent")).round(3))
    .sort("region", "year")