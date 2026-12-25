# The planet breathing: per station and complete year, the seasonal cycle's peak-to-trough
# amplitude (ppm), and the months of the peak and the trough
data.with_columns(is_peak = col("seasonal") == col("seasonal").max().over("station", "year"),
                  is_trough = col("seasonal") == col("seasonal").min().over("station", "year"))
    .group_by("station", "site", "lat", "year")
    .agg(months = len(),
         amplitude = col("seasonal").max() - col("seasonal").min(),
         peak = col("seasonal").max(),
         trough = col("seasonal").min(),
         peak_month = when(col("is_peak")).then(col("month")).otherwise(0).max(),
         trough_month = when(col("is_trough")).then(col("month")).otherwise(0).max(),
         annual_ppm = col("annual").first(),
         growth_ppm_yr = col("slope").first(),
         amplitude_noaa = col("seasonal_noaa").max() - col("seasonal_noaa").min())
    .filter(col("months") == 12)
    .with_columns(amplitude = col("amplitude").round(2), peak = col("peak").round(2), trough = col("trough").round(2),
                  annual_ppm = col("annual_ppm").round(2), growth_ppm_yr = col("growth_ppm_yr").round(2),
                  amplitude_noaa = col("amplitude_noaa").round(2))
    .sort("station", "year")