data.rows("rows")
    .group_by("band")
    .agg(games = col("games").sum(), white = col("white").sum(), draws = col("draws").sum(), black = col("black").sum(),
         flags = col("time_forfeits").sum(), gap = col("elo_gap_sum").sum())
    .with_columns(band_label = when(col("band") == 600).then(lit("< 800")).when(col("band") == 2400).then(lit("2400+"))
                  .otherwise(concat_str([col("band").cast(String), (col("band") + 199).cast(String)], separator="–")),
                  white_pct = (100 * col("white") / col("games")).round(1),
                  draw_pct = (100 * col("draws") / col("games")).round(1),
                  black_pct = (100 * col("black") / col("games")).round(1),
                  # White's score: a win is 1, a draw 1/2
                  white_score = (100 * (col("white") + 0.5 * col("draws")) / col("games")).round(1),
                  flag_pct = (100 * col("flags") / col("games")).round(1),
                  mean_gap = (col("gap") / col("games")).round(1))
    .sort("band")