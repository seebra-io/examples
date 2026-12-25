# The season's race results, one row per driver and race, from the six pages of /{{season}}/results/
# (100 a page); a season's last pages are often empty, which concat_rows skips.
concat_rows([data, data1, data2, data3, data4, data5], "MRData.RaceTable.Races")
    .explode("Results")
    .select(season = col("season").cast(Int64), rnd = col("round").cast(Int64), race = col("raceName"), race_url = col("url"),
            driver_id = col("Results").struct.field("Driver").struct.field("driverId"),
            driver = concat_str([col("Results").struct.field("Driver").struct.field("givenName"), col("Results").struct.field("Driver").struct.field("familyName")], separator=" "),
            driver_url = col("Results").struct.field("Driver").struct.field("url"), team = col("Results").struct.field("Constructor").struct.field("name"),
            grid = col("Results").struct.field("grid").cast(Int64), position = col("Results").struct.field("position").cast(Int64, strict=False),
            position_text = col("Results").struct.field("positionText"), points = col("Results").struct.field("points").cast(Float64),
            status = col("Results").struct.field("status"))