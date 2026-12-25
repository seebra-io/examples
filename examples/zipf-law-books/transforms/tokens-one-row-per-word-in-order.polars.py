# Tokenising in Polars: cut Project Gutenberg's licence header and footer, lowercase, turn every run of
# non-letters (digits, punctuation, apostrophes, spaces) into one space, split on spaces, one row per word.
# \p{L} is any Unicode letter, so ä, é, ß and å stay inside words. "don't" becomes "don" + "t".
data.with_columns(body = col("text").str.replace(r"(?s)^.*?\*\*\* ?START OF TH[EI]S? PROJECT GUTENBERG E[Bb][Oo][Oo][Kk][^\n]*\n", "")
                            .str.replace(r"(?s)\*\*\* ?END OF TH[EI]S? PROJECT GUTENBERG E[Bb][Oo][Oo][Kk].*$", ""))
    .select("slot", word = col("body").str.to_lowercase().str.replace_all(r"[^\p{L}]+", " ").str.strip_chars().str.split(" "))
    .explode("word")
    .filter(col("word").str.len_chars() > 0)
    .with_row_index("i")
    # pos: the word's place in its book, 1 = the first word of the text
    .with_columns(pos = col("i") - col("i").min().over("slot") + 1)
    .drop("i")