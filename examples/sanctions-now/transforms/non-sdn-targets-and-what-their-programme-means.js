// OFAC's consolidated non-SDN lists, read live (CONS_PRIM.CSV): one row
// per listed person or company, with its programme and what that programme
// means. These are narrower measures than the SDN list's blocking (no new
// debt or equity, no buying their securities, ...). OFAC's legacy CSV has
// no header and writes "-0-" for empty: both handled here.
(() => {
  const text = String(data ?? "");
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n") { row.push(f.replace(/\r$/, "")); rows.push(row); row = []; f = ""; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  const clean = (v) => { const s = String(v ?? "").trim(); return s === "-0-" ? "" : s; };
  const MEANS = {
    "NS-PLC": "Palestinian Legislative Council members: no blocking, a licence needed for some dealings",
    "CMIC-EO13959": "Chinese military-industrial companies: no buying or selling their publicly traded securities",
    "HKAA": "Hong Kong Autonomy Act: foreign persons found to undermine Hong Kong's autonomy",
    "PAIPA": "Palestinian Anti-Terrorism Act measures",
    "561-Related": "Correspondent and payable-through account restrictions (CAPTA)",
    "UKRAINE-EO13662": "Sectoral sanctions (SSI): no new debt or equity of set maturities",
    "RUSSIA-EO14024": "Russia (EO 14024) non-blocking measures, e.g. directives on debt, equity or sovereign transactions",
  };
  return rows.filter(r => /^\d+$/.test(r[0])).map(r => {
    const programs = clean(r[3]).replace(/^\[|\]$/g, "").split(/\]\s*\[/).map(s => s.trim()).filter(Boolean);
    const remarks = clean(r[11]);
    return {
      name: clean(r[1]), type: clean(r[2]) === "individual" ? "Individual" : "Entity",
      programs: programs.join(", "),
      means: programs.map(p => MEANS[p]).filter(Boolean).join("; "),
      nationality: (remarks.match(/nationality ([A-Z][A-Za-z ,.'-]+?)[;.]/) || [])[1] ?? "",
      remarks: remarks.slice(0, 300),
      ofac_id: Number(r[0]),
      ofac_search: `https://sanctionssearch.ofac.treas.gov/Details.aspx?id=${r[0]}`,
    };
  });
})()