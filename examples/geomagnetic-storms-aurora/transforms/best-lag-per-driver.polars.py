# Each driver's best lag (highest r) and its r at lag 0: how much waiting for the solar wind to arrive gains.
data.filter(col("r_v") == col("r_v").max()).head(1).select(lag_v = col("lag"), r_v = col("r_v"))
          .join(data.filter(col("lag") == 0).select(r0_v = col("r_v")), how="cross")
    .join(data.filter(col("r_bs") == col("r_bs").max()).head(1).select(lag_bs = col("lag"), r_bs = col("r_bs"))
          .join(data.filter(col("lag") == 0).select(r0_bs = col("r_bs")), how="cross"), how="cross")
    .join(data.filter(col("r_vbs") == col("r_vbs").max()).head(1).select(lag_vbs = col("lag"), r_vbs = col("r_vbs"))
          .join(data.filter(col("lag") == 0).select(r0_vbs = col("r_vbs")), how="cross"), how="cross")
    .join(data.filter(col("r_newell") == col("r_newell").max()).head(1).select(lag_newell = col("lag"), r_newell = col("r_newell"))
          .join(data.filter(col("lag") == 0).select(r0_newell = col("r_newell")), how="cross"), how="cross")