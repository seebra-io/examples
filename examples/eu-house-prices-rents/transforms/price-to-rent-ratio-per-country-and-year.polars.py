# The price-to-rent ratio per country and calendar year (the mean of its
# quarters; quarters = 4 for a complete year), with the yearly price and rent
# indices (2015 = 100).
data.group_by("geo", "country", "year")
    .agg(ratio = col("ratio").mean().round(1), hpi = col("hpi").mean().round(1), rent = col("rent").mean().round(1), quarters = len())
    .sort("geo", "year")