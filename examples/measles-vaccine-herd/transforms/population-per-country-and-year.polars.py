# World Bank population (SP.POP.TOTL), one row per economy and year: the denominator for cases per million.
# The answer is [paging, records]; records' country is a struct, countryiso3code is the ISO3 code WHO uses too.
data.rows("1")
    .filter(col("value").is_not_null() & (col("countryiso3code") != ""))
    .select(iso3 = col("countryiso3code"), year = col("date").cast(Int64), population = col("value").cast(Float64))