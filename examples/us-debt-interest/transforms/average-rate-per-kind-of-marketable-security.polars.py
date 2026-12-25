# Average interest rate on marketable Treasury debt, month by month, per kind of
# security (Treasury's avg_interest_rates; %, the coupon-weighted average of
# everything outstanding, not the rate on new issues). Federal Financing Bank
# (intragovernmental, a fixed 2.4%) is left out.
data.rows("data")
    .select(month = col("record_date").str.slice(0, 7), day = col("record_date"), security_desc = col("security_desc"),
            rate = col("avg_interest_rate_amt").cast(Float64, strict=False))
    .filter(col("rate").is_not_null() & (col("security_desc") != "Federal Financing Bank"))
    .with_columns(security = when(col("security_desc") == "Treasury Bills").then(lit("Bills"))
                                 .when(col("security_desc") == "Treasury Notes").then(lit("Notes"))
                                 .when(col("security_desc") == "Treasury Bonds").then(lit("Bonds"))
                                 .when(col("security_desc").str.starts_with("Treasury Inflation")).then(lit("TIPS"))
                                 .when(col("security_desc").str.starts_with("Treasury Floating")).then(lit("FRN"))
                                 .otherwise(lit("All marketable")))
    .sort("security", "month")
    .with_columns(change_12m = (col("rate") - col("rate").shift(12).over("security")).round(3),
                  low = col("rate").min().over("security"), high = col("rate").max().over("security"))
    .drop("security_desc")