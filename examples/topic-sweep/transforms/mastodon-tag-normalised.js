// Mastodon (mastodon.social's public timeline for the hashtag parameter):
// {time, source, title, url, snippet, author, via}. A hashtag, not a full-text
// search: Mastodon only searches posts for signed-in users. One instance's
// view of the fediverse: posts it knows about (its users' and those it
// federates with). A boost is shown as the post boosted.
(() => {
  const SOURCE = "mastodon";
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
  if (!Array.isArray(json)) return failed((json && json.error) || data || "no answer");
  return inWindow(json.map((s0) => {
    const s = s0.reblog || s0;
    const body = text([s.spoiler_text, s.content].filter(Boolean).join(" — "));
    const acct = (s.account && s.account.acct) || "";
    return {
      time: iso(s.created_at),
      source: SOURCE,
      title: clip(body, 140) || "(no text)",
      url: s.url || s.uri,
      snippet: clip(body, 500),
      author: acct ? "@" + acct : "",
      via: (s.account && s.account.url) || "",
    };
  }));
})()