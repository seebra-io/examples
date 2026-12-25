# Growth rate: each complete year's mean minus the previous year's (ppm/yr), and the decade's mean growth
data.group_by("station", "site", "year").agg(n = len(), annual = col("ppm").mean())
    .filter(col("n") == 12)
    .sort("station", "year")
    .with_columns(growth = (col("annual") - col("annual").shift(1)).over("station"),
                  gap = (col("year") - col("year").shift(1)).over("station"))
    .filter(col("gap") == 1)
    .with_columns(decade = (col("year") // 10) * 10)
    .with_columns(decade_growth = col("growth").mean().over("station", "decade"),
                  decade_years = len().over("station", "decade"))
    .with_columns(annual = col("annual").round(2), growth = col("growth").round(2), decade_growth = col("decade_growth").round(2))
    .drop("n", "gap")
    .sort("station", "year")