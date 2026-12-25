// About the board, as Markdown (the text node renders it): what it counts,
// where each list comes from, how to watch OFAC from here, and what to keep
// in mind.
(() => {
  const cell = (s) => String(s ?? "").replace(/\|/g, "/").replace(/\n/g, " ");
  return [
    "## What this board counts",
    data.about,
    "## Sources",
    "| List | Publisher | As of | Page |\n|:---|:---|:---|:---|\n" +
      (data.sources ?? []).map(s => `| **${cell(s.list)}** | ${cell(s.publisher)} | ${cell(s.as_of)} | [list page](${s.page}) |`).join("\n"),
    (data.sources ?? []).map(s => `- **${cell(s.list)}**: ${cell(s.note)} ([file](${s.url}))`).join("\n"),
    "## Watch it",
    "OFAC's list updates come from the query *OFAC list updates in {{year}}*. In **Watch → Discover → This board's queries**, watch it (key `publicationID`) to be told of each new update, then open *OFAC's latest update* for who was added, changed or removed.\n\n> The UK and EU files are too large to watch whole (50 and 25 MB); their publishers offer email alerts.",
    "## Keep in mind",
    (data.caveats ?? []).map(c => "- " + c).join("\n"),
  ].join("\n\n");
})()