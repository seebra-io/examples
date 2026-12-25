# The 25 most disturbed UTC days since 1932 by GFZ's daily Ap, with the day's highest Kp, G level and sunspot number
data.sort("ap", descending=True).head(25)
    .with_row_index("rank", offset=1)
    .select("rank", "date", "ap", "kp_max", "storm_intervals", "sn", "definitive",
            noaa_g = concat_str([lit("G"), col("g_max").cast(Utf8)]))