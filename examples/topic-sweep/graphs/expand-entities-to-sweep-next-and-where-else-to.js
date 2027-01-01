// Expand: from this sweep to the next one. The entities named in the items'
// titles and snippets (CVE ids, domains, places, hashtags, organisations and
// acronyms, names), ranked by how many sources mention them. Hover one for
// the items that name it; click it to sweep for it (it becomes the search
// term and the Mastodon hashtag: every query runs again). The ↗ links look
// it up elsewhere. Below: the same term in sources this board doesn't query.
// Drill-down (one item, deeper) is in the time line above.
// --- sweep helpers: the same block in each graph of this board -------------
// (frontend/test/topic_sweep.test.mjs checks they match and tests them).
// merge: data[0] is the source list (data/sources.json), data[1..] each
// source's normalised rows in that list's order, or null when its query
// failed: the graph draws with what answered. Rows with the same URL
// (after dropping www., tracking parameters and fragments) are one item,
// kept at its earliest sighting; the others are listed in its `also`.
const SWEEP = (() => {
  const normUrl = (u) => {
    try {
      const x = new URL(String(u));
      x.protocol = "https:"; x.hash = "";
      x.hostname = x.hostname.toLowerCase().replace(/^www\./, "");
      for (const k of [...x.searchParams.keys()]) if (/^(utm_\w+|fbclid|gclid|mc_cid|mc_eid|ref|ref_src|cmpid)$/i.test(k)) x.searchParams.delete(k);
      return x.toString().replace(/\/+(\?|$)/, "$1");
    } catch { return String(u ?? "").trim(); }
  };
  function merge(data) {
    const [registry = [], ...inputs] = Array.isArray(data) ? data : [];
    const list = Array.isArray(registry) ? registry : [];
    const byUrl = new Map();
    const status = list.filter((s) => s.node).map((s, i) => {
      const rows = inputs[i];
      const st = {...s, answered: Array.isArray(rows), n: 0, dupes: 0, errors: []};
      for (const r of Array.isArray(rows) ? rows : []) {
        if (!r || r.error) { st.errors.push(r ? r.error : "empty row"); continue; }
        const t = Date.parse(r.time);
        if (!Number.isFinite(t)) continue;
        st.n++;
        const key = normUrl(r.url);
        const it = {...r, t, key, also: []};
        const prev = key && byUrl.get(key);
        if (!prev) { byUrl.set(key, it); continue; }
        st.dupes++;
        // the earliest sighting leads; the other is listed with it
        const [first, later] = it.t < prev.t ? [it, prev] : [prev, it];
        first.also = [...prev.also, {source: later.source, time: later.time, url: later.url, via: later.via}];
        byUrl.set(key, first);
      }
      return st;
    });
    const items = [...byUrl.values()].sort((a, b) => b.t - a.t);
    for (const st of status) st.kept = items.filter((x) => x.source === st.key).length;
    return {items, status, dupes: status.reduce((a, s) => a + s.dupes, 0),
            dropped: list.filter((s) => !s.node), byKey: Object.fromEntries(list.map((s) => [s.key, s]))};
  }
  // items per UTC day and source, from the window's first day to its last
  function perDay(items, from, to) {
    const day = (t) => new Date(t).toISOString().slice(0, 10);
    const counts = new Map();
    for (const it of items) { const k = day(it.t) + "|" + it.source; counts.set(k, (counts.get(k) || 0) + 1); }
    const days = [];
    for (let t = Date.parse(day(from)); t <= to; t += 864e5) days.push(day(t));
    return {days, rows: [...counts].map(([k, n]) => { const [d, source] = k.split("|"); return {day: d, source, n}; })};
  }
  // Entities in titles and snippets: CVE ids, domains (not the item's own
  // site), countries (places),
  // hashtags, acronyms and capitalised names. Patterns, not NER: a "name" may
  // be a person or an organisation (one ending in Inc, Group, Agency... is
  // an org). The search term itself is left out. Ranked by how many
  // sources mention it, then how many items.
  const COUNTRIES = "Afghanistan|Albania|Algeria|Angola|Argentina|Armenia|Australia|Austria|Azerbaijan|Bahrain|Bangladesh|Belarus|Belgium|Bolivia|Bosnia|Brazil|Bulgaria|Cambodia|Cameroon|Canada|Chile|China|Colombia|Congo|Costa Rica|Croatia|Cuba|Cyprus|Czechia|Czech Republic|Denmark|Ecuador|Egypt|Estonia|Ethiopia|Finland|France|Georgia|Germany|Ghana|Greece|Greenland|Guatemala|Haiti|Honduras|Hong Kong|Hungary|Iceland|India|Indonesia|Iran|Iraq|Ireland|Israel|Italy|Japan|Jordan|Kazakhstan|Kenya|Kosovo|Kuwait|Latvia|Lebanon|Libya|Lithuania|Luxembourg|Malaysia|Mali|Malta|Mexico|Moldova|Mongolia|Montenegro|Morocco|Mozambique|Myanmar|Nepal|Netherlands|New Zealand|Nicaragua|Niger|Nigeria|North Korea|Norway|Oman|Pakistan|Palestine|Gaza|Panama|Paraguay|Peru|Philippines|Poland|Portugal|Qatar|Romania|Russia|Rwanda|Saudi Arabia|Senegal|Serbia|Singapore|Slovakia|Slovenia|Somalia|South Africa|South Korea|Spain|Sri Lanka|Sudan|Sweden|Switzerland|Syria|Taiwan|Tanzania|Thailand|Tunisia|Turkey|Türkiye|Uganda|Ukraine|United Arab Emirates|UAE|United Kingdom|UK|United States|USA|US|Uruguay|Uzbekistan|Venezuela|Vietnam|Yemen|Zambia|Zimbabwe|Europe|Africa|Asia|Crimea|Donbas|Taipei|Beijing|Moscow|Kyiv|Washington|London|Paris|Berlin|Brussels|Tokyo|Tehran|Jerusalem|Tel Aviv|Stockholm|New York|San Francisco|Silicon Valley";
  const PLACE = new RegExp(`\\b(${COUNTRIES})\\b`, "g");
  const TLD = "com|org|net|io|gov|edu|mil|int|info|biz|dev|app|ai|eu|uk|de|fr|se|no|fi|dk|nl|ch|it|es|pl|ru|cn|jp|kr|in|br|au|ca|us|co|me|tv|xyz|onion|top|site|online";
  const DOMAIN = new RegExp(`(?<![@\\w.-])((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+(?:${TLD}))(?![\\w-]|\\.[a-z])`, "gi");
  const STOP = new Set(("The This That These Those A An And Or But If In On At To For From By With Of As Is Are Was Were Be Been Has Have Had Do Does Did " +
    "New How Why What When Where Who Which Will Can Could Should Would May Might Must Our Your Their His Her Its We You They It My Me Not No Yes " +
    "All Any Some More Most Top Best First Last Just Now Today Breaking Update Updates Report Reports Show Ask Tell Re RT Via Here There After Before " +
    "Over Under About Into Than Then Also Only Still Even Every Each Both Why's It's I'm Let's Get Got Make Made Use Using Used Read Watch See Look " +
    "January February March April May June July August September October November December Jan Feb Mar Apr Jun Jul Aug Sep Sept Oct Nov Dec " +
    "Monday Tuesday Wednesday Thursday Friday Saturday Sunday Mon Tue Wed Thu Fri Sat Sun Mr Ms Dr St Inc Ltd Co Vs Part Day Week Year Years").split(" "));
  const ACR_STOP = new Set("CVE CVSS HN AI API APIs URL URLs PDF HTTP HTTPS HTML JSON XML CSV SQL OS PC TV CEO CTO CFO PR AM PM ET UTC GMT GPT LLM LLMs OK FAQ DIY TL DR TLDR ID IDs IT IP USB CPU GPU RAM SSD OSS UI UX QA PoC POC RCE DoS DDoS XSS".split(" "));
  const ORG = /\b(Inc|Corp|Corporation|Ltd|LLC|GmbH|AB|AG|SA|Group|Labs?|University|Institute|Agency|Ministry|Department|Bank|Council|Commission|Police|Party|Foundation|Company|Association|Office|Court|Army|Navy|Force|Forces|Bureau|Authority|Service|Services|Systems|Technologies|Networks|Security|News|Times|Post|Journal)$/;
  const NAME = /\b[A-Z][a-z]+(?:['’-][A-Za-z]+)?(?:\s+(?:(?:de|van|von|der|al|bin|la|le)\s+)?[A-Z][a-z]+(?:['’-][A-Za-z]+)?){1,3}\b/g;
  const ACR = /\b[A-Z][A-Z0-9&]{1,5}\b/g;
  // LockBit, CrowdStrike, OpenAI; and a capitalised word after a lower-case one
  const CAMEL = /\b[A-Z][a-z]+[A-Z][A-Za-z]+\b/g;
  const WORD = /(?<=[a-z,;:]\s)[A-Z][a-z]{3,}\b/g;
  function entities(items, q) {
    const qn = String(q ?? "").toLowerCase().trim();
    const qwords = new Set(qn.split(/\s+/));
    const same = (n) => { const x = n.toLowerCase().replace(/^#/, ""); return !!qn && (x === qn || qwords.has(x) || x === qn.replace(/\s+/g, "")); };
    const found = new Map();
    // weak: only ever seen as one capitalised word ("Exploited", "Feed"):
    // kept when two sources name it
    const add = (kind, name, it, weak = false) => {
      if (!name || same(name)) return;
      const k = kind + "|" + name.toLowerCase();
      const e = found.get(k) || {kind, name, items: [], sources: new Set(), weak: true};
      e.weak = e.weak && weak;
      if (!e.items.includes(it)) e.items.push(it);
      e.sources.add(it.source);
      found.set(k, e);
    };
    for (const it of items) {
      const s = `${it.title ?? ""} . ${it.snippet ?? ""}`;
      for (const m of s.matchAll(/\bCVE-\d{4}-\d{4,7}\b/gi)) add("cve", m[0].toUpperCase(), it);
      // a domain named in the text, not the site the item is on (GDELT's snippet names its outlet)
      const own = [it.url, it.via].map((u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } });
      for (const m of s.matchAll(DOMAIN)) {
        const dom = m[1].toLowerCase().replace(/^www\./, "");
        if (/[a-z]/i.test(dom.split(".")[0]) && !/^(e\.g|i\.e)$/i.test(dom) && !own.includes(dom)) add("domain", dom, it);
      }
      const places = new Set([...s.matchAll(PLACE)].map((m) => m[1]));
      for (const p of places) add("place", p, it);
      for (const m of s.matchAll(/(?:^|\s)#([\p{L}\p{N}_]{3,})/gu)) add("hashtag", "#" + m[1], it);
      for (const m of s.matchAll(ACR)) if (!ACR_STOP.has(m[0]) && !places.has(m[0]) && !/^\d/.test(m[0]) && !/^CVE/.test(m[0])) add("org", m[0], it);
      for (const m of s.matchAll(NAME)) {
        const words = m[0].split(/\s+/);
        while (words.length && STOP.has(words[0])) words.shift();
        while (words.length && STOP.has(words[words.length - 1])) words.pop();
        const name = words.join(" ");
        if (words.length < 2 || places.has(name) || words.every((w) => places.has(w))) continue;
        add(ORG.test(name) ? "org" : "name", name, it);
      }
      for (const m of s.matchAll(CAMEL)) add("name", m[0], it);
      for (const m of s.matchAll(WORD)) if (!STOP.has(m[0]) && !places.has(m[0])) add("name", m[0], it, true);
    }
    return [...found.values()]
      .filter((e) => (e.items.length >= 2 || e.kind === "cve" || e.kind === "domain") && !(e.weak && e.sources.size < 2))
      .map(({weak, ...e}) => ({...e, sources: [...e.sources]}))
      .sort((a, b) => b.sources.length - a.sources.length || b.items.length - a.items.length || a.name.localeCompare(b.name));
  }
  // a hashtag for Mastodon from a name: letters and digits only
  const hashtag = (s) => String(s ?? "").replace(/^#/, "").normalize("NFKD").replace(/[^\p{L}\p{N}_]/gu, "").toLowerCase();
  return {normUrl, merge, perDay, entities, hashtag};
})();
// --- end of sweep helpers ---------------------------------------------------
const P = typeof parameters === "object" && parameters ? parameters : {};
const q = P.q || "{{q}}";
const {items, status, dropped, byKey} = SWEEP.merge(data);
const ents = SWEEP.entities(items.filter((d) => !d.bot), q);
const width = Math.max(560, fit?.width ?? 960);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[c]));
const enc = encodeURIComponent;
const link = (href, text, title = "") => `<a href="${esc(href)}" target="_blank" rel="noopener" title="${esc(title)}" style="color:#7dd3fc;text-decoration:none">${esc(text)}</a>`;
const label = (k) => (byKey[k] || {}).label || k;
const color = (k) => (byKey[k] || {}).color || "#a1a1aa";

const KINDS = [
  ["cve", "CVE ids", "A vulnerability named in the items: its NVD entry and the CVE record."],
  ["domain", "Domains", "Sites named in the text (not the sites the items are on): the site, its certificates (crt.sh) and its history (Wayback)."],
  ["org", "Organisations and acronyms", "Names ending in Inc, Group, Agency, Ministry…, and acronyms. An acronym may be a technology, not an organisation."],
  ["name", "Names (people or organisations)", "Capitalised names found by pattern, not by a language model: check before relying on one."],
  ["place", "Places", "Countries, regions and a few capitals named in the items."],
  ["hashtag", "Hashtags", "From posts (Mastodon, Bluesky): sweep one to follow that conversation."],
];
const lookups = (e) => {
  const n = e.name.replace(/^#/, "");
  const wiki = link("https://en.wikipedia.org/w/index.php?search=" + enc(n), "Wikipedia ↗", "Search Wikipedia");
  switch (e.kind) {
    case "cve": return [link("https://nvd.nist.gov/vuln/detail/" + n, "NVD ↗"), link("https://www.cve.org/CVERecord?id=" + n, "CVE.org ↗"),
                        link("https://github.com/search?type=code&q=" + enc(n), "code ↗", "GitHub code search (sign-in)")];
    case "domain": return [link("https://" + n, "site ↗"), link("https://crt.sh/?q=" + enc(n), "certificates ↗", "Certificate transparency: crt.sh"),
                           link("https://web.archive.org/web/*/" + n, "Wayback ↗")];
    case "place": return [wiki, link("https://www.openstreetmap.org/search?query=" + enc(n), "map ↗")];
    case "hashtag": return [link("https://mastodon.social/tags/" + enc(n), "Mastodon ↗"), link("https://bsky.app/hashtag/" + enc(n), "Bluesky ↗")];
    default: return [wiki, link("https://www.wikidata.org/w/index.php?search=" + enc(n), "Wikidata ↗")];
  }
};

const wrap = d3.create("div").style("width", width + "px").style("font", "12px system-ui, sans-serif").style("color", "currentColor").style("line-height", "1.5");
wrap.append("div").html(`<b style="font-size:14px">Expand from “${esc(q)}”</b> <span style="color:#a1a1aa">· ${ents.length} entities named at least twice (CVE ids and domains once) in ${items.length} items · click one to sweep for it</span>`);

for (const [kind, title, about] of KINDS) {
  const list = ents.filter((e) => e.kind === kind).slice(0, kind === "name" || kind === "org" ? 24 : 16);
  if (!list.length) continue;
  const sec = wrap.append("div").style("margin-top", "8px");
  sec.append("div").html(`<b>${title}</b> <span style="color:#a1a1aa" title="${esc(about)}">ⓘ ${esc(about)}</span>`);
  const row = sec.append("div").style("display", "flex").style("flex-wrap", "wrap").style("gap", "4px 6px").style("margin-top", "2px");
  const chip = row.selectAll("span.chip").data(list).join("span").attr("class", "chip")
    .style("border", "1px solid #3f3f46").style("border-radius", "10px").style("padding", "0 8px").style("white-space", "nowrap");
  chip.append("span").style("cursor", "pointer").style("font-weight", "600")
    .html((e) => `${esc(e.name)} <span style="color:#a1a1aa;font-weight:400">${e.items.length}</span> ` +
      e.sources.map((k) => `<span style="color:${color(k)}" title="${esc(label(k))}">●</span>`).join(""))
    .on("pointermove", (event, e) => seebra.tooltip.show(
      `<b>${esc(e.name)}</b> · ${e.items.length} item${e.items.length === 1 ? "" : "s"} in ${e.sources.length} source${e.sources.length === 1 ? "" : "s"}<br>` +
      e.items.slice(0, 6).map((d) => `<span style="color:${color(d.source)}">●</span> ${esc(d.title.slice(0, 110))}`).join("<br>") +
      (e.items.length > 6 ? `<br>… and ${e.items.length - 6} more` : "") +
      `<br><span style="color:#a1a1aa">click: sweep every source for “${esc(e.name)}”</span>`, event))
    .on("pointerleave", () => seebra.tooltip.hide())
    .on("click", (event, e) => setParameter({q: e.kind === "hashtag" ? e.name.slice(1) : e.name, hashtag: SWEEP.hashtag(e.name) || P.hashtag || ""}));
  chip.append("span").style("margin-left", "6px").style("font-size", "11px").html((e) => lookups(e).join(" "));
}
if (!ents.length) wrap.append("div").style("color", "#a1a1aa").style("margin-top", "8px")
  .text("No entity is named twice yet: widen the window, or try a broader term.");

// --- widen: the same term where this board doesn't look ------------------------
const other = [
  ...status.map((s) => ({label: s.label + " (its own search page)", href: s.search + enc(s.key === "mastodon" ? (P.hashtag || "{{hashtag}}") : q)})),
  ...dropped.map((s) => ({label: s.label + " (not queried: " + s.dropped + ")", href: s.search + enc(q)})),
  {label: "GDELT: coverage volume over 3 months (timeline)", href: "https://api.gdeltproject.org/api/v2/doc/doc?mode=timelinevol&timespan=3months&query=" + enc(q)},
  {label: "Wikipedia page views of the top article (Wikimedia)", href: "https://pageviews.wmcloud.org/?project=en.wikipedia.org&range=latest-90&pages=" + enc(String(q).replace(/ /g, "_"))},
];
const w = wrap.append("div").style("margin-top", "12px");
w.append("div").html(`<b>Widen: “${esc(q)}” elsewhere</b> <span style="color:#a1a1aa">· the sources' own search pages go further back and deeper than their APIs' first page</span>`);
w.append("div").style("columns", width > 800 ? 2 : 1).html(other.map((o) => `· ${link(o.href, o.label + " ↗")}`).join("<br>"));
wrap.append("div").style("color", "#a1a1aa").style("margin-top", "8px").text(
  "Entities come from titles and snippets only (GDELT gives titles; Wikipedia and NVD the first lines), by pattern: names split or joined wrongly, " +
  "a headline's capitalised words taken for names, and places limited to a list of countries and capitals. Bot-filed GitHub issues are left out. " +
  "A new sweep replaces this one: note what you found first (pin it, or add it to the ontology).");
return wrap.node();