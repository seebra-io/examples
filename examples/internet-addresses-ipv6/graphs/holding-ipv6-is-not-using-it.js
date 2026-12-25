const RIRS = ["arin", "ripencc", "apnic", "lacnic", "afrinic"];
const RIR_NAME = {arin: "ARIN (North America)", ripencc: "RIPE NCC (Europe, Middle East, Central Asia)", apnic: "APNIC (Asia-Pacific)", lacnic: "LACNIC (Latin America, Caribbean)", afrinic: "AFRINIC (Africa)"};
const RIR_COLOR = ["#4c9be8", "#c9a227", "#e45756", "#3fb68b", "#b07cd8"];
// Holding IPv6 against using it, per country (1 million people or more):
// x is the share of the country's IPv4 holders that also hold IPv6 (registry),
// y the share of users who reach a test site over IPv6 (APNIC Labs, last 30 days).
// Dots sized by population; the parameter cc is ringed. Click for APNIC's page.
const cc = String(parameters?.cc ?? "SE");
const rows = (data ?? []).filter(d => d.v4_holders_with_v6_pc != null && d.ipv6_capable_pc != null && d.population >= 1e6);
const label = new Set([cc, "IN", "CN", "US", "FR", "DE", "NG", "BR", "RU", "JP", "ID", "EG", "CA"]);
return plot({
  height: Math.max(380, (fit?.height ?? 480) - 30),
  x: {label: "IPv4 holders that also hold IPv6 (%) →", domain: [0, 100], grid: true},
  y: {label: "↑ users reaching IPv6 (%, APNIC Labs)", domain: [0, 100], grid: true},
  r: {range: [2, 24]},
  color: {legend: true, domain: RIRS, range: RIR_COLOR, tickFormat: r => RIR_NAME[r]},
  marks: [
    Plot.dot(rows, {x: "v4_holders_with_v6_pc", y: "ipv6_capable_pc", r: "population", fill: "rir", fillOpacity: 0.55, stroke: "rir",
      href: d => `https://stats.labs.apnic.net/ipv6/${d.cc}`, target: "_blank", tip: true,
      title: d => `${d.country} (${d.cc})\n${d.v4_holders_with_v6_pc}% of ${d.holders_v4.toLocaleString("en")} IPv4 holders also hold IPv6\n${d.ipv6_capable_pc}% of users IPv6-capable, ${d.ipv6_preferred_pc}% prefer it (${d.apnic_samples.toLocaleString("en")} samples)\nclick: APNIC Labs`}),
    Plot.dot(rows.filter(d => d.cc === cc), {x: "v4_holders_with_v6_pc", y: "ipv6_capable_pc", r: 14, stroke: "currentColor", strokeWidth: 2.5, fill: "none"}),
    Plot.text(rows.filter(d => label.has(d.cc)), {x: "v4_holders_with_v6_pc", y: "ipv6_capable_pc", text: "country", dy: -12, fontSize: 11}),
  ],
});