# Heaps' law V(N) = K · N^β: vocabulary V after N words, thinned to log-spaced points (50 a decade of N),
# with β and K fitted by least squares on log V against log N for N ≥ 1,000 (the start of a text is all new words).
data.with_columns(b = (col("first_at").cast(Float64).log(10) * 50).floor())
    .group_by("slot", "b").agg(tokens = col("first_at").max(), vocab = col("vocab").max())
    .with_columns(x = col("tokens").cast(Float64).log(10), y = col("vocab").cast(Float64).log(10), fitme = col("tokens") >= 1000)
    .with_columns(mx = when(col("fitme")).then(col("x")).otherwise(None).mean().over("slot"),
                  my = when(col("fitme")).then(col("y")).otherwise(None).mean().over("slot"))
    .with_columns(beta = when(col("fitme")).then((col("x") - col("mx")) * (col("y") - col("my"))).otherwise(None).sum().over("slot")
                         / when(col("fitme")).then((col("x") - col("mx")).pow(2)).otherwise(None).sum().over("slot"))
    .with_columns(log_k = col("my") - col("beta") * col("mx"))
    .with_columns(fit_vocab = lit(10.0).pow(col("log_k") + col("beta") * col("x")).round(1), k = lit(10.0).pow(col("log_k")).round(2), beta = col("beta").round(3),
                  ttr = (col("vocab") / col("tokens")).round(4))
    .join(data1.select("slot", "id", "label", "language"), on="slot")
    .select("slot", "id", "label", "language", "tokens", "vocab", "ttr", "fit_vocab", "beta", "k")
    .sort("slot", "tokens")