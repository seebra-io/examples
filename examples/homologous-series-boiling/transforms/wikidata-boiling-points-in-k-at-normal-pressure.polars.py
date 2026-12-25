# Wikidata's boiling points (P2102) for the same PubChem CIDs, each statement in the unit and at the pressure its
# source gave: to kelvin (degree Celsius Q25267, Fahrenheit Q42289, kelvin Q11579), pressure to kPa (kPa, torr, mmHg,
# atm, bar, Pa), kept at normal pressure (no pressure stated, or 95-105 kPa); then the median per compound.
data.rows("results.bindings")
    .select(cid = col("cid").struct.field("value").cast(Int64),
            qid = col("item").struct.field("value").str.replace("http://www.wikidata.org/entity/", "", literal=True),
            wd_label = col("itemLabel").struct.field("value"),
            tb = col("tb").struct.field("value").cast(Float64),
            tb_unit = col("tbu").struct.field("value").str.replace("http://www.wikidata.org/entity/", "", literal=True),
            p = col("p").struct.field("value").cast(Float64),
            p_unit = col("pu").struct.field("value").str.replace("http://www.wikidata.org/entity/", "", literal=True))
    .with_columns(tb_k = when(col("tb_unit") == "Q25267").then(col("tb") + 273.15)
                         .when(col("tb_unit") == "Q42289").then((col("tb") - 32) * 5 / 9 + 273.15)
                         .when(col("tb_unit") == "Q11579").then(col("tb")),
                  p_kpa = when(col("p_unit") == "Q21064807").then(col("p"))
                          .when(col("p_unit") == "Q185648").then(col("p") * 0.133322)
                          .when(col("p_unit") == "Q6859652").then(col("p") * 0.133322)
                          .when(col("p_unit") == "Q177974").then(col("p") * 101.325)
                          .when(col("p_unit") == "Q103510").then(col("p") * 100.0)
                          .when(col("p_unit") == "Q44395").then(col("p") / 1000.0))
    .filter(col("tb_k").is_not_null() & (col("p_kpa").is_null() | col("p_kpa").is_between(95, 105)))
    .group_by("cid")
    .agg(qid = col("qid").first(), wd_label = col("wd_label").first(), wd_tb_k = col("tb_k").median(),
         wd_values = len(), wd_spread_k = col("tb_k").max() - col("tb_k").min())
    .with_columns(wd_tb_k = col("wd_tb_k").round(2), wd_spread_k = col("wd_spread_k").round(2))