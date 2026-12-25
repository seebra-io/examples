# Zipf's exponent s per book: least squares of log10 f on log10 r over ranks {{zipf_lo}} to {{zipf_hi}},
# log10 f(r) = c − s · log10 r. r2 says how straight the line is there.
data.filter((col("rank") >= {{zipf_lo}}) & (col("rank") <= {{zipf_hi}}))
    .with_columns(x = col("rank").cast(Float64).log(10), y = col("freq").log(10))
    .with_columns(mx = col("x").mean().over("slot"), my = col("y").mean().over("slot"))
    .group_by("slot")
    .agg(sxy = ((col("x") - col("mx")) * (col("y") - col("my"))).sum(), sxx = (col("x") - col("mx")).pow(2).sum(),
         syy = (col("y") - col("my")).pow(2).sum(), mx = col("mx").first(), my = col("my").first(), points = len())
    .with_columns(s = (0 - col("sxy")) / col("sxx"), r2 = col("sxy").pow(2) / (col("sxx") * col("syy")))
    .with_columns(c = col("my") + col("s") * col("mx"), rank_lo = lit({{zipf_lo}}), rank_hi = lit({{zipf_hi}}))
    .select("slot", "s", "c", "r2", "points", "rank_lo", "rank_hi")
    .sort("slot")