// arXiv (API query, newest submissions first; Atom XML read as text):
// {time, source, title, url, snippet, author, via}. url is the abstract
// page, via the PDF (the full text). Preprints: not peer reviewed.
(() => {
  const SOURCE = "arxiv";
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
  const xml = typeof data === "string" ? data : "";
  if (!/<feed[\s>]/.test(xml)) return failed(xml || "no answer");
  const tag = (s, t) => { const m = s.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? m[1] : ""; };
  return inWindow([...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const abs = tag(e, "id").trim().replace(/^http:/, "https:");
    const authors = [...e.matchAll(/<author>\s*<name>([\s\S]*?)<\/name>/g)].map((m) => text(m[1]));
    return {
      time: iso(tag(e, "published").trim()),
      source: SOURCE,
      title: clip(text(tag(e, "title")), 200),
      url: abs,
      snippet: clip(text(tag(e, "summary")), 500),
      author: authors.length > 3 ? authors.slice(0, 3).join(", ") + " et al." : authors.join(", "),
      via: abs.replace("/abs/", "/pdf/"),
    };
  }).filter((r) => r.url));
})()