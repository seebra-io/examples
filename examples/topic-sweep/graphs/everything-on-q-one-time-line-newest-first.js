// One search term, many public sources: everything they return about it, on
// one time line, newest first. Each lane is a source; each dot an item
// (a news article, a post, a story, an issue, a repository, a CVE, a paper,
// a Wikipedia edit). Hover a dot or a row: source, time, snippet. Click it:
// drill down (the item, its place at the source, its duplicates, the same
// author). Click a source in the legend to hide or show it; click a day's
// bar to list that day only. The window buttons move the window to now.
// Expand (entities to search next) is the next graph.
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
const fromMs = Date.parse(P.from || "{{from}}");
const toMs = Date.parse(P.to || "{{to}}") + 864e5 - 1;
const now = Date.now();
const {items, status, dupes, dropped, byKey} = SWEEP.merge(data);
const width = Math.max(640, fit?.width ?? 960);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[c]));
const ago = (t) => { const h = (now - t) / 36e5; return h < 1 ? `${Math.max(1, Math.round(h * 60))} min ago` : h < 48 ? `${Math.round(h)} h ago` : `${Math.round(h / 24)} days ago`; };
const when = (t) => new Date(t).toISOString().replace("T", " ").slice(0, 16) + " UTC";
const label = (k) => (byKey[k] || {}).label || k;
const color = (k) => (byKey[k] || {}).color || "#a1a1aa";
const link = (href, text) => href ? `<a href="${esc(href)}" target="_blank" rel="noopener" style="color:#7dd3fc">${esc(text)}</a>` : "";
const ymd = (t) => new Date(t).toISOString().slice(0, 10);

const hidden = new Set();
let hideBots = true;
let dayOnly = null;
let pinned = null;
let authorOnly = null;
// what the filters leave: base (bars) and, within it, the day picked (dots, list)
const base = () => items.filter((d) => !hidden.has(d.source) && !(hideBots && d.bot) && (!authorOnly || d.author === authorOnly));

const wrap = d3.create("div").style("width", width + "px").style("font", "12px system-ui, sans-serif").style("color", "currentColor").style("line-height", "1.5");

// --- header: what was asked, the window, and moving it -----------------------
const head = wrap.append("div").style("display", "flex").style("flex-wrap", "wrap").style("gap", "8px").style("align-items", "baseline");
head.append("b").style("font-size", "14px").text(`“${q}”`);
head.append("span").style("color", "#a1a1aa")
  .text(`${items.length} items from ${status.filter((s) => s.kept).length} of ${status.length} sources · ${dupes} duplicate${dupes === 1 ? "" : "s"} merged · window ${ymd(fromMs)} → ${ymd(toMs)}`);
const stale = now - toMs > 2 * 864e5;
for (const n of [1, 7, 30, 90]) {
  head.append("button").text(n === 1 ? "last day" : `last ${n} days`)
    .attr("title", `Set from, to and days to the last ${n} day(s) up to today: every query runs again`)
    .style("font", "inherit").style("padding", "1px 8px").style("border-radius", "9px").style("cursor", "pointer")
    .style("border", "1px solid #3f3f46").style("background", Math.round((toMs - fromMs) / 864e5) === n && !stale ? "#27272a" : "transparent").style("color", "inherit")
    .on("click", () => setParameter({days: String(n), from: ymd(now - n * 864e5), to: ymd(now)}));
}
if (stale) head.append("span").style("color", "#fbbf24").text(`⚠ the window ended ${ago(toMs)}: GDELT still reads the last ${P.days || "{{days}}"} days, the others from ${ymd(fromMs)}. Pick a window to move it to now.`);

// --- legend: sources, their counts, and which did not answer ------------------
const legend = wrap.append("div").style("display", "flex").style("flex-wrap", "wrap").style("gap", "4px 12px").style("margin", "6px 0");
const chips = legend.selectAll("span").data(status).join("span").style("cursor", "pointer").style("white-space", "nowrap")
  .html((s) => `<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${s.color};margin-right:4px"></span>${esc(s.label)} ` +
    (s.answered && !s.errors.length ? `<span style="color:#a1a1aa">${s.kept}${s.dupes ? ` (+${s.dupes} dup)` : ""}</span>` : `<span style="color:#f87171">✕ ${s.answered ? "error" : "no answer"}</span>`))
  .on("pointermove", (event, s) => seebra.tooltip.show(`<b>${esc(s.label)}</b><br>${esc(s.coverage)}<br>window: ${esc(s.window)}<br>limits: ${esc(s.limits)}<br>terms: ${esc(s.terms)}` +
    (s.errors.length ? `<br><span style="color:#f87171">${esc(s.errors[0])}</span>` : !s.answered ? `<br><span style="color:#f87171">its query failed or was refused: open the query on the board for the message</span>` : "") +
    `<br><span style="color:#a1a1aa">click: hide or show this source</span>`, event))
  .on("pointerleave", () => seebra.tooltip.hide())
  .on("click", (event, s) => { hidden.has(s.key) ? hidden.delete(s.key) : hidden.add(s.key); redraw(); });
legend.append("label").style("cursor", "pointer").style("color", "#a1a1aa")
  .html(`<input type="checkbox" checked style="vertical-align:middle"> hide bot-filed GitHub issues`)
  .select("input").on("change", function () { hideBots = this.checked; redraw(); });

// --- lanes: one per source, items as dots on time ----------------------------
const lanes = status.map((s) => s.key);
const laneH = 22, m = {l: 120, r: 16, t: 8, b: 22};
const x = d3.scaleTime().domain([Math.min(fromMs, d3.min(items, (d) => d.t) ?? fromMs), now]).range([m.l, width - m.r]).nice();
const y = d3.scaleBand().domain(lanes).range([m.t, m.t + lanes.length * laneH]).padding(0.2);
const svg = wrap.append("svg").attr("width", width).attr("height", m.t + lanes.length * laneH + m.b).style("display", "block");
svg.append("g").attr("transform", `translate(0,${m.t + lanes.length * laneH})`).call(d3.axisBottom(x).ticks(width / 110)).attr("color", "#71717a");
svg.append("g").selectAll("text").data(status).join("text").attr("x", m.l - 8).attr("y", (s) => y(s.key) + y.bandwidth() / 2).attr("dy", "0.35em")
  .attr("text-anchor", "end").attr("fill", (s) => (s.answered && !s.errors.length ? "currentColor" : "#f87171")).text((s) => s.label);
svg.append("g").selectAll("line").data(lanes).join("line").attr("x1", m.l).attr("x2", width - m.r)
  .attr("y1", (k) => y(k) + y.bandwidth() / 2).attr("y2", (k) => y(k) + y.bandwidth() / 2).attr("stroke", "#27272a");
svg.append("rect").attr("x", x(fromMs)).attr("y", m.t).attr("width", Math.max(0, x(Math.min(toMs, now)) - x(fromMs))).attr("height", lanes.length * laneH)
  .attr("fill", "#fafafa").attr("fill-opacity", 0.03);
const dotsG = svg.append("g");

const tip = (d) => `<b>${esc(d.title)}</b><br><span style="color:${color(d.source)}">${esc(label(d.source))}</span> · ${when(d.t)} (${ago(d.t)})` +
  (d.author ? ` · ${esc(d.author)}` : "") + (d.bot ? " · bot" : "") +
  (d.snippet ? `<br>${esc(d.snippet.slice(0, 280))}${d.snippet.length > 280 ? "…" : ""}` : "") +
  (d.also.length ? `<br>also on: ${d.also.map((a) => esc(label(a.source))).join(", ")}` : "") +
  `<br><span style="color:#a1a1aa">click: drill down into this item</span>`;

// --- per-source counts per day -------------------------------------------------
const barsH = 90;
const bars = wrap.append("svg").attr("width", width).attr("height", barsH + 20).style("display", "block");
const caption = wrap.append("div").style("color", "#a1a1aa");

// --- drill-down panel and the merged list ------------------------------------
const panel = wrap.append("div").style("min-height", "20px").style("margin", "6px 0").style("padding", "6px 8px").style("border-left", "2px solid #3f3f46");
const listHead = wrap.append("div").style("margin-top", "4px").style("color", "#a1a1aa");
const list = wrap.append("div").style("max-height", "420px").style("overflow", "auto");

function pin(d) {
  pinned = d;
  redraw();
  if (!d) { panel.html(`<span style="color:#a1a1aa">Drill down: click a dot or a row for the item, where it came from and what else is known about it here.</span>`); return; }
  const s = byKey[d.source] || {};
  const sameAuthor = d.author ? items.filter((x) => x !== d && x.author === d.author) : [];
  panel.html(`<b>${esc(d.title)}</b><br>` +
    `<span style="color:${color(d.source)}">${esc(label(d.source))}</span> · ${when(d.t)} · ${esc(d.author || "no author given")}<br>` +
    (d.snippet ? `<div style="color:#d4d4d8;margin:3px 0">${esc(d.snippet)}</div>` : "") +
    [link(d.url, "Open the item ↗"), link(d.via, `${s.via || "source page"} ↗`),
     d.url ? link("https://web.archive.org/web/*/" + d.url, "archived copies (Wayback) ↗") : ""].filter(Boolean).join(" · ") +
    (d.also.length ? `<br>Also reported by: ${d.also.map((a) => `${esc(label(a.source))} ${link(a.url, ago(Date.parse(a.time)))}`).join(", ")}` : "") +
    (sameAuthor.length ? `<br>Same author in this sweep: <a href="#" data-author="1" style="color:#7dd3fc">${sameAuthor.length} more item${sameAuthor.length === 1 ? "" : "s"}</a>` : "") +
    `<br><span style="color:#a1a1aa">Expand from here: the entities in it are in the next graph (click one to sweep for it).</span>`);
  panel.select("[data-author]").on("click", (event) => { event.preventDefault(); authorOnly = d.author; redraw(); });
}

function redraw() {
  const all = base();
  const rows = all.filter((d) => !dayOnly || ymd(d.t) === dayOnly);
  chips.style("opacity", (s) => (hidden.has(s.key) ? 0.35 : 1));
  dotsG.selectAll("circle").data(rows, (d) => d.key + d.source).join("circle")
    .attr("cx", (d) => x(d.t)).attr("cy", (d) => y(d.source) + y.bandwidth() / 2).attr("r", (d) => (d === pinned ? 6 : 4))
    .attr("fill", (d) => color(d.source)).attr("fill-opacity", 0.75).attr("stroke", (d) => (d === pinned ? "#fff" : d.also.length ? "#fafafa" : "none"))
    .attr("stroke-width", (d) => (d === pinned ? 2 : 1)).style("cursor", "pointer")
    .on("pointermove", (event, d) => seebra.tooltip.show(tip(d), event))
    .on("pointerleave", () => seebra.tooltip.hide())
    .on("click", (event, d) => pin(d));

  // bars: items per day, stacked by source (the visible ones)
  const {days, rows: per} = SWEEP.perDay(all, Math.min(fromMs, x.domain()[0]), now);
  const keys = lanes.filter((k) => !hidden.has(k));
  const byDay = d3.rollup(per, (v) => Object.fromEntries(v.map((r) => [r.source, r.n])), (r) => r.day);
  const table = days.map((day) => ({day, ...Object.fromEntries(keys.map((k) => [k, (byDay.get(day) || {})[k] || 0]))}));
  const stack = d3.stack().keys(keys)(table);
  // the same time axis as the lanes above: a bar spans its UTC day
  const bx = (day) => x(Date.parse(day));
  const bw = (day) => Math.max(1, x(Date.parse(day) + 864e5) - x(Date.parse(day)) - 1);
  const by = d3.scaleLinear().domain([0, d3.max(table, (r) => d3.sum(keys, (k) => r[k])) || 1]).nice().range([barsH, 14]);
  bars.selectAll("*").remove();
  bars.append("text").attr("x", m.l - 30).attr("y", 12).attr("text-anchor", "end").attr("fill", "#a1a1aa").text("items per day");
  bars.append("g").attr("transform", `translate(${m.l},0)`).call(d3.axisLeft(by).ticks(3)).attr("color", "#71717a");
  bars.append("g").attr("transform", `translate(0,${barsH})`).call(d3.axisBottom(x).ticks(width / 110)).attr("color", "#71717a");
  bars.append("g").selectAll("g").data(stack).join("g").attr("fill", (s) => color(s.key))
    .selectAll("rect").data((s) => s.map((v) => ({key: s.key, v}))).join("rect")
    .attr("x", (d) => bx(d.v.data.day)).attr("width", (d) => bw(d.v.data.day)).attr("y", (d) => by(d.v[1])).attr("height", (d) => by(d.v[0]) - by(d.v[1]))
    .attr("opacity", (d) => (!dayOnly || d.v.data.day === dayOnly ? 0.85 : 0.3)).style("cursor", "pointer")
    .on("pointermove", (event, d) => seebra.tooltip.show(`<b>${d.v.data.day}</b><br>` +
      keys.filter((k) => d.v.data[k]).map((k) => `<span style="color:${color(k)}">●</span> ${esc(label(k))}: ${d.v.data[k]}`).join("<br>") +
      `<br><span style="color:#a1a1aa">click: list this day only (again: all days)</span>`, event))
    .on("pointerleave", () => seebra.tooltip.hide())
    .on("click", (event, d) => { dayOnly = dayOnly === d.v.data.day ? null : d.v.data.day; redraw(); });
  caption.text("A day's height is what the sources returned for it, not how much was said: each source returns at most its newest 40–250 items, so a busy source fills only its last days. " +
    "Dates are UTC. Dots with a white ring were also returned by another source (merged by URL).");

  // the list: newest first
  const filters = [dayOnly && `on ${dayOnly}`, authorOnly && `by ${authorOnly}`, hidden.size && `${hidden.size} source(s) hidden`, hideBots && "bots hidden"].filter(Boolean);
  listHead.html(`${rows.length} items, newest first${filters.length ? " · " + filters.join(" · ") : ""}` +
    (dayOnly || authorOnly ? ` · <a href="#" style="color:#7dd3fc">show all</a>` : ""));
  listHead.select("a").on("click", (event) => { event.preventDefault(); dayOnly = null; authorOnly = null; redraw(); });
  list.selectAll("div").data(rows.slice(0, 300), (d) => d.key + d.source).join("div")
    .style("display", "grid").style("grid-template-columns", "92px 110px 1fr").style("gap", "8px").style("padding", "2px 0")
    .style("border-top", "1px solid #27272a").style("cursor", "pointer").style("background", (d) => (d === pinned ? "#27272a" : "none"))
    .html((d) => `<span style="color:#a1a1aa" title="${when(d.t)}">${ago(d.t)}</span>` +
      `<span style="color:${color(d.source)};overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(label(d.source))}${d.also.length ? " +" + d.also.length : ""}</span>` +
      `<span>${link(d.url, d.title)} <span style="color:#71717a">${esc(d.author)}</span></span>`)
    .on("pointermove", (event, d) => seebra.tooltip.show(tip(d), event))
    .on("pointerleave", () => seebra.tooltip.hide())
    .on("click", (event, d) => { if (event.target.tagName !== "A") pin(d); });
}
pin(null);

// --- awareness: what this is, and is not ---------------------------------------
wrap.append("div").style("color", "#a1a1aa").style("margin-top", "8px").html(
  `<b>Read with care.</b> These are what each public search API returns for “${esc(q)}”: its newest few dozen matches, by its own matching ` +
  `(GDELT titles, Mastodon one hashtag on one instance, Wikipedia articles by their last edit, NVD by publication date), not everything said. ` +
  `A quiet lane can mean a cap, a refusal or a failed query (✕) as much as silence. ` +
  `Duplicates are merged by URL only: the same story at two URLs counts twice. ` +
  (dropped.length ? `Not queried: ${dropped.map((s) => `${esc(s.label)} (${esc(s.dropped)} ${link(s.search + encodeURIComponent(q), "search it there ↗")})`).join("; ")}. ` : "") +
  `Limits, coverage and terms per source: hover the legend, or the Sources table.`);
return wrap.node();