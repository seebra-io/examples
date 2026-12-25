# Each country's latest quarter: price index, rent index, price-to-rent ratio
# (2015 = 100), where the ratio started (the first quarter fetched), its peak
# and when, how far it is from that peak, and the largest one-month jump in the
# rent index (over 10%: read the ratio with care); ranked by the ratio now.
data.sort("geo", "quarter")
    .group_by("geo")
    .agg(country = col("country").first(), quarter = col("quarter").last(), hpi = col("hpi").last(), rent = col("rent").last(),
         ratio = col("ratio").last(), first_quarter = col("quarter").first(), ratio_first = col("ratio").first(),
         peak_ratio = col("ratio").max(), low_ratio = col("ratio").min(), hpi_yoy = col("hpi_yoy").last(), rent_yoy = col("rent_yoy").last(),
         largest_rent_step_pct = col("max_step_pct").max())
    .join(data.filter(col("ratio") == col("ratio").max().over("geo")).unique(subset=["geo"], keep="first").select("geo", peak_quarter = col("quarter")),
          on="geo", how="left")
    .with_columns(from_peak_pct = (100 * (col("ratio") / col("peak_ratio") - 1)).round(1))
    .sort("ratio", descending=True)
    .with_row_index("i")
    .with_columns(rank = col("i") + 1)
    .drop("i")