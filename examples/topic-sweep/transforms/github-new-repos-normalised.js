// GitHub repositories created in the window that match the term (search/
// repositories): {time, source, title, url, snippet, author, via}. time is
// when the repository was created: new tools, proofs of concept, datasets
// and forks about the topic. via is the owner's page.
(() => {
  const SOURCE = "github-repos";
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
  return inWindow(json.items.map((r) => ({
    time: iso(r.created_at),
    source: SOURCE,
    title: r.full_name,
    url: r.html_url,
    snippet: clip([text(r.description), [r.language, `${r.stargazers_count ?? 0} stars`, r.fork ? "fork" : ""].filter(Boolean).join(" · ")].filter(Boolean).join(" — "), 400),
    author: (r.owner && r.owner.login) || "",
    via: r.owner ? "https://github.com/" + r.owner.login : "",
  })));
})()