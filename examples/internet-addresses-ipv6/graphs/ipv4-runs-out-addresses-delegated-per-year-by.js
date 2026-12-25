const RIRS = ["arin", "ripencc", "apnic", "lacnic", "afrinic"];
const RIR_NAME = {arin: "ARIN (North America)", ripencc: "RIPE NCC (Europe, Middle East, Central Asia)", apnic: "APNIC (Asia-Pacific)", lacnic: "LACNIC (Latin America, Caribbean)", afrinic: "AFRINIC (Africa)"};
const RIR_COLOR = ["#4c9be8", "#c9a227", "#e45756", "#3fb68b", "#b07cd8"];
// IPv4 addresses delegated per year by each RIR (millions), stacked, from today's
// delegation files; dashed lines mark when each registry reached its last block.
// Hover a bar for the year's addresses, blocks, IPv6 blocks and AS numbers; the
// legend's colours are the five RIRs. What is still free is in the caption.
const [rows, pools] = data;
const left = Object.fromEntries((pools ?? []).map(p => [p.rir, p.ipv4_available]));
const ymax = d3.max(d3.rollup(rows ?? [], v => d3.sum(v, d => d.ipv4_millions), d => d.year).values()) ?? 1;
const EVENTS = [
  {year: 2011, label: "IANA empty, APNIC's last /8 (Apr 2011)"},
  {year: 2012, label: "RIPE NCC's last /8 (Sep 2012)"},
  {year: 2014, label: "LACNIC (Jun 2014)"},
  {year: 2015, label: "ARIN runs out (Sep 2015)"},
  {year: 2017, label: "AFRINIC phase 1 (Apr 2017)"},
];
return plot({
  height: Math.max(360, (fit?.height ?? 460) - 30),
  x: {label: "year of the record →", tickFormat: "d"},
  y: {label: "↑ IPv4 addresses delegated (millions)", grid: true},
  color: {legend: true, domain: RIRS, range: RIR_COLOR, tickFormat: r => RIR_NAME[r]},
  marks: [
    Plot.rectY(rows, {x: "year", interval: 1, y: "ipv4_millions", fill: "rir", order: RIRS, insetLeft: 0.5, insetRight: 0.5, tip: true,
      title: d => `${RIR_NAME[d.rir]}, ${d.year}\n${d.ipv4_millions.toFixed(2)} M IPv4 addresses in ${d.ipv4_blocks.toLocaleString("en")} blocks\n${d.ipv6_blocks.toLocaleString("en")} IPv6 blocks · ${d.asns.toLocaleString("en")} AS numbers` +
        (left[d.rir] != null ? `\nstill free at ${RIR_NAME[d.rir].split(" (")[0]} today: ${left[d.rir].toLocaleString("en")} IPv4 addresses` : "")}),
    Plot.ruleX(EVENTS, {x: d => d.year + 0.5, stroke: "#e45756", strokeDasharray: "4,3"}),
    Plot.text(EVENTS, {x: d => d.year + 0.5, y: (d, i) => ymax * (0.98 - 0.08 * i), text: "label", textAnchor: "start", dx: 3, fill: "#e45756", fontSize: 11}),
    Plot.ruleY([0]),
  ],
});