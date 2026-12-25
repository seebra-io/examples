# Race winners, one row per winner (two in a shared drive), from Jolpica's pages of /results/1/
# (100 a page). concat_rows puts the pages' races together before reading them, so a page past the end
# adds nothing and fields only some results have (Time, FastestLap) don't matter.
concat_rows([data, data1, data2, data3, data4, data5, data6, data7], "MRData.RaceTable.Races")
    .with_columns(shared = col("Results").list.len())
    .explode("Results")
    .select(season = col("season").cast(Int64), rnd = col("round").cast(Int64), race = col("raceName"),
            race_date = col("date"), race_url = col("url"),
            circuit = col("Circuit").struct.field("circuitName"),
            country = col("Circuit").struct.field("Location").struct.field("country"),
            driver_id = col("Results").struct.field("Driver").struct.field("driverId"),
            driver = concat_str([col("Results").struct.field("Driver").struct.field("givenName"), col("Results").struct.field("Driver").struct.field("familyName")], separator=" "),
            driver_url = col("Results").struct.field("Driver").struct.field("url"), team_id = col("Results").struct.field("Constructor").struct.field("constructorId"), team = col("Results").struct.field("Constructor").struct.field("name"), team_url = col("Results").struct.field("Constructor").struct.field("url"),
            grid = col("Results").struct.field("grid").cast(Int64), shared = col("shared").cast(Int64))