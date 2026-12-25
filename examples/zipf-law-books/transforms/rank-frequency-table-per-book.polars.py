# Rank-frequency table: every distinct word (type) of each book with its count n, ranked from the most frequent (rank 1).
# Ties are ranked alphabetically, so the hapaxes (n = 1) form a long flat step at the end.
data.group_by("slot", "word").agg(n = len())
    .sort("slot", "n", "word", descending=[False, True, False])
    .with_row_index("i")
    .with_columns(rank = col("i") - col("i").min().over("slot") + 1, tokens = col("n").sum().over("slot"), types = len().over("slot"))
    .with_columns(freq = col("n") / col("tokens"))
    .drop("i")