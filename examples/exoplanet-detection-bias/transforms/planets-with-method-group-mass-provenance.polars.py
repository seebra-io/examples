data.select("pl_name", "hostname", "discoverymethod", "disc_year", "disc_facility", "pl_bmassprov",
            period_d = col("pl_orbper").cast(Float64), radius_re = col("pl_rade").cast(Float64), radius_err = col("pl_radeerr1").cast(Float64),
            mass_me = col("pl_bmasse").cast(Float64), star_teff = col("st_teff").cast(Float64), star_rsun = col("st_rad").cast(Float64),
            star_msun = col("st_mass").cast(Float64), dist_pc = col("sy_dist").cast(Float64))
    # five method groups: the two big surveys' methods, the two that see wide orbits, and the timing methods together
    .with_columns(method = when(col("discoverymethod") == "Transit").then(lit("Transit"))
                    .when(col("discoverymethod") == "Radial Velocity").then(lit("Radial velocity"))
                    .when(col("discoverymethod") == "Microlensing").then(lit("Microlensing"))
                    .when(col("discoverymethod") == "Imaging").then(lit("Imaging"))
                    .otherwise(lit("Timing and other")),
                  # what the archive's mass is: measured, a minimum (RV, M sin i), or computed from the radius
                  mass_kind = when(col("pl_bmassprov").is_null()).then(lit("no mass"))
                    .when(col("pl_bmassprov") == "M-R relationship").then(lit("estimated from radius"))
                    .when(col("pl_bmassprov") == "Mass").then(lit("measured"))
                    .otherwise(lit("minimum (M sin i)")),
                  period_yr = col("period_d") / 365.25)
    # Kepler's third law: a [AU] = (P[yr]² M★[M☉])^(1/3)
    .with_columns(a_au = (col("period_yr").pow(2) * col("star_msun")).pow(1.0 / 3.0))
    .with_columns(
        # the chance that a randomly tilted circular orbit transits: R★/a (1 R☉ = 0.00465047 AU)
        p_transit = 0.00465047 * col("star_rsun") / col("a_au"),
        # the star's reflex speed (RV semi-amplitude, circular orbit, m ≪ M★): K = 28.4329 m/s · (m/M_J) · (P/1 yr)^(-1/3) · (M★/M☉)^(-2/3)
        k_ms = 28.4329 * (col("mass_me") / 317.83) * col("period_yr").pow(-1.0 / 3.0) * col("star_msun").pow(-2.0 / 3.0),
        # transit depth (Rp/R★)² in ppm (1 R⊕ = 0.0091577 R☉)
        depth_ppm = 1e6 * (0.0091577 * col("radius_re") / col("star_rsun")).pow(2),
        rel_radius_err = col("radius_err") / col("radius_re"),
        link = concat_str([lit("https://exoplanetarchive.ipac.caltech.edu/overview/"), col("hostname")]))
    .with_columns(log_p = col("period_d").log(10), log_m = col("mass_me").log(10), log_r = col("radius_re").log(10), log_k = col("k_ms").log(10))
    .sort("disc_year", "pl_name")