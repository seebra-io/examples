# Interest the Treasury accrued each month (interest_expense, from May 2010), in
# US$ billions: on public issues (debt held by the public, including TIPS'
# inflation compensation) and on the Government Account Series (the trust
# funds: the Treasury pays itself). Trailing 12 months as a running sum minus
# itself 12 months back; the effective rate divides it by the month-end debt held
# by the public (data1: the debt step).
data.rows("data")
    .select(day = col("record_date"), month = col("record_date").str.slice(0, 7),
            is_public = col("expense_catg_desc").str.contains("PUBLIC"),
            amount_b = col("month_expense_amt").cast(Float64, strict=False) / 1e9)
    .group_by("day", "month")
    .agg(public_b = when(col("is_public")).then(col("amount_b")).otherwise(0.0).sum(),
         intragov_b = when(col("is_public").not_()).then(col("amount_b")).otherwise(0.0).sum())
    .sort("month")
    .with_columns(fy = col("month").str.slice(0, 4).cast(Int64) + (col("month").str.slice(5, 2).cast(Int64) >= 10).cast(Int64),
                  public_12m_b = col("public_b").cum_sum() - col("public_b").cum_sum().shift(12),
                  intragov_12m_b = col("intragov_b").cum_sum() - col("intragov_b").cum_sum().shift(12))
    .join(data1.select("month", "public_t"), on="month", how="left")
    .with_columns(effective_pct = (100 * col("public_12m_b") / (1000 * col("public_t"))).round(2),
                  public_b = col("public_b").round(2), intragov_b = col("intragov_b").round(2),
                  public_12m_b = col("public_12m_b").round(1), intragov_12m_b = col("intragov_12m_b").round(1))