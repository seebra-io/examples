# The frequency spectrum: the share of a book's distinct words that occur exactly m times (m = 1 hapax legomena,
# 2 dis legomena, ...), against Lotka's 1/(m(m+1)), what Zipf's law with s = 1 predicts.
data.filter(col("n") <= 10)
    .group_by("slot", "n").agg(words = len(), types = col("types").first())
    .with_columns(share = (col("words") / col("types")).round(4), lotka = (1 / (col("n") * (col("n") + 1))).round(4))
    .join(data1.select("slot", "id", "label", "language"), on="slot")
    .rename({"n": "m"})
    .sort("slot", "m")