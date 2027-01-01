// GitHub issues opened in the window that mention the term (search/issues,
// newest first): {time, source, title, url, snippet, author, via}. via is
// the repository. Bots (author ending in [bot]) file many of these: their
// rows say bot: true, and the timeline can leave them out.
(() => {
  const SOURCE = "github-issues";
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
  if (!json || !Array.isArray(json.items)) return failed((json && json.message) || data || "no answer");
  return inWindow(json.items.map((i) => {
    const repo = String(i.repository_url || "").replace("https://api.github.com/repos/", "");
    const login = (i.user && i.user.login) || "";
    return {
      time: iso(i.created_at),
      source: SOURCE,
      title: clip(text(i.title), 200),
      url: i.html_url,
      snippet: clip([`${repo} · ${i.state} · ${i.comments ?? 0} comments`, text(i.body)].filter(Boolean).join(" — "), 400),
      author: login,
      via: repo ? "https://github.com/" + repo : "",
      bot: /\[bot\]$/.test(login),
    };
  }));
})()