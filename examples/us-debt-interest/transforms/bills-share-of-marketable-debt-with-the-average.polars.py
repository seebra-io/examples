# The bills share: marketable debt held by the public per kind of security
# (Monthly Statement of the Public Debt, table 1; US$ billions), with the average
# rate on bills and on all marketable debt (data1: the rates step) beside it.
# Bills mature within a year, so their share is how fast new rates reach the
# whole debt.
data.rows("data")
    .select(month = col("record_date").str.slice(0, 7), kind = col("security_class_desc"),
            held_b = col("debt_held_public_mil_amt").cast(Float64, strict=False) / 1000)
    .group_by("month")
    .agg(marketable_b = col("held_b").sum(),
         bills_b = when(col("kind") == "Bills").then(col("held_b")).otherwise(0.0).sum(),
         frn_b = when(col("kind") == "Floating Rate Notes").then(col("held_b")).otherwise(0.0).sum())
    .with_columns(bills_pct = (100 * col("bills_b") / col("marketable_b")).round(2),
                  marketable_b = col("marketable_b").round(1), bills_b = col("bills_b").round(1), frn_b = col("frn_b").round(1))
    .join(data1.filter(col("security") == "Bills").select("month", bills_rate = col("rate")), on="month", how="left")
    .join(data1.filter(col("security") == "All marketable").select("month", all_rate = col("rate")), on="month", how="left")
    .sort("month")