// Expand: people linked to each other through the group chats you share
// with both (the only person-to-person links the export holds; Facebook
// doesn't export your friends' friends). One row per pair: the chats they
// share and how many messages both of them wrote there.
(() => {
  const x = data || {};
  const me = x.me;
  const L = new Map();
  for (const t of x.threads || []) {
    if (!t.group_chat) continue;
    const ps = t.participants.filter((p) => p !== me).sort();
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      const k = ps[i] + "\u0000" + ps[j];
      const l = L.get(k) || { a: ps[i], b: ps[j], shared_chats: 0, chats: [], messages: 0, first: null, last: null };
      l.shared_chats++;
      l.chats.push(t.title);
      l.messages += (t.by[ps[i]] || 0) + (t.by[ps[j]] || 0);
      if (t.first && (!l.first || t.first < l.first)) l.first = t.first;
      if (t.last && (!l.last || t.last > l.last)) l.last = t.last;
      L.set(k, l);
    }
  }
  return [...L.values()].map((l) => ({ ...l, chats: l.chats.join("; ") }))
    .sort((p, q) => q.shared_chats - p.shared_chats || q.messages - p.messages);
})()