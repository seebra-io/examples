-- The fitted lines of the extremes, for drawing: value = intercept + slope * year
SELECT region, measure, intercept, slope, per_decade, se_per_decade, pct_of_baseline_per_decade, p_value, first_year, last_year
FROM data
