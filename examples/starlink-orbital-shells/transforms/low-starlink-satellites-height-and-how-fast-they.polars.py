data.filter((col("constellation") == "Starlink") & (col("alt_km") < {{decay_km}} + 60))
    .select("name", "intdes", "launch", "launch_year", "norad", "epoch_day", "alt_km", "perigee_km", "inc", "ndot", "fall_km_day", "bstar", "status", "link")
    .with_columns(alt_km = col("alt_km").round(1), perigee_km = col("perigee_km").round(1), fall_km_day = col("fall_km_day").round(3), inc = col("inc").round(2))
    .sort("alt_km")