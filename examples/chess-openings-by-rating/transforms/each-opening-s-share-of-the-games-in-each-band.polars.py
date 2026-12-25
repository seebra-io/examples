data.rows("rows")
    .group_by("band", "family")
    .agg(games = col("games").sum(), white = col("white").sum(), draws = col("draws").sum())
    .with_columns(band_games = col("games").sum().over("band"),
                  family_games = col("games").sum().over("family"),
                  hi = when(col("band") >= 2000).then(col("games")).otherwise(0).sum().over("family"),
                  lo = when(col("band") < 1200).then(col("games")).otherwise(0).sum().over("family"),
                  all_hi = when(col("band") >= 2000).then(col("games")).otherwise(0).sum(),
                  all_lo = when(col("band") < 1200).then(col("games")).otherwise(0).sum())
    .with_columns(band_label = when(col("band") == 600).then(lit("< 800")).when(col("band") == 2400).then(lit("2400+"))
                  .otherwise(concat_str([col("band").cast(String), (col("band") + 199).cast(String)], separator="–")),
                  share_pct = (100 * col("games") / col("band_games")).round(2),
                  white_score = (100 * (col("white") + 0.5 * col("draws")) / col("games")).round(1),
                  # log2 of (share among 2000+ players) / (share below 1200): +1 = twice as common among the strong
                  tilt = ((col("hi") / col("all_hi")) / (col("lo") / col("all_lo"))).log(2).round(2))
    .filter(col("family_games") >= 2500, col("family") != "Other openings")
    .select("family", "band", "band_label", "games", "share_pct", "white_score", "family_games", "tilt")
    .sort("tilt", "band", descending=[True, False])