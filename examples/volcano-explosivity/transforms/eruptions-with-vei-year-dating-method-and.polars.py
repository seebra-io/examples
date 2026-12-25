# One row per Holocene eruption (confirmed or uncertain), with its VEI, start year and how that year was dated,
# joined to its volcano (country, type, position). VEI: the Volcanic Explosivity Index, 0–8, each step about ten times
# the erupted tephra volume. A modifier "?" marks an uncertain VEI. Years are CE; negative years are BCE.
data.select(volcano_number = col("Volcano_Number"), volcano = col("Volcano_Name"), eruption_number = col("Eruption_Number"),
            confirmed = col("Activity_Type") == "Confirmed Eruption", vei = col("ExplosivityIndexMax"), vei_modifier = col("ExplosivityIndexModifier"),
            evidence = col("StartEvidenceMethod"), year = col("StartDateYear"), year_uncertainty = col("StartDateYearUncertainty"))
    .filter(col("year").is_not_null())
    .with_columns(dating = when(col("evidence").str.starts_with("Observations")).then(lit("observed"))
                          .when(col("evidence").str.starts_with("Isotopic") | col("evidence").str.starts_with("Radiogenic")).then(lit("isotopic"))
                          .when(col("evidence").str.starts_with("Correlation")).then(lit("correlation"))
                          .when(col("evidence").str.starts_with("Sidereal")).then(lit("sidereal"))
                          .otherwise(lit("other or unstated")))
    .join(data1.select(volcano_number = col("Volcano_Number"), country = col("Country"), region = col("Region"), volcano_type = col("Primary_Volcano_Type"),
                       lat = col("Latitude"), lon = col("Longitude"), elevation_m = col("Elevation")),
          on="volcano_number", how="left")