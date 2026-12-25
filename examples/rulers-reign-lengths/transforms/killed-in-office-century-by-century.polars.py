# Killed in office, century by century (by the century the reign began), all thirteen offices pooled and per tradition.
# rate = killed / reigns; recorded = reigns whose ruler has a manner of death in Wikidata, the denominator a cautious reader prefers.
data.filter(col("legendary").not_())
    .group_by("tradition", "century")
    .agg(reigns = len(), killed = col("violent").sum(), recorded = (col("death_kind") != "not recorded").cast(Int64).sum())
    .with_columns(rate = (col("killed") / col("reigns")).round(4),
                  rate_of_recorded = when(col("recorded") > 0).then(col("killed") / col("recorded")).round(4))
    .filter(col("reigns") >= 3)
    .sort("tradition", "century")