# The seasonal cycle of every year in weekly means (53 points a year instead of 365), for the spaghetti plot
data.filter(col("year") >= 1979)
    .with_columns(week = (col("doy") - 1) // 7)
    .group_by("region", "year", "week")
    .agg(extent = col("extent").mean(), doy = col("doy").mean(), days = len())
    .with_columns(extent = col("extent").round(3), doy = col("doy").round(1))
    .sort("region", "year", "week")