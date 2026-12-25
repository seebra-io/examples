data.group_by("driver_id", "rnd")
    .agg(driver = col("driver").first(), team = col("team").first(), race = col("race").first(),
         race_url = col("race_url").first(), points = col("points").sum(), position = col("position").min(),
         position_text = col("position_text").first(), grid = col("grid").min())
    # the eight drivers with the most race points
    .join(data.group_by("driver_id").agg(total = col("points").sum()).sort("total", descending=True).head(8)
              .select("driver_id", "total"), on="driver_id")
    .sort("driver_id", "rnd")
    .with_columns(cum_points = col("points").cum_sum().over("driver_id"))
    .with_columns(leader_points = col("cum_points").max().over("rnd"))
    .with_columns(gap_to_leader = col("cum_points") - col("leader_points"))
    .sort("rnd", "cum_points", descending=[False, True])