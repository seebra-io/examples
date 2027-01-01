// Wikipedia (English): the articles that match, most recently edited first
// (data[0], list=search), with each one's latest edit (data[1], the same
// search as a generator with its newest revision): {time, source, title,
// url, snippet, author, via}. time and author are the latest edit's, so this
// lane shows where Wikipedia is being changed about the topic, not when an
// article was written; via is that edit's diff.
(() => {
  const SOURCE = "wikipedia";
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
  const [search, edits] = (Array.isArray(data) ? data : [data]).map((d) => (typeof d === "string" ? (() => { try { return JSON.parse(d); } catch { return null; } })() : d));
  if (!search) return failed("no answer");
  const wiki = (t) => "https://en.wikipedia.org/wiki/" + encodeURIComponent(String(t).replace(/ /g, "_"));
  const last = new Map(((edits && edits.query && edits.query.pages) || []).map((p) => [p.title, {...(p.revisions || [])[0], description: p.description}]));
  return inWindow(((search.query && search.query.search) || []).map((s) => {
    const e = last.get(s.title) || {};
    return {
      time: iso(e.timestamp || s.timestamp),
      source: SOURCE,
      title: s.title,
      url: wiki(s.title),
      snippet: clip([e.description, text(s.snippet), e.revid ? "last edit: " + (text(e.comment) || "(no summary)") : ""].filter(Boolean).join(" — "), 400),
      author: e.user || "",
      via: e.revid ? `https://en.wikipedia.org/w/index.php?diff=${e.revid}${e.parentid ? "&oldid=" + e.parentid : ""}` : wiki(s.title) + "?action=history",
    };
  }));
})()