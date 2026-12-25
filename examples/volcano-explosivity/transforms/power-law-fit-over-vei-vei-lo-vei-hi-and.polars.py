# The power law: least squares of log₁₀(eruptions per century) on VEI over VEI {{vei_lo}}–{{vei_hi}}, so
# rate ∝ 10^(slope·VEI) ∝ volume^slope. Extrapolated to VEI 6 and 7, and set against the Holocene record of VEI 7
# eruptions (from 10,000 BCE).
data.filter((col("vei") >= {{vei_lo}}) & (col("vei") <= {{vei_hi}}) & (col("eruptions") > 0))
    .select(points = len(), window_years = col("window_years").first(),
            mx = col("vei").cast(Float64).mean(), my = col("log_rate").mean(),
            sxy = ((col("vei").cast(Float64) - col("vei").cast(Float64).mean()) * (col("log_rate") - col("log_rate").mean())).sum(),
            sxx = (col("vei").cast(Float64) - col("vei").cast(Float64).mean()).pow(2).sum(),
            syy = (col("log_rate") - col("log_rate").mean()).pow(2).sum())
    .with_columns(slope = col("sxy") / col("sxx"))
    .with_columns(intercept = col("my") - col("slope") * col("mx"), r2 = col("sxy").pow(2) / (col("sxx") * col("syy")),
                  fewer_per_step = lit(10.0).pow(-col("slope")))
    .with_columns(fit_vei6_per_century = lit(10.0).pow(col("intercept") + col("slope") * 6),
                  fit_vei7_per_century = lit(10.0).pow(col("intercept") + col("slope") * 7))
    .with_columns(fit_vei6_every_years = (100 / col("fit_vei6_per_century")).round(0), fit_vei7_every_years = (100 / col("fit_vei7_per_century")).round(0))
    .join(data1.filter(col("confirmed") & (col("vei") == 7) & (col("year") >= -10000))
               .select(holocene_vei7 = len(), first_vei7_year = col("year").min(), last_vei7_year = col("year").max()), how="cross")
    .with_columns(holocene_vei7_every_years = (lit(2026 + 10000) / col("holocene_vei7")).round(0))
    .select("points", "window_years", slope = col("slope").round(3), intercept = col("intercept").round(3), r2 = col("r2").round(3),
            fewer_per_step = col("fewer_per_step").round(2), fit_vei6_every_years = col("fit_vei6_every_years"), fit_vei7_every_years = col("fit_vei7_every_years"),
            holocene_vei7 = col("holocene_vei7"), holocene_vei7_every_years = col("holocene_vei7_every_years"),
            first_vei7_year = col("first_vei7_year"), last_vei7_year = col("last_vei7_year"))