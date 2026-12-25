const RIRS = ["arin", "ripencc", "apnic", "lacnic", "afrinic"];
const RIR_NAME = {arin: "ARIN (North America)", ripencc: "RIPE NCC (Europe, Middle East, Central Asia)", apnic: "APNIC (Asia-Pacific)", lacnic: "LACNIC (Latin America, Caribbean)", afrinic: "AFRINIC (Africa)"};
const RIR_COLOR = ["#4c9be8", "#c9a227", "#e45756", "#3fb68b", "#b07cd8"];
// New IPv4 and IPv6 delegations (records, not addresses) per year, one panel per
// RIR. A record is one block handed to one holder, so this counts decisions,
// not address space: where the IPv6 line crosses above IPv4, a registry now
// hands out more IPv6 blocks than IPv4 ones. Hover for the year's counts.
const rows = data ?? [];
return plot({
  height: Math.max(300, (fit?.height ?? 420) - 30),
  marginBottom: 40,
  fx: {label: null, domain: RIRS, tickFormat: r => RIR_NAME[r].split(" (")[0]},
  x: {label: null, tickFormat: "d", ticks: 4},
  y: {label: "↑ blocks delegated that year", grid: true},
  color: {legend: true, domain: ["IPv4", "IPv6"], range: ["#8a8f98", "#38bdf8"]},
  marks: [
    Plot.lineY(rows, {fx: "rir", x: "year", y: "delegations", stroke: "family", strokeWidth: 2}),
    Plot.dot(rows, Plot.pointerX({fx: "rir", x: "year", y: "delegations", fill: "family", r: 4, tip: true,
      title: d => `${RIR_NAME[d.rir]}, ${d.year}\n${d.family}: ${d.delegations.toLocaleString("en")} blocks delegated`})),
    Plot.ruleY([0]),
  ],
});