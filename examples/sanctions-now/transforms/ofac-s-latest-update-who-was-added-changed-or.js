// OFAC's latest list update, read live (sanctionslistservice.ofac.treas.gov
// /changes/latest): one row per entry it added, updated or removed, with
// the list, programme, legal authority and the countries OFAC gives. The
// XML is read with patterns (the runtime has no XML parser). An update
// carries only what changed: `changes` says what, old → new, and the rest
// stays empty (open the entry at OFAC for all of it).
// ofac_id is OFAC's own: the search link opens the entry there.
(() => {
  const x = String(data ?? "");
  const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const one = (b, t) => ((b.match(new RegExp(`<${esc(t)}(?:\\s[^>]*)?>([^<]*)</${esc(t)}>`)) || [])[1] ?? "").trim();
  const all = (b, t) => [...b.matchAll(new RegExp(`<${esc(t)}(?:\\s[^>]*)?>([^<]*)</${esc(t)}>`, "g"))].map(m => m[1].trim()).filter(Boolean);
  const unxml = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
  const published = one(x, "datePublished").slice(0, 10);
  const kind = one(x, "publicationType");
  const rows = [];
  for (const [, id, action = "update", b] of x.matchAll(/<entity id="(\d+)"(?: action="([a-z]+)")?>([\s\S]*?)<\/entity>/g)) {
    // fields marked changed: <tag action="update" oldValue="old">new</tag>
    const changes = [...b.matchAll(/<(\w+)[^>]*\baction="([a-z]+)"(?:[^>]*\boldValue="([^"]*)")?[^>]*>([^<]*)<\/\1>/g)]
      .map(([, tag, a, old, now]) => a === "update" ? `${tag}: ${unxml(old ?? "")} → ${unxml(now)}` : `${tag} ${a === "add" ? "added" : "removed"}: ${unxml(now)}`);
    const names = b.match(/<name id="\d+">[\s\S]*?<\/name>/g) || [];
    const primary = names.find(n => /<isPrimary>true<\/isPrimary>/.test(n)) || names[0] || b;
    const aliases = names.filter(n => n !== primary).map(n => one(n, "formattedFullName")).filter(Boolean);
    rows.push({
      action: {add: "added", delete: "removed", update: "updated"}[action] ?? action,
      name: unxml(one(primary, "formattedFullName")),
      type: one(b, "entityType"),
      list: all(b, "sanctionsList").join(", "),
      programs: all(b, "sanctionsProgram").join(", "),
      authority: unxml(all(b, "legalAuthority").join("; ")),
      countries: [...new Set(all(b, "country"))].join(", "),
      aliases: unxml(aliases.slice(0, 6).join("; ")) + (aliases.length > 6 ? ` (+${aliases.length - 6} more)` : ""),
      changes: action === "update" ? [...new Set(changes)].slice(0, 8).join("; ") : "",
      published, publication: kind,
      ofac_id: Number(id),
      ofac_search: `https://sanctionssearch.ofac.treas.gov/Details.aspx?id=${id}`,
    });
  }
  return rows.length ? rows : [{action: "none", name: "OFAC's latest update lists no entries", published, publication: kind}];
})()