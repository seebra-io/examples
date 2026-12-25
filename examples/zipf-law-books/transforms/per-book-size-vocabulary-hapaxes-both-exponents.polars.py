# One row per book: size, vocabulary, hapaxes, both exponents, and the vocabulary after the same number of words
# (n_common, the shortest book's length), the fair way to compare books of different lengths.
# data: freq, data1: heaps, data2: firsts, data3: books, data4: fits
data.group_by("slot", maintain_order=True)
    .agg(tokens = col("n").sum(), types = len(), hapax = (col("n") == 1).cast(Int64).sum(), dis = (col("n") == 2).cast(Int64).sum(),
         top_word = col("word").first(), top_share = col("freq").first())
    .join(data2.join(data.group_by("slot").agg(t = col("n").sum()).select(n_common = col("t").min()), how="cross")
               .filter(col("first_at") <= col("n_common"))
               .group_by("slot").agg(vocab_at_common = len(), n_common = col("n_common").first()), on="slot")
    .join(data1.group_by("slot").agg(heaps_beta = col("beta").first(), heaps_k = col("k").first()), on="slot")
    .join(data4.select("slot", zipf_s = col("s"), zipf_r2 = col("r2")), on="slot")
    .join(data3.select("slot", "id", "label", "title", "author", "language", "link"), on="slot")
    .with_columns(ttr = (col("types") / col("tokens")).round(4), hapax_share_of_types = (col("hapax") / col("types")).round(4),
                  hapax_share_of_tokens = (col("hapax") / col("tokens")).round(4), top_share = col("top_share").round(4),
                  zipf_s = col("zipf_s").round(3), zipf_r2 = col("zipf_r2").round(4), inverse_s = (1 / col("zipf_s")).round(3))
    .select("slot", "id", "label", "title", "author", "language", "tokens", "types", "ttr", "hapax", "dis", "hapax_share_of_types", "hapax_share_of_tokens",
            "n_common", "vocab_at_common", "zipf_s", "inverse_s", "zipf_r2", "heaps_beta", "heaps_k", "top_word", "top_share", "link")
    .sort("slot")