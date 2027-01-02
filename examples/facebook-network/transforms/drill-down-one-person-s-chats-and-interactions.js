// Drill down into one person ({{person}}: click a person in the 3D view and
// pick Drill down, or type a name in Parameters): every chat and interaction
// with them the export holds, newest first, with the file each came from.
(() => {
  const who = "{{person}}";
  const x = data || {};
  const me = x.me;
  const out = [];
  for (const t of x.threads || []) {
    if (!t.participants.includes(who)) continue;
    out.push({
      kind: t.group_chat ? "group chat" : "1:1 chat",
      what: t.title + (t.folder !== "inbox" ? ` (${t.folder.replace(/_/g, " ")})` : ""),
      first: t.first, last: t.last,
      messages: t.messages,
      by_them: t.by[who] || 0,
      by_you: t.by[me] || 0,
      their_reactions: t.reactions[who] || 0,
      others: t.participants.filter((p) => p !== who && p !== me).join(", "),
      file: t.file + (t.files > 1 ? ` (+${t.files - 1} more)` : ""),
    });
  }
  for (const i of x.interactions || []) {
    if (i.person !== who) continue;
    out.push({ kind: i.kind === "comment" ? "your comment" : "your reaction" + (i.reaction ? ` (${i.reaction})` : ""),
      what: i.what + (i.group ? ` · in ${i.group}` : ""), first: i.date, last: i.date, messages: 0, by_them: 0, by_you: 1,
      their_reactions: 0, others: "", file: i.file });
  }
  for (const f of x.relations || []) {
    if (f.person !== who) continue;
    out.push({ kind: f.relation, what: f.relation === "friend" ? "friends since" : f.relation, first: f.date, last: f.date,
      messages: 0, by_them: 0, by_you: 0, their_reactions: 0, others: "", file: f.file });
  }
  if (!out.length) return [{ kind: "nothing", what: who ? `No chat or interaction with "${who}" in this export (names must match exactly).` : "Pick a person: click one in the 3D view, then Drill down.", first: null, last: null, messages: 0, by_them: 0, by_you: 0, their_reactions: 0, others: "", file: "" }];
  return out.sort((a, b) => String(b.last || "").localeCompare(String(a.last || "")));
})()