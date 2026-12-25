data.filter(col("mean_motion") > 0)
    # mean motion n (rev/day) to rad/s, then Kepler's third law: a = (μ / n²)^(1/3), μ⊕ = 398,600.4418 km³/s²
    .with_columns(n_rad_s = col("mean_motion") * 6.283185307179586 / 86400.0)
    .with_columns(a_km = (398600.4418 / col("n_rad_s").pow(2)).pow(1.0 / 3.0))
    # heights above the equatorial radius (6,378.137 km, WGS 84)
    .with_columns(alt_km = col("a_km") - 6378.137,
                  perigee_km = col("a_km") * (1.0 - col("ecc")) - 6378.137,
                  apogee_km = col("a_km") * (1.0 + col("ecc")) - 6378.137,
                  period_min = 1440.0 / col("mean_motion"),
                  # MEAN_MOTION_DOT is ṅ/2 in rev/day² (the TLE convention); a ∝ n^(-2/3), so da/dt = −(2/3)(a/n)·ṅ, in km/day (positive: falling)
                  fall_km_day = (2.0 / 3.0) * col("a_km") / col("mean_motion") * 2.0 * col("ndot"),
                  # the launch: international designator YYYY-NNN, the piece after it
                  launch = col("intdes").str.slice(0, 8),
                  launch_year = col("intdes").str.slice(0, 4).cast(Int64, strict=False),
                  launch_no = col("intdes").str.slice(5, 3).cast(Int64, strict=False),
                  inc_shell = (col("inc") * 2).round(0) / 2,
                  epoch_day = col("epoch").str.slice(0, 10),
                  link = concat_str([lit("https://celestrak.org/satcat/records.php?CATNR="), col("norad").cast(String)]))
    .with_columns(alt_bin = (col("alt_km") / 10).floor() * 10,
                  # what the orbit is doing now: below the decay line and falling, climbing from a low insertion orbit, or on station
                  status = when((col("alt_km") < {{decay_km}}) & (col("ndot") > 0)).then(lit("decaying (below decay_km, falling)"))
                    .when((col("alt_km") < 440) & (col("ndot") < 0)).then(lit("raising or lowering (n falling)"))
                    .when(col("alt_km") < 440).then(lit("low (decay_km to 440 km)"))
                    .otherwise(lit("on station")))
    .drop("n_rad_s")