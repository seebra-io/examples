// Bluesky (app.bsky.feed.searchPosts on the public AppView, newest first,
// since the window's start): {time, source, title, url, snippet, author,
// via}. url is the post on bsky.app (its at:// URI's record key); via is
// the author's profile. Bluesky says this public search may refuse (403);
// then the row with `error` says so and the rest of the sweep stands.
(() => {
  const SOURCE = "bluesky";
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
  if (!json || !Array.isArray(json.posts)) return failed((json && (json.message || json.error)) || data || "no answer");
  return inWindow(json.posts.map((p) => {
    const handle = (p.author && (p.author.handle || p.author.did)) || "";
    const rkey = String(p.uri || "").split("/").pop();
    const body = text(p.record && p.record.text);
    return {
      time: iso((p.record && p.record.createdAt) || p.indexedAt),
      source: SOURCE,
      title: clip(body, 140) || "(no text)",
      url: `https://bsky.app/profile/${handle}/post/${rkey}`,
      snippet: clip([body, `${p.likeCount ?? 0} likes · ${p.repostCount ?? 0} reposts · ${p.replyCount ?? 0} replies`].join(" — "), 500),
      author: handle ? "@" + handle : "",
      via: `https://bsky.app/profile/${handle}`,
    };
  }));
})()