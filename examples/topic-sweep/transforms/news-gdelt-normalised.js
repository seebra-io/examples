// GDELT DOC 2.0 (artlist): news articles worldwide, as the one shape every
// source is normalised to: {time, source, title, url, snippet, author, via}.
// GDELT gives no text, so the snippet says where the article is from (site,
// language, country of the outlet). time: when GDELT first saw the article,
// not when it was published. A row with `error` says why there is nothing
// (GDELT answers "phrase too short" or "timespan too long" as plain text).
(() => {
  const SOURCE = "gdelt";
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
  const seen = (s) => iso(String(s || "").replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z?$/, "$1-$2-$3T$4:$5:$6Z"));
  return inWindow((json.articles || []).map((a) => ({
    time: seen(a.seendate),
    source: SOURCE,
    title: clip(text(a.title), 200) || a.url,
    url: a.url,
    snippet: [a.domain, a.language, a.sourcecountry].filter(Boolean).join(" · "),
    author: a.domain || "",
    via: a.domain ? "https://" + a.domain : "",
  })));
})()