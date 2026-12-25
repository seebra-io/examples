const RIRS = ["arin", "ripencc", "apnic", "lacnic", "afrinic"];
const RIR_NAME = {arin: "ARIN (North America)", ripencc: "RIPE NCC (Europe, Middle East, Central Asia)", apnic: "APNIC (Asia-Pacific)", lacnic: "LACNIC (Latin America, Caribbean)", afrinic: "AFRINIC (Africa)"};
const RIR_COLOR = ["#4c9be8", "#c9a227", "#e45756", "#3fb68b", "#b07cd8"];
// Every country of 100,000 people or more: IPv4 addresses per person (x, log)
// against AS numbers per million people (y, log), sized by population and
// coloured by its registry. The parameter cc is ringed and labelled; so are the
// most and least endowed. Click a dot for the country on RIPEstat.
const cc = String(parameters?.cc ?? "SE");
const rows = (data ?? []).filter(d => d.ipv4_per_person > 0 && d.asns_per_million > 0);
const byV4 = d3.sort(rows, d => -d.ipv4_per_person);
const label = new Set([cc, ...byV4.slice(0, 3).map(d => d.cc), ...byV4.slice(-2).map(d => d.cc), "IN", "CN", "US", "NG", "BR"]);
return plot({
  height: Math.max(380, (fit?.height ?? 480) - 30),
  x: {type: "log", label: "IPv4 addresses per person (log) →", grid: true, tickFormat: "~g"},
  y: {type: "log", label: "↑ AS numbers per million people (log)", grid: true, tickFormat: "~g"},
  r: {range: [2, 22]},
  color: {legend: true, domain: RIRS, range: RIR_COLOR, tickFormat: r => RIR_NAME[r]},
  marks: [
    Plot.dot(rows, {x: "ipv4_per_person", y: "asns_per_million", r: "population", fill: "rir", fillOpacity: 0.55, stroke: "rir",
      href: d => `https://stat.ripe.net/${d.cc}`, target: "_blank", tip: true,
      title: d => `${d.country} (${d.cc}) · ${RIR_NAME[d.rir]}\n${d.ipv4_per_person.toLocaleString("en")} IPv4 addresses per person (${(d.ipv4_addresses / 1e6).toFixed(1)} M)\n${d.asns_per_million} AS numbers per million (${d.asns.toLocaleString("en")})\npopulation ${(d.population / 1e6).toFixed(1)} M (${d.pop_year})\nclick: RIPEstat`}),
    Plot.dot(rows.filter(d => d.cc === cc), {x: "ipv4_per_person", y: "asns_per_million", r: 14, stroke: "currentColor", strokeWidth: 2.5, fill: "none"}),
    Plot.text(rows.filter(d => label.has(d.cc)), {x: "ipv4_per_person", y: "asns_per_million", text: "country", dy: -12, fontSize: 11}),
  ],
});