# Resurgence per region: mean yearly reported cases 2016-2019 against 2022 to the latest year, the fold
# change, and the population-weighted immunity in {{base_year}} and in the latest year (rows are sorted by year).
data.with_columns(before = when(col("year").is_between(2016, 2019)).then(col("cases")),
                  after = when(col("year") >= 2022).then(col("cases")),
                  immune_base = when(col("year") == {{base_year}}).then(col("immune")))
    .group_by("region")
    .agg(cases_before = col("before").mean(), cases_after = col("after").mean(),
         immune_base = col("immune_base").max(), immune_last = col("immune").last(), last_year = col("year").max())
    .with_columns(fold = (col("cases_after") / col("cases_before")).round(2),
                  cases_before = col("cases_before").round(0), cases_after = col("cases_after").round(0))
    .sort("fold", descending=True)