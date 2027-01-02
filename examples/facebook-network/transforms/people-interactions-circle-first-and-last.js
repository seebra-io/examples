// One row per person in the export: how much you interact, how, and when.
// interactions = messages in your 1:1 chat (both ways) + their messages in
// group chats you share + their reactions to messages there + your
// comments and reactions on their posts. circle: the group chat they write
// most in with you, else the Facebook group you met them in, else "1:1
// only" or "friend, no interactions". Facebook doesn't export who is in a
// group, only where you interacted.
(() => {
  const x = data || {};
  const me = x.me;
  const P = new Map();
  const row = (n) => {
    if (!P.has(n)) P.set(n, { person: n, circle: "", friend: false, friend_since: null, relation: "",
      interactions: 0, messages_1to1: 0, from_you_1to1: 0, from_them_1to1: 0, group_chats: 0, group_messages: 0,
      reactions_in_chats: 0, comments: 0, reactions: 0, first: null, last: null, _circles: {} });
    return P.get(n);
  };
  const seen = (r, d) => {
    if (!d) return;
    if (!r.first || d < r.first) r.first = d;
    if (!r.last || d > r.last) r.last = d;
  };
  for (const f of x.relations || []) {
    const r = row(f.person);
    if (f.relation === "friend") { r.friend = true; r.friend_since = f.date; }
    else r.relation = r.relation ? r.relation + ", " + f.relation : f.relation;
  }
  for (const t of x.threads || []) {
    const others = t.participants.filter((p) => p !== me);
    for (const p of others) {
      const r = row(p);
      if (!t.group_chat) {
        r.messages_1to1 += t.messages;
        r.from_them_1to1 += t.by[p] || 0;
        r.from_you_1to1 += t.by[me] || 0;
      } else {
        r.group_chats++;
        r.group_messages += t.by[p] || 0;
        r._circles[t.title] = (r._circles[t.title] || 0) + (t.by[p] || 0) + 1;
      }
      r.reactions_in_chats += t.reactions[p] || 0;
      // first and last in this chat that involve them (their own messages in a group)
      const mine = t.group_chat ? Object.keys(t.months[p] || {}).sort() : null;
      if (mine) { if (mine.length) { seen(r, mine[0] + "-01"); seen(r, mine[mine.length - 1] + "-01"); } }
      else { seen(r, t.first); seen(r, t.last); }
    }
  }
  for (const i of x.interactions || []) {
    if (!i.person) continue;
    const r = row(i.person);
    if (i.kind === "comment") r.comments++; else r.reactions++;
    if (i.group) r._circles["group: " + i.group] = (r._circles["group: " + i.group] || 0) + 0.5;
    seen(r, i.date);
  }
  const rows = [...P.values()].filter((r) => r.person && r.person !== me).map((r) => {
    r.interactions = r.messages_1to1 + r.group_messages + r.reactions_in_chats + r.comments + r.reactions;
    const top = Object.entries(r._circles).sort((a, b) => b[1] - a[1])[0];
    r.circle = top ? top[0] : r.messages_1to1 ? "1:1 only" : r.interactions ? "posts only" : r.friend ? "friend, no interactions" : "no interactions";
    delete r._circles;
    return r;
  }).sort((a, b) => b.interactions - a.interactions || a.person.localeCompare(b.person));
  rows.forEach((r, i) => (r.rank = i + 1));
  return rows;
})()