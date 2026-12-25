# Each book's title, author and language from its own Project Gutenberg header (Title:, Author:, Language: lines),
# and the Gutenberg id it was fetched by (parameters book1 ... book5).
data.select("slot",
            id = when(col("slot") == 1).then(lit("{{book1}}")).when(col("slot") == 2).then(lit("{{book2}}")).when(col("slot") == 3).then(lit("{{book3}}")).when(col("slot") == 4).then(lit("{{book4}}")).otherwise(lit("{{book5}}")),
            title = when(col("text").str.contains("\nTitle: ")).then(col("text").str.replace(r"(?s)^.*?\nTitle: *([^\r\n]*).*$", "$1").str.strip_chars()).otherwise(lit("untitled")),
            author = when(col("text").str.contains("\nAuthor: ")).then(col("text").str.replace(r"(?s)^.*?\nAuthor: *([^\r\n]*).*$", "$1").str.strip_chars()).otherwise(lit("anonymous")),
            language = when(col("text").str.contains("\nLanguage: ")).then(col("text").str.replace(r"(?s)^.*?\nLanguage: *([^\r\n]*).*$", "$1").str.strip_chars()).otherwise(lit("unknown")),
            chars = col("text").str.len_chars())
    .with_columns(label = concat_str([col("title").str.slice(0, 26), lit(" · "), col("language")]),
                  link = concat_str([lit("https://www.gutenberg.org/ebooks/"), col("id")]))
    .sort("slot")