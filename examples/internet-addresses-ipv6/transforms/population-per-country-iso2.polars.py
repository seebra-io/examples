data.rows("1")
    .filter(col("value").is_not_null())
    .select(cc = col("country").struct.field("id"), country = col("country").struct.field("value"),
            population = col("value"), pop_year = col("date").cast(Int64))