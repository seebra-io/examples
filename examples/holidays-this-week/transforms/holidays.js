// One row per holiday. In JavaScript, not Polars: in a week where no holiday
// is regional, every "counties" is null, and Polars can't count the items of
// a column with no list in it.
data.map(d => ({
  date: d.date, code: d.countryCode, holiday: d.name, local_name: d.localName,
  nationwide: d.global ? 1 : 0,
  regions: Array.isArray(d.counties) ? d.counties.length : 0,
  types: Array.isArray(d.types) ? d.types.join(", ") : ""
}))