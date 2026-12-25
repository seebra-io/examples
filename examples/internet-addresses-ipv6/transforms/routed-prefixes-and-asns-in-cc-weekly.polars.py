# RIPEstat country-resource-stats: what the RIS route collectors see announced from the country's
# resources each week (v4/v6 prefixes, ASNs) and the ASNs registered to it (asns_stats).
data.rows("data.stats")
    .select(date = col("stats_date").str.slice(0, 10).str.to_date("%Y-%m-%d"),
            v4_prefixes = col("v4_prefixes_ris"), v6_prefixes = col("v6_prefixes_ris"),
            asns_routed = col("asns_ris"), asns_registered = col("asns_stats"))
    .filter(col("v4_prefixes") >= 0)
    .with_columns(v6_share_pc = (100 * col("v6_prefixes") / (col("v4_prefixes") + col("v6_prefixes"))).round(1),
                  asns_routed_pc = (100 * col("asns_routed") / col("asns_registered")).round(1))
    .sort("date")