# The 30 largest falls in estimated immunity among countries now below the threshold, for the dumbbell chart,
# with the count of countries in each status (n_status) for the legend.
data.with_columns(n_status = len().over("status"))
    .sort("change")
    .head(30)