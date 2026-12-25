// What to keep in mind, as text.
[`As of ${data.as_of}.`, data.axioms, ...data.caveats.map(c => "• " + c)].join("\n\n")