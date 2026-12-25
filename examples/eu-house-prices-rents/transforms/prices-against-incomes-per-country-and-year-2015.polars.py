# Prices against incomes: EU-SILC median equivalised net income (ilc_di03,
# national currency; data1) per country. A survey year reports the previous
# year's income, so year = survey year - 1. Croatia's kuna (before the 2023
# survey) and Lithuania's litas (before 2015) are converted at the euro
# conversion rates, then income is indexed to 2015 = 100 like prices and rents.
# price_to_income = 100 x price index / income index (above 100: house prices
# outran incomes since 2015). data: the yearly ratios (complete years only).
data1.select(geo = col("geo"), survey_year = col("TIME_PERIOD").cast(Int64), income_nac = col("OBS_VALUE").cast(Float64),
             income_flag = col("OBS_FLAG"))
    .filter(col("income_nac").is_not_null())
    .with_columns(year = col("survey_year") - 1,
                  income = when((col("geo") == "HR") & (col("survey_year") < 2023)).then(col("income_nac") / 7.5345)
                           .when((col("geo") == "LT") & (col("survey_year") < 2015)).then(col("income_nac") / 3.4528)
                           .otherwise(col("income_nac")))
    .with_columns(income_idx = 100 * col("income") / when(col("year") == 2015).then(col("income")).otherwise(None).max().over("geo"))
    .join(data.filter(col("quarters") == 4).select("geo", "country", "year", "hpi", "rent", "ratio"), on=["geo", "year"])
    .with_columns(price_to_income = (100 * col("hpi") / col("income_idx")).round(1),
                  rent_to_income = (100 * col("rent") / col("income_idx")).round(1),
                  income_idx = col("income_idx").round(1), income = col("income").round(0))
    .sort("geo", "year")