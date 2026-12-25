# Drill down into the country in parameter `country`: its house price index
# for all dwellings, new dwellings and existing dwellings (prc_hpi_q, 2015 =
# 100), one row per quarter, with its rent index and price-to-rent ratio from
# the panel (data1).
data.select(geo = col("geo"), quarter = col("TIME_PERIOD"), purchase = col("purchase"), hpi = col("OBS_VALUE").cast(Float64))
    .group_by("geo", "quarter")
    .agg(all_dwellings = when(col("purchase") == "TOTAL").then(col("hpi")).otherwise(None).max(),
         new_dwellings = when(col("purchase") == "DW_NEW").then(col("hpi")).otherwise(None).max(),
         existing_dwellings = when(col("purchase") == "DW_EXST").then(col("hpi")).otherwise(None).max())
    .join(data1.select("geo", "quarter", "country", "rent", "ratio"), on=["geo", "quarter"], how="left")
    .sort("quarter")