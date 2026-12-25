# Prices against rents, per country and quarter: both indices are 2015 = 100,
# so ratio = 100 x price index / rent index is the price-to-rent ratio relative
# to 2015 (above 100: buying got dearer than renting since 2015). Year-on-year
# changes over four quarters. data1: the quarterly rents.
data.join(data1.select("geo", "quarter", "rent", "max_step_pct"), on=["geo", "quarter"])
    .sort("geo", "quarter")
    .with_columns(ratio = 100 * col("hpi") / col("rent"),
                  hpi_yoy = 100 * (col("hpi") / col("hpi").shift(4).over("geo") - 1),
                  rent_yoy = 100 * (col("rent") / col("rent").shift(4).over("geo") - 1))
    .with_columns(ratio = col("ratio").round(1), rent = col("rent").round(1),
                  hpi_yoy = col("hpi_yoy").round(1), rent_yoy = col("rent_yoy").round(1))