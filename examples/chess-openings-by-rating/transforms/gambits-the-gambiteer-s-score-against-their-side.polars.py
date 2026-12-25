data.rows("rows")
    .group_by("band", "gambit")
    .agg(games = col("games").sum(), white = col("white").sum(), draws = col("draws").sum(), black = col("black").sum())
    .with_columns(band_games = col("games").sum().over("band"),
                  white_score = 100 * (col("white") + 0.5 * col("draws")) / col("games"))
    # the side's usual score: White's score in the band's non-gambit games
    .join(data.rows("rows").filter(col("gambit") == "none").group_by("band")
              .agg(bw = col("white").sum(), bd = col("draws").sum(), bn = col("games").sum())
              .select("band", base_white = 100 * (col("bw") + 0.5 * col("bd")) / col("bn")),
          on="band", how="left")
    .filter(col("gambit") != "none")
    .with_columns(side = when(col("gambit") == "white").then(lit("White gambits: King's, Danish, Blackmar-Diemer"))
                         .otherwise(lit("Black gambits: Englund, Elephant, Latvian, Benko")),
                  band_label = when(col("band") == 600).then(lit("< 800")).when(col("band") == 2400).then(lit("2400+"))
                  .otherwise(concat_str([col("band").cast(String), (col("band") + 199).cast(String)], separator="–")),
                  gambiteer_score = when(col("gambit") == "white").then(col("white_score")).otherwise(100 - col("white_score")),
                  side_baseline = when(col("gambit") == "white").then(col("base_white")).otherwise(100 - col("base_white")),
                  share_pct = (100 * col("games") / col("band_games")).round(2),
                  se = (50 / col("games").sqrt()).round(1))
    .with_columns(edge = (col("gambiteer_score") - col("side_baseline")).round(1),
                  gambiteer_score = col("gambiteer_score").round(1),
                  side_baseline = col("side_baseline").round(1))
    .select("side", "gambit", "band", "band_label", "games", "share_pct", "gambiteer_score", "side_baseline", "edge", "se")
    .sort("gambit", "band")