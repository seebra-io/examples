# Per series, a least-squares power law Tb = a * n^b (a straight line in ln Tb against ln n) from n = {{fit_from}} on,
# and the log law Tb = c + d * ln n for comparison; R^2 of each, in kelvin.
data.filter(col("n_c") >= {{fit_from}})
    .group_by("series")
    .agg(members = len(), n_min = col("n_c").min(), n_max = col("n_c").max(),
         mx = col("ln_n").mean(), my = col("ln_tb").mean(), mt = col("tb_k").mean(),
         mxx = (col("ln_n") * col("ln_n")).mean(), mxy = (col("ln_n") * col("ln_tb")).mean(), mxt = (col("ln_n") * col("tb_k")).mean(),
         vt = col("tb_k").var(ddof=0))
    .with_columns(b = (col("mxy") - col("mx") * col("my")) / (col("mxx") - col("mx") * col("mx")),
                  d = (col("mxt") - col("mx") * col("mt")) / (col("mxx") - col("mx") * col("mx")))
    .with_columns(a = (col("my") - col("b") * col("mx")).exp(), c = col("mt") - col("d") * col("mx"))
    .select("series", "members", "n_min", "n_max", "a", "b", "c", "d", "vt")