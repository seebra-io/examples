# Vocabulary growth: where each word first appears in its book, and how many distinct words had appeared by then.
data.group_by("slot", "word").agg(first_at = col("pos").min())
    .sort("slot", "first_at")
    .with_row_index("i")
    .with_columns(vocab = col("i") - col("i").min().over("slot") + 1)
    .drop("i")