# The five books' texts as rows {slot, text}. A plain-text answer is one JSON string: data.rows("") reads
# it as one row (column value). The five are put side by side (cross joins of one row each), joined into
# one string with a marker no book contains, and split back into one row per book, in slot order.
data.rows("").select(t1 = col("value"))
    .join(data1.rows("").select(t2 = col("value")), how="cross")
    .join(data2.rows("").select(t3 = col("value")), how="cross")
    .join(data3.rows("").select(t4 = col("value")), how="cross")
    .join(data4.rows("").select(t5 = col("value")), how="cross")
    .select(text = concat_str([col("t1"), col("t2"), col("t3"), col("t4"), col("t5")], separator="<<<seebra: next book>>>")
                       .str.split("<<<seebra: next book>>>"))
    .explode("text")
    .with_row_index("slot", offset=1)
    .with_columns(slot = col("slot").cast(Int64))