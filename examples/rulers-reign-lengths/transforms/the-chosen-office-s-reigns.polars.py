# The chosen office ({{office}}): its reigns in order, for the timeline and the table.
data.filter(col("office") == "{{office}}")
    .sort("start")
    .with_row_index("n", offset=1)
    .select("n", "ruler", "start", "end", "years", "ending", "manner", "end_cause", "dynasty", "age_at_start", "link")