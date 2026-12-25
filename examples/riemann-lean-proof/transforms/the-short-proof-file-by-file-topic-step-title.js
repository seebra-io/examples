// The short proof's readable edition, file by file, from its own table of
// contents (grh/CONTENTS.md at commit 72fead10, the repository's only
// commit). Each entry gives a module, its count of code lines and its title.
// New holds the argument in its order, under the guide's topics
// (### headings) and steps (bold lines); Lib holds the background theories
// that Mathlib lacks, by subject.
(() => {
  const COMMIT = "72fead102f663d5c7a407964a13dc0cf9d977207";
  const rows = [];
  let part = null, topic = null, step = null;
  for (const line of String(data).split("\n")) {
    let m;
    if ((m = line.match(/^## (New|Lib)\b/))) { part = m[1]; topic = null; step = null; }
    else if ((m = line.match(/^### (.+)$/))) { topic = part === "Lib" ? m[1].replace(/^\w+: /, "") : m[1]; step = null; }
    else if ((m = line.match(/^\*\*(.+?)\*\*(?::\s*(.+))?$/))) step = m[2] ? `${m[1]}: ${m[2]}` : m[1];
    else if (part && (m = line.match(/^- `([^`]+)` \((\d+)\): (.+)$/))) {
      const path = m[1];
      rows.push({order: rows.length + 1, part, topic: topic ?? (part === "Lib" ? "Foundations" : "The theorem"), step: step ?? path.split("/").slice(0, 2).join("/"),
        module: path, file: path.split("/").at(-1), title: m[3], code_lines: +m[2],
        url: `https://github.com/lsernau/grh-lean/blob/${COMMIT}/grh/src/${path}.lean`});
    }
  }
  return rows;
})()