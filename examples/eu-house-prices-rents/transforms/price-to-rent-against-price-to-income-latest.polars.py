# The latest year with incomes for every country: price-to-rent against
# price-to-income (both 2015 = 100).
data.filter(col("year") == col("year").max())
    .sort("price_to_income", descending=True)