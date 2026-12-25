# IPv4 runs out, IPv6 moves in: addresses, networks and users by country

The five internet registries' delegation file (NRO, 12 Dec 2026): IPv4 addresses handed out per year and registry, peaking at 229 M in 2010 and down to 23 M in 2026 after each registry reached its last block; IPv4 and IPv6 blocks per year (LACNIC and the RIPE NCC now hand out more IPv6); addresses and AS numbers per person in every country (US 4.7 addresses per person, India 0.03). APNIC Labs' share of users reaching IPv6 against the share of holders with IPv6: they hardly agree. For the country in the dropdown, read live: RIPEstat's routed prefixes and ASNs since 2005 and APNIC's IPv6 users since 2013. Caveats: a registry's country is where the holder is registered; APNIC samples ad-viewing browsers.

**Open it in Seebra:** [its page in Explore](https://www.seebra.io/explore/example-internet-addresses-ipv6) · [open the example](https://www.seebra.io/?example=internet-addresses-ipv6) · [edit with history](https://www.seebra.io/?board=git%3Ahttps%3A%2F%2Fgithub.com%2Fseebra-io%2Fexamples%23examples%2Finternet-addresses-ipv6) (clones this repository into your browser: the board with this folder's commits, which you can change, commit and push)

Category: Tech

## Sources

- RIPEstat Data API (RIPE NCC): <https://stat.ripe.net/data>
- APNIC Labs IPv6 measurement: <https://data1.labs.apnic.net/v6stats>
- World Bank: <https://api.worldbank.org/v2>

## Steps

Queries:

- [Routed prefixes and ASNs in {{cc}}, weekly since 2004](.seebra/query/23400ed7-33fa-5ce4-b4d0-93173f1e1c28.json)
- [IPv6-capable users in {{cc}}, daily (APNIC Labs)](.seebra/query/3774d8c7-ad77-55fc-b4e4-e0deb9439d21.json)
- [Population, every country, latest year](.seebra/query/e8b1e2fc-2113-5bdb-bbe8-2772aaff6635.json)

Transformations:

- [IPv4 delegated per year and RIR](transforms/ipv4-delegated-per-year-and-rir.sql) (sql)
- [IPv4 still free per RIR](transforms/ipv4-still-free-per-rir.sql) (sql)
- [IPv4 and IPv6 delegations per year, long](transforms/ipv4-and-ipv6-delegations-per-year-long.sql) (sql)
- [Population per country (ISO2)](transforms/population-per-country-iso2.polars.py) (polars)
- [Countries: addresses, ASNs and IPv6 per person](transforms/countries-addresses-asns-and-ipv6-per-person.sql) (sql)
- [Routed prefixes and ASNs in {{cc}}, weekly](transforms/routed-prefixes-and-asns-in-cc-weekly.polars.py) (polars)
- [IPv6-capable users in {{cc}}, weekly (30-day smoothing)](transforms/ipv6-capable-users-in-cc-weekly-30-day-smoothing.polars.py) (polars)

Graphs:

- [IPv4 runs out: addresses delegated per year, by registry](graphs/ipv4-runs-out-addresses-delegated-per-year-by.js)
- [The switch: IPv4 and IPv6 blocks handed out per year](graphs/the-switch-ipv4-and-ipv6-blocks-handed-out-per.js)
- [Addresses and networks per person, country by country](graphs/addresses-and-networks-per-person-country-by.js)
- [Holding IPv6 is not using it](graphs/holding-ipv6-is-not-using-it.js)
- [What the routers see from {{cc}}, week by week](graphs/what-the-routers-see-from-cc-week-by-week.js)
- [IPv6 users in {{cc}} against the world](graphs/ipv6-users-in-cc-against-the-world.js)

Tables:

- Every country: addresses, ASNs, IPv6 holders and users

## Data

Board files: curated data kept with the board, not live. The rows load from these files (in the app from `https://cdn.seebra.io/explore/examples/internet-addresses-ipv6/data/…`); no API is called and nothing is refetched. Each row's `source` field, where it has one, cites where that row came from.

- [data/apnic_countries.json](data/apnic_countries.json) (34 KB), the data node *IPv6-capable users per country (APNIC Labs, 30 days to 11 Dec 2026)*: APNIC Labs' IPv6 measurement (https://stats.labs.apnic.net/ipv6), the country table for the 30 days 12 Nov to 11 Dec 2026: the share of users whose browser fetched a test object over IPv6 when it could (ipv6_capable_pc) and when it preferred IPv6 (ipv6_preferred_pc), from online ads, with the number of samples. (C) APNIC Pty Ltd, re-use with attribution permitted.
- [data/apnic_world_monthly.json](data/apnic_world_monthly.json) (11 KB), the data node *IPv6-capable users worldwide, monthly (APNIC Labs, 2013 to Dec 2026)*: APNIC Labs' world series (https://data1.labs.apnic.net/v6stats/v6region/XA.json), 30-day smoothed, the first day of each month from November 2013 plus the latest day (9 Dec 2026). (C) APNIC Pty Ltd, re-use with attribution permitted.
- [data/registry_countries.json](data/registry_countries.json) (47 KB), the data node *Registry holdings per country (NRO, 12 Dec 2026)*: Counted from the NRO's combined extended delegation file of the five regional internet registries (AFRINIC, APNIC, ARIN, LACNIC, RIPE NCC), https://ftp.ripe.net/pub/stats/ripencc/nro-stats/latest/nro-delegated-stats, generated 12 December 2026 (777,815 records). Per country code (the holder's country as the RIR records it): delegated IPv4 addresses and blocks, IPv6 in /48 units and blocks, AS numbers, and holders: distinct opaque holder ids per RIR that hold IPv4 (holders_v4), IPv6 (holders_v6), both (holders_both), an AS number (holders_asn) or any (holders_any). `rir` is the registry with most of the country's records. Statuses allocated and assigned count; available and reserved don't. The RIRs publish these files openly for statistics; holder ids are opaque hashes and none are kept here. Credit: NRO and the five RIRs.
- [data/registry_pools.json](data/registry_pools.json) (1.1 KB), the data node *What is left: available and reserved per RIR (NRO, 12 Dec 2026)*: From the same NRO file: per RIR (and IANA), the IPv4 addresses, IPv6 /48s and AS numbers with status available (free to hand out) or reserved (held back: returned space in quarantine, a last-/8 reserve, ...).
- [data/registry_years.json](data/registry_years.json) (24 KB), the data node *Delegations per year and RIR (NRO, 12 Dec 2026)*: From the same NRO file: per year of the record's date and per RIR, the IPv4 addresses and blocks, IPv6 /48s and blocks and AS numbers delegated. The date is the one in today's file: a block returned and handed out again, or transferred (ARIN dates transfers), carries its new date, so early years show what is still held from them, not all that was ever delegated. 136 legacy AS numbers with no date are left out.

## This folder

- The board's folder is a git working tree (.seebra format 2): code in `queries/`, `transforms/` and `graphs/`, named after the steps; data kept with the board in `data/`; the board's state in `.seebra/` (one JSON per step, `seebra.json` naming the board).
- Data results aren't kept, except what `data/` holds: the rest comes back when the board runs.
- This folder is the example's source. A merge to `main` builds it into what Seebra opens and publishes it (Seebra's `ops/examples-build`). Change it here, or in Seebra: **edit with history**, Edit in this clone, Commit…, Push.

## Next

- What changed in this example: `git log -- examples/internet-addresses-ipv6`, or the git panel in Seebra (the Explorer's git chip, or File › History and commit…).
- Make your own copy in Seebra, then change a query or a graph and compare.
