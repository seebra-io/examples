data.rows("rows")
    .filter(col("family") == "{{opening}}")
    .group_by("band")
    .agg(games = col("games").sum(), white = col("white").sum(), draws = col("draws").sum(), black = col("black").sum(),
         flags = col("time_forfeits").sum())
    .join(data.rows("rows").group_by("band")
              .agg(all_games = col("games").sum(), all_white = col("white").sum(), all_draws = col("draws").sum()),
          on="band", how="left")
    .with_columns(opening = lit("{{opening}}"),
                  band_label = when(col("band") == 600).then(lit("< 800")).when(col("band") == 2400).then(lit("2400+"))
                  .otherwise(concat_str([col("band").cast(String), (col("band") + 199).cast(String)], separator="–")),
                  white_pct = (100 * col("white") / col("games")).round(1),
                  draw_pct = (100 * col("draws") / col("games")).round(1),
                  black_pct = (100 * col("black") / col("games")).round(1),
                  white_score = (100 * (col("white") + 0.5 * col("draws")) / col("games")).round(1),
                  all_score = (100 * (col("all_white") + 0.5 * col("all_draws")) / col("all_games")).round(1),
                  share_pct = (100 * col("games") / col("all_games")).round(2),
                  # standard error of a score, at most 50 / sqrt(n) percentage points (draws make it smaller)
                  se = (50 / col("games").sqrt()).round(1))
    .with_columns(score_vs_all = (col("white_score") - col("all_score")).round(1))
    .select("opening", "band", "band_label", "games", "share_pct", "white_pct", "draw_pct", "black_pct", "white_score", "se", "all_score", "score_vs_all", "flags")
    .sort("band")