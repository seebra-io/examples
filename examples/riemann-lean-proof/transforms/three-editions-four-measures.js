// The three editions side by side, one row per edition and measure.
data.editions.flatMap(e => [
  ["Lines of code", e.code_lines, "lines", "source lines without blanks and comments"],
  ["Files", e.files, "files", "Lean modules"],
  ["Exported proof", e.export_bytes / 1e9, "GB", "the kernel's view: every declaration, fully elaborated (Mathlib's included)"],
  ["Declarations", e.declarations, "declarations", "in the exported proof, Mathlib's included"],
].map(([measure, value, unit, about]) => ({edition: e.edition, measure, value, unit, about, released: e.released, by: e.by,
  lean: e.lean, mathlib: e.mathlib, source: e.source, checks: e.checks})))