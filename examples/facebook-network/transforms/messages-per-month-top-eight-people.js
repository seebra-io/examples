// Messages per month with each of the eight people you message most (both
// ways in your 1:1 chat, and their own messages in group chats), the rest
// as "others": when each relationship was active.
(() => {
  const x = data || {};
  const me = x.me;
  const per = {}, total = {};
  for (const t of x.threads || []) {
    for (const [who, months] of Object.entries(t.months || {})) {
      const people = who === me ? (t.group_chat ? [] : t.participants.filter((p) => p !== me)) : [who];
      for (const p of people) for (const [mo, n] of Object.entries(months)) {
        const k = p + "\u0000" + mo;
        per[k] = (per[k] || 0) + n;
        total[p] = (total[p] || 0) + n;
      }
    }
  }
  const top = new Set(Object.entries(total).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([p]) => p));
  const out = {};
  for (const [k, n] of Object.entries(per)) {
    const [p, mo] = k.split("\u0000");
    const who = top.has(p) ? p : "others";
    const kk = who + "\u0000" + mo;
    out[kk] = (out[kk] || 0) + n;
  }
  // every month from the first to the last, 0 where nobody wrote, so the
  // bands don't bridge quiet months
  const keys = Object.keys(out).map((k) => k.split("\u0000"));
  const months = keys.map(([, m]) => m).sort();
  const series = [...new Set(keys.map(([p]) => p))];
  const rows = [];
  if (!months.length) return rows;
  let [y, m] = months[0].split("-").map(Number);
  const end = months[months.length - 1];
  for (;;) {
    const mo = `${y}-${String(m).padStart(2, "0")}`;
    for (const p of series) rows.push({ month: mo, person: p, messages: out[p + "\u0000" + mo] || 0, top: p !== "others" });
    if (mo >= end) break;
    m++; if (m > 12) { m = 1; y++; }
  }
  return rows;
})()