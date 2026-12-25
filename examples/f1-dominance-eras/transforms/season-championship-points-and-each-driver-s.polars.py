data.rows("MRData.StandingsTable.StandingsLists.0.DriverStandings")
    .select(position = col("positionText"), points = col("points").cast(Float64), wins = col("wins").cast(Int64),
            driver = concat_str([col("Driver").struct.field("givenName"), col("Driver").struct.field("familyName")], separator=" "),
            driver_url = col("Driver").struct.field("url"),
            team = col("Constructors").list.first().struct.field("name"))
    .with_columns(share = col("points") / col("points").sum())
    .with_columns(share_pct = (100 * col("share")).round(1))
    .sort("points", descending=True)