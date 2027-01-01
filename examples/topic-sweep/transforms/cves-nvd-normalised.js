// NVD (CVE API 2.0, keywordSearch, published between the window's from and
// to): {time, source, title, url, snippet, author, via}. time is when NVD
// published the CVE; author the CNA that assigned it; via the CVE record at
// cve.org. The snippet starts with the CVSS severity when NVD has scored it
// (its backlog leaves many recent CVEs unscored).
(() => {
  const SOURCE = "nvd";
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
  if (!json || !Array.isArray(json.vulnerabilities)) return failed((json && (json.message || json.error)) || data || "no answer");
  const utc = (t) => (t && !/[zZ]|[+-]\d\d:?\d\d$/.test(t) ? t + "Z" : t);
  return inWindow(json.vulnerabilities.map(({cve}) => {
    const en = ((cve.descriptions || []).find((d) => d.lang === "en") || {}).value || "";
    const m = cve.metrics || {};
    const cvss = ((m.cvssMetricV40 || m.cvssMetricV31 || m.cvssMetricV30 || [])[0] || {}).cvssData;
    return {
      time: iso(utc(cve.published)),
      source: SOURCE,
      title: clip(`${cve.id}: ${text(en)}`, 200),
      url: "https://nvd.nist.gov/vuln/detail/" + cve.id,
      snippet: clip([cvss ? `CVSS ${cvss.baseScore} ${cvss.baseSeverity || ""}`.trim() : "not scored yet", cve.vulnStatus, text(en)].filter(Boolean).join(" · "), 500),
      author: cve.sourceIdentifier || "",
      via: "https://www.cve.org/CVERecord?id=" + cve.id,
    };
  }));
})()