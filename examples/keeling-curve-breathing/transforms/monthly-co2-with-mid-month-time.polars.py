# every monthly mean with its time at mid-month (decimal year), one row per station and month
data.with_columns(t = col("year") + (col("month") - 0.5) / 12)
    .sort("station", "year", "month")