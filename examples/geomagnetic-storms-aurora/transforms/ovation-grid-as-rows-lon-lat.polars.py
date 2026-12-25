# OVATION's grid: an array of [longitude, latitude, probability] triples, one row each (a list
# column), without the 0% cells (about 47,700 of the 65,160), with the model's two times beside them.
# Longitude is 0–359 °E, latitude −90–90, p the chance of visible aurora (%).
data.rows("coordinates")
    .select(lon = col("value").list.get(0).cast(Float64), lat = col("value").list.get(1).cast(Float64),
            p = col("value").list.get(2).cast(Float64))
    .filter(col("p") > 0)
    .join(data.rows("Observation Time").select(observed = col("value")), how="cross")
    .join(data.rows("Forecast Time").select(forecast = col("value")), how="cross")