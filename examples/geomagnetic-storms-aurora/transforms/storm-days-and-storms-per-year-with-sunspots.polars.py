# Per year: storm days by the day's highest G level, storms and strong storms started, 3-hour storm intervals,
# and the year's mean sunspot number and Ap. `days` < 365 marks the current, unfinished year.
data.group_by("year")
    .agg(days = len(), sn = col("sn").mean().round(1), ap = col("ap").mean().round(1),
         storm_days = (col("g_max") >= 1).sum(), g3plus_days = (col("g_max") >= 3).sum(),
         g1_days = (col("g_max") == 1).sum(), g2_days = (col("g_max") == 2).sum(), g3_days = (col("g_max") == 3).sum(),
         g4_days = (col("g_max") == 4).sum(), g5_days = (col("g_max") == 5).sum(),
         storms = col("storms_starting").sum(), strong_storms = col("strong_storms_starting").sum(),
         storm_intervals = col("storm_intervals").sum(), definitive_days = col("definitive").sum())
    .sort("year")