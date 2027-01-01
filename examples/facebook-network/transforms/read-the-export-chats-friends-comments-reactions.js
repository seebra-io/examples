// Reads a Facebook "Download Your Information" export (JSON format), as the
// data node holds it: the made-up sample, or your own zip(s) or folder read
// in this browser (the node's "Your files…"), {files: {path: json}}; one
// loose .json file works too. Files are recognised by what they hold, not
// by their path, so the older layouts (friends_and_followers/,
// messages/inbox/) and the newer (connections/, your_facebook_activity/)
// read alike, and whatever part wasn't exported is simply missing (the
// coverage step says which).
//
// Facebook writes text as UTF-8 bytes escaped one by one (\u00c3\u00b6 for
// ö, "mojibake"): every string is decoded back here.
//
// Out: counts and dates only. Message and comment text is never copied
// out of this step.
(() => {
  const bundle = data && typeof data === "object" && data.files && typeof data.files === "object"
    ? data : { files: { "(one file)": data }, sources: [] };
  const dec = new TextDecoder("utf-8", { fatal: true });
  const fix = (s) => {
    if (typeof s !== "string" || !/[\u0080-\u00ff]/.test(s) || /[^\u0000-\u00ff]/.test(s)) return s;
    try { return dec.decode(Uint8Array.from(s, (c) => c.charCodeAt(0))); } catch (_) { return s; }
  };
  const iso = (ms) => (ms && isFinite(ms) ? new Date(ms).toISOString().slice(0, 10) : null);
  const fromSec = (s) => (s ? Number(s) * 1000 : null);
  const parts = {};   // part -> files it was read from
  const saw = (part, path) => { (parts[part] = parts[part] || []).push(path); };
  let me = null;
  const relations = [];          // friends, requests, followers: {person, relation, date, file}
  const threads = new Map();     // thread id -> thread
  const interactions = [];       // your comments and reactions on people's posts
  const groups = new Map();      // Facebook groups: name -> {group, joined, comments}
  const authors = {};            // who wrote your comments (to find your own name)

  // "Alex Sample commented on Åsa Bergström's photo." -> "Åsa Bergström"
  const target = (title) => {
    const m = String(title || "").match(/\b(?:on|to|liked|likes|loved|reacted to) (.+?)['’]s? (?:own )?(?:post|photo|comment|video|link|reel|status|album|story|note|event|life event|memory|reply|live video|[a-z]+)\b/);
    if (!m) return null;
    const who = m[1].replace(/^(?:a|an|the) /, "");
    return /^(?:his|her|their|your|my) own$|^(?:his|her|their|your|my)$/.test(who) ? null : who;
  };
  const people = (rows, relation, path, nameKey = "name") => {
    for (const r of rows || []) {
      const n = fix(r && (r[nameKey] || r.title));
      if (n) relations.push({ person: n, relation, date: iso(fromSec(r.timestamp)), file: path });
    }
    saw(relation === "friend" ? "friends" : "requests and followers", path);
  };
  const reactionRows = (rows, path) => {
    for (const r of rows || []) {
      const who = target(fix(r.title));
      const kind = (r.data || []).map((d) => d.reaction && d.reaction.reaction).find(Boolean);
      (r.data || []).forEach((d) => { if (d.reaction && d.reaction.actor) authors[fix(d.reaction.actor)] = (authors[fix(d.reaction.actor)] || 0) + 1; });
      interactions.push({ kind: "reaction", person: who, date: iso(fromSec(r.timestamp)), what: fix(r.title) || "", reaction: fix(kind) || "", group: "", file: path });
    }
    saw("reactions", path);
  };
  const commentRows = (rows, path, inGroups) => {
    for (const r of rows || []) {
      const c = ((r.data || []).find((d) => d.comment) || {}).comment || {};
      if (c.author) authors[fix(c.author)] = (authors[fix(c.author)] || 0) + 1;
      const g = fix(c.group) || "";
      if (g) {
        const e = groups.get(g) || { group: g, joined: null, comments: 0, file: path };
        e.comments++; groups.set(g, e);
      }
      interactions.push({ kind: "comment", person: target(fix(r.title)), date: iso(fromSec(r.timestamp || c.timestamp)), what: fix(r.title) || "", reaction: "", group: g, file: path });
    }
    saw(inGroups ? "comments in groups" : "comments", path);
  };

  for (const [path, j] of Object.entries(bundle.files || {})) {
    if (!j || typeof j !== "object") continue;
    const prof = j.profile_v2 || j.profile;
    if (prof && prof.name) {
      me = fix(typeof prof.name === "string" ? prof.name : prof.name.full_name) || me;
      saw("profile", path);
    }
    if (Array.isArray(j.friends_v2) || Array.isArray(j.friends)) people(j.friends_v2 || j.friends, "friend", path);
    if (Array.isArray(j.received_requests_v2) || Array.isArray(j.received_requests)) people(j.received_requests_v2 || j.received_requests, "request received", path);
    if (Array.isArray(j.sent_requests_v2) || Array.isArray(j.sent_requests)) people(j.sent_requests_v2 || j.sent_requests, "request sent", path);
    if (Array.isArray(j.deleted_friends_v2) || Array.isArray(j.deleted_friends)) people(j.deleted_friends_v2 || j.deleted_friends, "removed friend", path);
    if (Array.isArray(j.followers_v2) || Array.isArray(j.followers)) people(j.followers_v2 || j.followers, "follows you", path);
    if (Array.isArray(j.following_v3) || Array.isArray(j.following_v2)) people(j.following_v3 || j.following_v2, "you follow", path);

    // a message file: participants and messages (one thread may be split
    // over message_1.json, message_2.json, ...)
    if (Array.isArray(j.participants) && Array.isArray(j.messages)) {
      const id = j.thread_path || path.replace(/\/[^/]*$/, "");
      const folder = (String(j.thread_path || path).match(/(inbox|archived_threads|message_requests|filtered_threads|e2ee_cutover)\//) || [])[1] || "inbox";
      const t = threads.get(id) || { id, title: fix(j.title) || "", folder, participants: [], by: {}, reactions: {}, months: {}, first: Infinity, last: -Infinity, files: [] };
      for (const p of j.participants) { const n = fix(p && p.name); if (n && !t.participants.includes(n)) t.participants.push(n); }
      for (const m of j.messages) {
        const who = fix(m.sender_name) || "(unknown)";
        const ms = Number(m.timestamp_ms);
        t.by[who] = (t.by[who] || 0) + 1;
        if (isFinite(ms)) {
          t.first = Math.min(t.first, ms); t.last = Math.max(t.last, ms);
          const mo = iso(ms).slice(0, 7);
          (t.months[who] = t.months[who] || {})[mo] = (t.months[who][mo] || 0) + 1;
        }
        for (const r of m.reactions || []) { const a = fix(r.actor); if (a) t.reactions[a] = (t.reactions[a] || 0) + 1; }
      }
      t.files.push(path);
      threads.set(id, t);
      saw("messages", path);
    }

    if (Array.isArray(j.comments_v2) || Array.isArray(j.comments)) commentRows(j.comments_v2 || j.comments, path, false);
    if (Array.isArray(j.group_comments_v2)) commentRows(j.group_comments_v2, path, true);
    if (Array.isArray(j.reactions_v2)) reactionRows(j.reactions_v2, path);
    // likes_and_reactions_N.json: a bare list
    if (Array.isArray(j) && j.some((r) => r && r.title && (r.data || []).some((d) => d.reaction))) reactionRows(j, path);

    for (const [k, how] of [["groups_joined_v2", "joined"], ["groups_admined_v2", "admin"], ["groups_joined", "joined"]]) {
      if (!Array.isArray(j[k])) continue;
      for (const r of j[k]) {
        const g = fix(r.name || ((r.data || [])[0] || {}).name || (String(r.title || "").match(/member of (.+?)\.?$/) || [])[1]);
        if (!g) continue;
        const e = groups.get(g) || { group: g, joined: null, comments: 0, file: path };
        e.joined = e.joined || iso(fromSec(r.timestamp));
        e.how = how;
        groups.set(g, e);
      }
      saw("groups", path);
    }
  }

  // your own name: the profile's, else whoever wrote your comments, else the
  // one person in every thread
  if (!me) me = Object.entries(authors).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  if (!me && threads.size > 1) {
    const inAll = {};
    // a 1:1 chat is titled with the other person's name, and you aren't
    // your own friend: either says it isn't you
    const friend = new Set(relations.map((r) => r.person));
    for (const t of threads.values()) for (const p of t.participants)
      inAll[p] = (inAll[p] || 0) + 1 - (t.title === p ? 0.5 : 0) - (friend.has(p) ? 0.5 : 0);
    me = Object.entries(inAll).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  }

  const threadRows = [...threads.values()].map((t) => ({
    thread: t.id,
    title: t.title || t.participants.filter((p) => p !== me).join(", "),
    folder: t.folder,
    group_chat: t.participants.length > 2,
    participants: t.participants,
    messages: Object.values(t.by).reduce((a, b) => a + b, 0),
    by: t.by,
    reactions: t.reactions,
    months: t.months,
    first: isFinite(t.first) ? iso(t.first) : null,
    last: isFinite(t.last) ? iso(t.last) : null,
    file: t.files.sort()[0],
    files: t.files.length,
  })).sort((a, b) => b.messages - a.messages);

  return {
    me,
    sources: bundle.sources || [],
    read: bundle.read || "",
    skipped: bundle.skipped || null,
    files: Object.keys(bundle.files || {}).length,
    parts,
    relations,
    threads: threadRows,
    interactions: interactions.filter((i) => i.person !== me),
    groups: [...groups.values()],
  };
})()