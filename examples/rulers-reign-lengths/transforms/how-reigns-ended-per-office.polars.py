# How each office's reigns ended, as counts and shares of its reigns (for the stacked bars).
data.group_by("office", "ending").agg(reigns = len())
    .with_columns(share = (col("reigns") / col("reigns").sum().over("office")).round(4), office_total = col("reigns").sum().over("office"))
    .sort("office", "ending")