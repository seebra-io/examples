# Monthly anomaly: each day's extent minus the {{base_from}}-{{base_to}} mean for that day of the year,
# averaged per month (a month in progress is compared day for day, not with a whole-month mean)
data.filter(col("year") >= 1979)
    .join(data.filter((col("year") >= {{base_from}}) & (col("year") <= {{base_to}}))
              .group_by("region", "doy").agg(clim = col("extent").mean()),
          on=["region", "doy"], how="inner")
    .with_columns(anomaly = col("extent") - col("clim"))
    .group_by("region", "year", "month")
    .agg(days = len(), extent = col("extent").mean(), clim = col("clim").mean(), anomaly = col("anomaly").mean())
    .filter(col("days") >= 5)
    .with_columns(anomaly_pct = (100 * col("anomaly") / col("clim")).round(1), anomaly = col("anomaly").round(3),
                  extent = col("extent").round(3), clim = col("clim").round(3))
    .sort("region", "year", "month")