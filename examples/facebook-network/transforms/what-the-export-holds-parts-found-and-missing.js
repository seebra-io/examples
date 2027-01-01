// What the export holds, and what it doesn't: each part this board reads,
// found or missing (you choose the categories when you ask Facebook for the
// export), how many files and records, and its dates. Read this before
// reading the network: a missing part is a gap, not an absence of people.
(() => {
  const x = data || {};
  const p = x.parts || {};
  const dates = (ds) => { const v = ds.filter(Boolean).sort(); return v.length ? [v[0], v[v.length - 1]] : [null, null]; };
  const rel = (k) => (x.relations || []).filter((r) => k(r.relation));
  const th = x.threads || [];
  const inter = (k) => (x.interactions || []).filter((i) => i.kind === k);
  const rows = [
    ["profile", "your name (to leave you out of the people)", x.me ? 1 : 0, [null, null], x.me ? `you: ${x.me}` : "not found: your name was guessed from the chats"],
    ["friends", "friends list, with when you became friends", rel((r) => r === "friend").length, dates(rel((r) => r === "friend").map((r) => r.date)), "today's friends only; removed friends are a separate list"],
    ["requests and followers", "friend requests, removed friends, followers", rel((r) => r !== "friend").length, dates(rel((r) => r !== "friend").map((r) => r.date)), ""],
    ["messages", "Messenger chats: participants, message counts per person, reactions", th.length, dates(th.flatMap((t) => [t.first, t.last])),
      `${th.filter((t) => t.group_chat).length} group chats, ${th.reduce((a, t) => a + t.messages, 0)} messages; end-to-end encrypted chats are exported separately by Messenger and may be missing`],
    ["comments", "your comments on others' posts", inter("comment").filter((i) => !i.group).length, dates(inter("comment").map((i) => i.date)), "the person is read from Facebook's title (\"… on Name's post\"); a title without a name counts for nobody"],
    ["comments in groups", "your comments in Facebook groups", inter("comment").filter((i) => i.group).length, [null, null], ""],
    ["reactions", "your likes and reactions on others' posts", inter("reaction").length, dates(inter("reaction").map((i) => i.date)), "others' reactions to your posts aren't in the export"],
    ["groups", "Facebook groups you joined or run", (x.groups || []).length, dates((x.groups || []).map((g) => g.joined)), "a group's members aren't exported"],
  ];
  const sample = /^made up/.test(x.read || "");
  const source = { part: "source", status: sample ? "sample" : "your export", records: 0, files: x.files || 0, from: null, to: null,
    holds: sample ? "the made-up sample: open your own export with the data node's Your files…" : "your own export, read in this browser (not uploaded)",
    note: (x.sources || []).join(", "), example_file: "" };
  return [source].concat(rows.map(([part, holds, records, [from, to], note]) => ({
    part, status: (p[part] || []).length ? "found" : "missing", records, files: (p[part] || []).length, from, to, holds, note,
    example_file: (p[part] || [])[0] || "",
  })).concat([{ part: "other files", status: x.skipped && x.skipped.count ? "skipped" : "", records: 0, files: x.skipped ? x.skipped.count : 0,
    from: null, to: null, holds: "photos, videos, HTML and everything not JSON: not read", note: x.skipped ? Object.entries(x.skipped.reasons || {}).map(([k, v]) => `${v} ${k}`).join(", ") : "", example_file: "" }]));
})()