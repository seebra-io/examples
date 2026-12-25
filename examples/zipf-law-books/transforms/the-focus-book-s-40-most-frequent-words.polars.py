# The focus book's 40 most frequent words (parameter focus: its Gutenberg id), with what the fitted Zipf line predicts
# and Zipf's "constant" r · f: if f ∝ 1/r it stays put, here it drifts with s and with the function words.
data.join(data1.select("slot", "id", "label"), on="slot")
    .filter((col("id") == "{{focus}}") & (col("rank") <= 40))
    .join(data2.select("slot", "s", "c"), on="slot")
    .with_columns(zipf_n = (lit(10.0).pow(col("c") - col("s") * col("rank").cast(Float64).log(10)) * col("tokens")).round(0),
                  rank_x_freq = (col("rank") * col("freq")).round(4), share_pct = (100 * col("freq")).round(3))
    .select("label", "rank", "word", "n", "share_pct", "zipf_n", "rank_x_freq")
    .sort("rank")