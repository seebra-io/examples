// Expand from one person ({{expand}}: click a person in the 3D view and pick
// Expand): the people they share group chats with, beyond you, with their
// own place in your network (circle, interactions with you).
// Inputs: 0 people-to-people links, 1 people.
(() => {
  const who = "{{expand}}";
  const [links = [], people = []] = Array.isArray(data) && Array.isArray(data[0]) ? data : [[], []];
  const info = new Map(people.map((p) => [p.person, p]));
  const out = links.filter((l) => l.a === who || l.b === who).map((l) => {
    const other = l.a === who ? l.b : l.a;
    const p = info.get(other) || {};
    return { from: who, person: other, shared_chats: l.shared_chats, chats: l.chats, messages_in_shared: l.messages,
      their_circle: p.circle || "", their_interactions_with_you: p.interactions || 0, friend: !!p.friend, first: l.first, last: l.last };
  });
  if (!out.length) return [{ from: who, person: who ? "(nobody: no group chat with them in this export)" : "(pick a person: click one in the 3D view, then Expand)",
    shared_chats: 0, chats: "", messages_in_shared: 0, their_circle: "", their_interactions_with_you: 0, friend: false, first: null, last: null }];
  return out.sort((a, b) => b.shared_chats - a.shared_chats || b.messages_in_shared - a.messages_in_shared);
})()