# Fiscal years (October to September): interest on public issues and on the
# trust funds, in US$ billions, and the effective rate (interest on public
# issues over the year's average month-end debt held by the public). FY2010 has
# only May-September; the current year is the months so far.
data.group_by("fy")
    .agg(months = len(), public_b = col("public_b").sum(), intragov_b = col("intragov_b").sum(), debt_public_t = col("public_t").mean())
    .with_columns(total_b = (col("public_b") + col("intragov_b")).round(1),
                  effective_pct = when(col("months") == 12).then((100 * col("public_b") / (1000 * col("debt_public_t"))).round(2)).otherwise(None),
                  public_b = col("public_b").round(1), intragov_b = col("intragov_b").round(1), debt_public_t = col("debt_public_t").round(2))
    .sort("fy")
    .with_columns(public_change_pct = when((col("months") == 12) & (col("months").shift(1) == 12)).then((100 * (col("public_b") / col("public_b").shift(1) - 1)).round(1)).otherwise(None))