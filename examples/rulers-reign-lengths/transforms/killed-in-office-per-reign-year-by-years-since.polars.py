# When in a reign were rulers killed? The rate of being killed in office per year of reign, in six bands of years
# since accession, per tradition: killed in the band / reign-years lived in the band (person-years at risk).
# The bands come from data.head(6) with a row index (a frame of six rows), joined to every reign.
data.filter(col("legendary").not_())
    .join(data.head(6).with_row_index("k").select(k = col("k")), how="cross")
    .with_columns(a = when(col("k") == 0).then(0.0).when(col("k") == 1).then(1.0).when(col("k") == 2).then(2.0).when(col("k") == 3).then(5.0).when(col("k") == 4).then(10.0).otherwise(20.0),
                  b = when(col("k") == 0).then(1.0).when(col("k") == 1).then(2.0).when(col("k") == 2).then(5.0).when(col("k") == 3).then(10.0).when(col("k") == 4).then(20.0).otherwise(100.0))
    .with_columns(exposure = when(col("years") <= col("a")).then(0.0).when(col("years") >= col("b")).then(col("b") - col("a")).otherwise(col("years") - col("a")),
                  killed_here = ((col("violent") == 1) & (col("years") >= col("a")) & (col("years") < col("b"))).cast(Int64),
                  entering = (col("years") >= col("a")).cast(Int64))
    .group_by("tradition", "k", "a", "b")
    .agg(reign_years = col("exposure").sum(), killed = col("killed_here").sum(), reigns_entering = col("entering").sum())
    .with_columns(rate = (col("killed") / col("reign_years")).round(4),
                  band = concat_str([col("a").cast(Int64).cast(String), lit("–"), col("b").cast(Int64).cast(String), lit(" y")]))
    .with_columns(band = when(col("k") == 5).then(lit("20+ y")).otherwise(col("band")), reign_years = col("reign_years").round(1))
    .sort("tradition", "k")