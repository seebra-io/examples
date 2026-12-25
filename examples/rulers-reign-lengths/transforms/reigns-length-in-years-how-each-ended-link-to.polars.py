# One row per reign (a P39 "position held" statement), its dates as decimal years.
# WDQS writes BCE years astronomically (-0026 is 27 BC), so differences across 1 BC/AD 1 are right.
# A date with year precision reads 1 January: reigns dated only by year are whole years.
data.rows("results.bindings")
    .select(office_q = col("office").struct.field("value"), ruler_q = col("ruler").struct.field("value"), ruler = col("rulerLabel").struct.field("value"),
            s = col("start").struct.field("value"), e = col("end").struct.field("value"), b = col("birth").struct.field("value"), d = col("death").struct.field("value"),
            manner = col("manner").struct.field("value"), end_cause = col("endCause").struct.field("value"), dynasty = col("dynasty").struct.field("value"))
    # an unknown value ("somevalue") comes as a blank-node URI, not a date: it reads as null
    .with_columns(start = when(col("s").str.starts_with("-")).then(-1.0).otherwise(1.0) * col("s").str.replace("^-", "").str.slice(0, 4).cast(Float64, strict=False)
                + (col("s").str.replace("^-", "").str.slice(5, 2).cast(Float64, strict=False) - 1) / 12 + (col("s").str.replace("^-", "").str.slice(8, 2).cast(Float64, strict=False) - 1) / 365.25,
                  end = when(col("e").str.starts_with("-")).then(-1.0).otherwise(1.0) * col("e").str.replace("^-", "").str.slice(0, 4).cast(Float64, strict=False)
                + (col("e").str.replace("^-", "").str.slice(5, 2).cast(Float64, strict=False) - 1) / 12 + (col("e").str.replace("^-", "").str.slice(8, 2).cast(Float64, strict=False) - 1) / 365.25,
                  born = when(col("b").str.starts_with("-")).then(-1.0).otherwise(1.0) * col("b").str.replace("^-", "").str.slice(0, 4).cast(Float64, strict=False)
                + (col("b").str.replace("^-", "").str.slice(5, 2).cast(Float64, strict=False) - 1) / 12 + (col("b").str.replace("^-", "").str.slice(8, 2).cast(Float64, strict=False) - 1) / 365.25,
                  died = when(col("d").str.starts_with("-")).then(-1.0).otherwise(1.0) * col("d").str.replace("^-", "").str.slice(0, 4).cast(Float64, strict=False)
                + (col("d").str.replace("^-", "").str.slice(5, 2).cast(Float64, strict=False) - 1) / 12 + (col("d").str.replace("^-", "").str.slice(8, 2).cast(Float64, strict=False) - 1) / 365.25)
    .with_columns(office = when(col("office_q").str.ends_with("/Q842606")).then(lit("Roman emperor")).when(col("office_q").str.ends_with("/Q18577504")).then(lit("Byzantine emperor")).when(col("office_q").str.ends_with("/Q268218")).then(lit("Emperor of China")).when(col("office_q").str.ends_with("/Q208233")).then(lit("Emperor of Japan")).when(col("office_q").str.ends_with("/Q181765")).then(lit("Holy Roman Emperor")).when(col("office_q").str.ends_with("/Q15315411")).then(lit("Ottoman sultan")).when(col("office_q").str.ends_with("/Q18810062")).then(lit("Monarch of England")).when(col("office_q").str.ends_with("/Q12716207")).then(lit("Monarch of Scotland")).when(col("office_q").str.ends_with("/Q1268572")).then(lit("Monarch of Sweden")).when(col("office_q").str.ends_with("/Q18341329")).then(lit("Monarch of Denmark")).when(col("office_q").str.ends_with("/Q18384454")).then(lit("King of France")).when(col("office_q").str.ends_with("/Q12370489")).then(lit("Tsar of Russia")).when(col("office_q").str.ends_with("/Q19546")).then(lit("Pope")).otherwise(lit("other")),
                  tradition = when(col("office_q").str.ends_with("/Q842606")).then(lit("Rome & Byzantium")).when(col("office_q").str.ends_with("/Q18577504")).then(lit("Rome & Byzantium")).when(col("office_q").str.ends_with("/Q268218")).then(lit("East Asia")).when(col("office_q").str.ends_with("/Q208233")).then(lit("East Asia")).when(col("office_q").str.ends_with("/Q181765")).then(lit("Europe")).when(col("office_q").str.ends_with("/Q15315411")).then(lit("Rome & Byzantium")).when(col("office_q").str.ends_with("/Q18810062")).then(lit("Europe")).when(col("office_q").str.ends_with("/Q12716207")).then(lit("Europe")).when(col("office_q").str.ends_with("/Q1268572")).then(lit("Europe")).when(col("office_q").str.ends_with("/Q18341329")).then(lit("Europe")).when(col("office_q").str.ends_with("/Q18384454")).then(lit("Europe")).when(col("office_q").str.ends_with("/Q12370489")).then(lit("Europe")).when(col("office_q").str.ends_with("/Q19546")).then(lit("Elected")).otherwise(lit("other")),
                  # no end, no death, began after 1900: still reigning on {{as_of_year}} (censored in the survival curve)
                  current = col("e").is_null() & col("d").is_null() & (col("start") >= 1900),
                  # Japan's first 28 emperors (before Kinmei, 539) are legendary: their dates come from the 8th-century chronicles
                  legendary = col("office_q").str.ends_with("/Q208233") & (col("start") < 539))
    .unique(subset=["office", "ruler_q", "start", "end"], keep="first")
    .with_columns(years = when(col("current")).then({{as_of_year}} - col("start")).otherwise(col("end") - col("start")),
                  # manner of death (P1196), as Wikidata records it for the person, sorted into five kinds
                  death_kind = when(col("manner").str.contains("homicide|murder|capital punishment|death in battle|forced suicide|human sacrifice|unnatural")).then(lit("violent"))
                      .when(col("manner").str.contains("suicide")).then(lit("suicide"))
                      .when(col("manner").str.contains("natural causes|disease")).then(lit("natural"))
                      .when(col("manner").str.contains("accident")).then(lit("accident"))
                      .when(col("manner").fill_null("") == "").then(lit("not recorded"))
                      .otherwise(lit("other")),
                  # the reign ended with the ruler's death if they died within 0.1 year (about 5 weeks) of its end
                  died_in_office = (col("died") - col("end")).abs() <= 0.1)
    .filter(col("years").is_not_null() & (col("years") >= 0))
    .with_columns(ending = when(col("current")).then(lit("still reigning"))
                      .when(col("died_in_office") & (col("death_kind") == "violent")).then(lit("killed in office"))
                      .when(col("died_in_office") & ((col("death_kind") == "suicide") | (col("death_kind") == "accident"))).then(lit("suicide or accident in office"))
                      .when(col("died_in_office") & (col("death_kind") == "natural")).then(lit("died in office, natural causes"))
                      .when(col("died_in_office")).then(lit("died in office, manner not recorded"))
                      .when(col("died").is_null()).then(lit("death date unknown"))
                      .when(col("death_kind") == "violent").then(lit("left office, killed later"))
                      .otherwise(lit("left office alive")),
                  century = (col("start") / 100).floor() * 100,
                  age_at_start = (col("start") - col("born")).round(1),
                  link = col("ruler_q").str.replace("http://www.wikidata.org/entity/", "https://www.wikidata.org/wiki/", literal=True))
    .with_columns(violent = (col("ending") == "killed in office").cast(Int64), years = col("years").round(2), start = col("start").round(2), end = col("end").round(2))
    .select("office", "tradition", "ruler", "start", "end", "years", "current", "legendary", "ending", "violent", "death_kind", "manner", "end_cause", "dynasty", "century", "age_at_start", "link")
    .sort("office", "start")