# Lag correlation: Pearson r between Kp in each hour (a 3-hour Kp holds for its 3 hours) and each driver
# measured at L1 `lag` hours earlier, for lags 0–24 h. Population moments: r = (E[xy] − E[x]E[y]) / (σx σy).
data.select("h", "kp")
    .join(data.with_row_index("o").filter(col("o") < 3).select(o = col("o").cast(Int64)), how="cross")
    .select(hour = col("h") + col("o"), kp = col("kp"))
    .join(data.with_row_index("l").filter(col("l") <= 24).select(lag = col("l").cast(Int64)), how="cross")
    .with_columns(h = col("hour") - col("lag"))
    .join(data1.select("h", "v", "bs", "vbs", "newell"), on="h")
    .group_by("lag")
    .agg(hours = len(), mk = col("kp").mean(), sk = col("kp").std(ddof=0),
         mv = col("v").mean(), sv = col("v").std(ddof=0), mkv = (col("kp") * col("v")).mean(),
         mb = col("bs").mean(), sb = col("bs").std(ddof=0), mkb = (col("kp") * col("bs")).mean(),
         me = col("vbs").mean(), se = col("vbs").std(ddof=0), mke = (col("kp") * col("vbs")).mean(),
         mn = col("newell").mean(), sn = col("newell").std(ddof=0), mkn = (col("kp") * col("newell")).mean())
    .select("lag", "hours",
            r_v = ((col("mkv") - col("mk") * col("mv")) / (col("sk") * col("sv"))).round(3),
            r_bs = ((col("mkb") - col("mk") * col("mb")) / (col("sk") * col("sb"))).round(3),
            r_vbs = ((col("mke") - col("mk") * col("me")) / (col("sk") * col("se"))).round(3),
            r_newell = ((col("mkn") - col("mk") * col("mn")) / (col("sk") * col("sn"))).round(3))
    .sort("lag")