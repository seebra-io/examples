# The seven homologous series, by carbon number: the CH2 increment (the step from the previous member), and the logs
# for the power-law fit.
data.filter(col("series").is_not_null() & col("tb_k").is_not_null())
    .sort("series", "n_c")
    .with_columns(ch2_increment = (col("tb_k") - col("tb_k").shift(1).over("series")).round(2),
                  prev_n = col("n_c").shift(1).over("series"),
                  ln_n = col("n_c").cast(Float64).log(), ln_tb = col("tb_k").log())
    .with_columns(ch2_increment = when(col("n_c") - col("prev_n") == 1).then(col("ch2_increment")))
    .drop("prev_n")