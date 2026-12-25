# Every Holocene volcano with its confirmed eruptions since {{since}} (count, largest VEI, first and last year),
# ranked, with its page at the Global Volcanism Program.
data.select(volcano_number = col("Volcano_Number"), volcano = col("Volcano_Name"), country = col("Country"), volcano_type = col("Primary_Volcano_Type"),
            tectonic = col("Tectonic_Setting"), lat = col("Latitude"), lon = col("Longitude"), elevation_m = col("Elevation"), last_eruption_year = col("Last_Eruption_Year"))
    .join(data1.filter(col("confirmed") & (col("year") >= {{since}}))
               .group_by("volcano_number")
               .agg(eruptions = len(), largest_vei = col("vei").max(), vei_known = col("vei").count(), first_year = col("year").min(), last_year = col("year").max()),
          on="volcano_number", how="left")
    .with_columns(eruptions = col("eruptions").fill_null(0))
    .sort("eruptions", "elevation_m", descending=[True, True])
    .with_row_index("rank", offset=1)
    .with_columns(url = concat_str([lit("https://volcano.si.edu/volcano.cfm?vn="), col("volcano_number").cast(Utf8)]))