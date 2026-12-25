# The rank-frequency curve thinned for drawing: every rank up to 10, then log-spaced bins (40 a decade),
# each keeping its best-ranked word; with the fitted Zipf line inside the fitting window.
data.with_columns(b = (col("rank").cast(Float64).log(10) * 40).floor())
    .group_by("slot", "b", maintain_order=True)
    .agg(rank = col("rank").min(), n = col("n").max(), word = col("word").first(), words_in_bin = len(), freq = col("freq").max(), tokens = col("tokens").first())
    .join(data1.select("slot", "s", "c", "rank_lo", "rank_hi"), on="slot")
    .join(data2.select("slot", "id", "label", "language", "link"), on="slot")
    .with_columns(fit_freq = when((col("rank") >= col("rank_lo")) & (col("rank") <= col("rank_hi"))).then(lit(10.0).pow(col("c") - col("s") * col("rank").cast(Float64).log(10))).otherwise(None),
                  share_pct = (100 * col("freq")).round(3))
    .with_columns(s = col("s").round(3))
    .drop("b", "c", "rank_lo", "rank_hi")
    .sort("slot", "rank")