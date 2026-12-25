# Net outlays by function for each fiscal year since FY2015 (Monthly Treasury
# Statement, table 9, the September statement's year-to-date column), in US$
# billions: net interest beside the largest programmes, with each one's share
# of total outlays, its rank that year and its growth since FY2015.
data.rows("data")
    .select(fy = col("record_date").str.slice(0, 4).cast(Int64), function = col("classification_desc"),
            amount_b = col("current_fytd_rcpt_outly_amt").cast(Float64, strict=False) / 1e9)
    .with_columns(total_b = when(col("function") == "Total").then(col("amount_b")).otherwise(None).max().over("fy"))
    .filter(col("function") != "Total")
    .with_columns(share_pct = (100 * col("amount_b") / col("total_b")).round(1),
                  vs_2015 = (col("amount_b") / when(col("fy") == 2015).then(col("amount_b")).otherwise(None).max().over("function")).round(2))
    .sort(["fy", "amount_b"], descending=[False, True])
    .with_row_index("i")
    .with_columns(rank = col("i") - col("i").min().over("fy") + 1, amount_b = col("amount_b").round(1), total_b = col("total_b").round(1))
    .drop("i")