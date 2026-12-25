data.filter(col("constellation") == "Starlink")
    .group_by("launch")
    .agg(satellites = len(), launch_year = col("launch_year").first(), launch_no = col("launch_no").first(),
         median_alt = col("alt_km").median(), alt_p25 = col("alt_km").quantile(0.25, "linear"), alt_p75 = col("alt_km").quantile(0.75, "linear"),
         min_alt = col("alt_km").min(), median_inc = col("inc").median(), decaying = (col("status").str.starts_with("decaying")).cast(Float64).sum())
    .sort("launch")
    .with_row_index("order")
    .with_columns(median_alt = col("median_alt").round(1), alt_p25 = col("alt_p25").round(1), alt_p75 = col("alt_p75").round(1), min_alt = col("min_alt").round(1),
                  median_inc = col("median_inc").round(2),
                  shell = when(col("median_inc") > 90).then(lit("97.6° (polar, sun-synchronous-like)"))
                    .when(col("median_inc") > 60).then(lit("70°"))
                    .when(col("median_inc") > 50).then(lit("53°"))
                    .when(col("median_inc") > 40).then(lit("43°"))
                    .otherwise(lit("under 40°")),
                  link = concat_str([lit("https://celestrak.org/satcat/records.php?INTDES="), col("launch")]))