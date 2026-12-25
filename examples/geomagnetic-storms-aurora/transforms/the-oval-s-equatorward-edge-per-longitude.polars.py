# How far toward the equator the oval reaches, per longitude: the lowest |latitude| with p ≥ {{aurora_pct}}%
# (its equatorward edge) and the highest (its poleward edge), per hemisphere; `reach` is the hemisphere's
# lowest edge and `mean_edge` its average over the longitudes where the oval is that bright.
data.filter(col("p") >= {{aurora_pct}})
    .with_columns(hemisphere = when(col("lat") > 0).then(lit("north")).otherwise(lit("south")), abs_lat = col("lat").abs())
    .group_by("hemisphere", "lon")
    .agg(edge_abs = col("abs_lat").min(), poleward_abs = col("abs_lat").max(), p_peak = col("p").max(),
         observed = col("observed").first(), forecast = col("forecast").first())
    .with_columns(edge_lat = when(col("hemisphere") == "north").then(col("edge_abs")).otherwise(-col("edge_abs")),
                  lon180 = when(col("lon") > 180).then(col("lon") - 360).otherwise(col("lon")),
                  width_deg = col("poleward_abs") - col("edge_abs"),
                  reach = col("edge_abs").min().over("hemisphere"),
                  mean_edge = col("edge_abs").mean().over("hemisphere").round(1),
                  longitudes = len().over("hemisphere"))
    .sort("hemisphere", "lon")