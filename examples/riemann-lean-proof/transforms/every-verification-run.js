// Every check on the verification pages, one row each. start = finished −
// wall time where both are known (the rest are drawn as a tick at their
// finish, or listed only in the table).
data.checks.map((c, i) => {
  const end = c.finished ? new Date(c.finished) : null;
  const start = end && c.wall_s != null ? new Date(end.getTime() - c.wall_s * 1000) : null;
  return {i, edition: c.edition, check: c.check, tool: c.tool, verdict: c.verdict,
    hours: c.wall_s == null ? null : +(c.wall_s / 3600).toFixed(2), start: start?.toISOString() ?? null, finished: c.finished,
    where: c.where, peak_gb: c.peak_gb, note: c.note, log: c.log};
})