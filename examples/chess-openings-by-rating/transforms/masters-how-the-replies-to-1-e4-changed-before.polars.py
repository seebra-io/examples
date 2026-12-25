data.rows("moves")
    .select(reply = col("san"), opening = col("opening").struct.field("name"),
            old_games = col("white") + col("draws") + col("black"), old_draws = col("draws"), old_white = col("white"))
    .join(data1.rows("moves")
              .select(reply = col("san"), new_games = col("white") + col("draws") + col("black"),
                      new_draws = col("draws"), new_white = col("white"), avg_rating = col("averageRating")),
          on="reply", how="inner")
    .with_columns(old_share = (100 * col("old_games") / col("old_games").sum()).round(1),
                  new_share = (100 * col("new_games") / col("new_games").sum()).round(1),
                  old_draw = (100 * col("old_draws") / col("old_games")).round(1),
                  new_draw = (100 * col("new_draws") / col("new_games")).round(1),
                  old_score = (100 * (col("old_white") + 0.5 * col("old_draws")) / col("old_games")).round(1),
                  new_score = (100 * (col("new_white") + 0.5 * col("new_draws")) / col("new_games")).round(1))
    .with_columns(change = (col("new_share") - col("old_share")).round(1))
    .filter(col("new_games") + col("old_games") >= 500)
    .sort("new_games", descending=True)