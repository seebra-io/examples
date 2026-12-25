# Kaplan–Meier: the chance that a reign lasts longer than t years, per office. A reign still running
# (still reigning on {{as_of_year}}) is censored: it counts as at risk up to its length so far, never as an end.
# S(t) = Π (1 − d/n) over the end times ≤ t, as exp(Σ ln(1 − d/n)) (the dialect has a cumulative sum, not a product).
data.filter(col("legendary").not_())
    .with_columns(t = col("years").round(1), ended = when(col("current")).then(0).otherwise(1))
    .group_by("office", "t").agg(ends = col("ended").sum(), reigns = len(), killed = col("violent").sum())
    .sort("office", "t")
    .with_columns(at_risk = col("reigns").cum_sum(reverse=True).over("office"))
    .with_columns(surv = (1 - col("ends") / col("at_risk")).log().cum_sum().over("office").exp())
    .with_columns(surv = col("surv").round(4), total = col("reigns").sum().over("office"))
    .select("office", "t", "surv", "at_risk", "ends", "killed", "total")