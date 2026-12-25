// What to keep in mind, as text.
[data.about, ...data.caveats.map(c => "• " + c)].join("\n\n")