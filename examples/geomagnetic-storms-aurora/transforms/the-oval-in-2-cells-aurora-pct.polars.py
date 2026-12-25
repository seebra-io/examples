# The oval for the map: 2° × 2° cells where the chance of visible aurora is at least {{aurora_pct}}%, both hemispheres
data.filter(col("p") >= {{aurora_pct}})
    .with_columns(lon2 = (col("lon") // 2) * 2, lat2 = (col("lat") // 2) * 2)
    .group_by("lon2", "lat2")
    .agg(p_max = col("p").max(), p_mean = col("p").mean().round(1), grid_points = len())
    .select("p_max", "p_mean", "grid_points", lon = col("lon2") + 1, lat = col("lat2") + 1)
    .sort("p_max")