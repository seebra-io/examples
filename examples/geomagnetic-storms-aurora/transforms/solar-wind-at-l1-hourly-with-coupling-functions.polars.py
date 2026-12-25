# ACE at L1, hourly: plasma (speed, density) and field (GSM components) on one clock. dsflag 0 is nominal
# data (1–8 a bad record, 9 none), so only those hours are kept.
# Drivers of Kp: Bs, the southward field (−Bz when Bz < 0, else 0); V·Bs, the dawn–dusk electric field (mV/m);
# and Newell et al. (2007)'s coupling V^(4/3) B_T^(2/3) sin^(8/3)(θ/2), with B_T = √(By² + Bz²), the clock
# angle θ from north, and sin²(θ/2) = (1 − Bz/B_T)/2, so no trigonometry is needed. Newell's is shown ÷ 1000.
data.filter((col("dsflag") == 0) & col("speed").is_not_null())
    .select(time = col("time_tag").str.slice(0, 19), v = col("speed").cast(Float64), density = col("dens").cast(Float64))
    .join(data1.filter((col("dsflag") == 0) & col("gsm_bz").is_not_null())
               .select(time = col("time_tag").str.slice(0, 19), bz = col("gsm_bz").cast(Float64), by = col("gsm_by").cast(Float64), bt = col("bt").cast(Float64)),
          on="time")
    .with_columns(h = col("time").str.slice(0, 10).str.to_date("%Y-%m-%d").cast(Int64) * 24 + col("time").str.slice(11, 2).cast(Int64),
                  bs = when(col("bz") < 0).then(-col("bz")).otherwise(0.0),
                  b_perp = (col("by").pow(2) + col("bz").pow(2)).sqrt())
    .filter(col("b_perp") > 0)
    .with_columns(vbs = col("v") * col("bs") / 1000,
                  newell = col("v").pow(4.0 / 3) * col("b_perp").pow(2.0 / 3) * ((1 - col("bz") / col("b_perp")) / 2).pow(4.0 / 3) / 1000)
    .select("time", "h", v = col("v").round(1), density = col("density").round(2), bz = col("bz").round(2), by = col("by").round(2), bt = col("bt").round(2),
            bs = col("bs").round(2), vbs = col("vbs").round(3), newell = col("newell").round(2))
    .sort("time")