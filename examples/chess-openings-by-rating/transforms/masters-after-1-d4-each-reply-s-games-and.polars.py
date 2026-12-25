data.rows("moves")
    .select(move1 = lit("d4"), move2 = col("san"), opening = col("opening").struct.field("name"),
            white = col("white"), draws = col("draws"), black = col("black"), avg_rating = col("averageRating"))