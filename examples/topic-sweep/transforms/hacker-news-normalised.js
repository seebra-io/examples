// Hacker News (Algolia search_by_date, stories): {time, source, title, url,
// snippet, author, via}. url is the story's link (the thread for Ask/Show HN
// without one); via is always the HN thread, where the discussion is.
(() => {
  const SOURCE = "hn";
  const from = Date.parse("{{from}}") || 0;
  const ENT = {amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " ", "#39": "'"};
  const text = (h) => String(h ?? "").replace(/<br\s*\/?>|<\/p>/gi, " ").replace(/<[^>]*>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => ENT[e.toLowerCase()] ??
      (e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : m))
    .replace(/\s+/g, " ").trim();
  const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);
  const iso = (t) => { const ms = Date.parse(t); return Number.isFinite(ms) ? new Date(ms).toISOString() : null; };
  const json = typeof data === "string" ? (() => { try { return JSON.parse(data); } catch { return null; } })() : data;
  const failed = (why) => [{source: SOURCE, error: clip(text(why), 300)}];
  const inWindow = (rows) => rows.filter((r) => r.time && Date.parse(r.time) >= from);
  if (!json) return failed(data || "no answer");
  return inWindow((json.hits || []).map((h) => {
    const thread = "https://news.ycombinator.com/item?id=" + h.objectID;
    return {
      time: iso(h.created_at || (h.created_at_i && h.created_at_i * 1000)),
      source: SOURCE,
      title: clip(text(h.title || h.story_title), 200) || "(untitled)",
      url: h.url || thread,
      snippet: clip([`${h.points ?? 0} points · ${h.num_comments ?? 0} comments`, text(h.story_text)].filter(Boolean).join(" — "), 400),
      author: h.author || "",
      via: thread,
    };
  }));
})()