// Your Facebook network in 3D, from your own export. You are the white
// sphere in the middle. Each person is a sphere: the more you interact
// (messages both ways, their group-chat messages and reactions, your
// comments and reactions on their posts), the closer to you and the bigger
// (distance on a log scale). Direction and colour: their circle, the group
// chat they write most in with you (else the Facebook group you met them in,
// else 1:1 only). Thin lines between people: they share a group chat.
// Hover a person for their counts and dates; click to pick them, then
// Drill down (their chats and interactions, the table below) or Expand
// (who they share group chats with). Click a circle in the legend to pick
// it out. Drag to orbit, wheel to zoom.
// Inputs: 0 people, 1 links, 2 coverage, 3 expand, 4 drill.
const [people = [], links = [], coverage = [], expanded = [], drill = []] = Array.isArray(data) && Array.isArray(data[0]) ? data : [data || []];
const v = scene3d(fit);
const S = seebra.state;
const P = typeof parameters === "object" ? parameters : {};
const expandWho = P.expand || "";
const drillWho = P.person || "";
const byName = new Map(people.map((p) => [p.person, p]));
const maxI = d3.max(people, (p) => p.interactions) || 1;
const src = coverage.find((c) => c.part === "source") || {};

// circles: named ones by how much happens in them; colours in fixed order
const SPECIAL = ["1:1 only", "posts only", "friend, no interactions", "no interactions"];
const circles = d3.rollups(people, (ps) => ({ n: ps.length, i: d3.sum(ps, (p) => p.interactions) }), (p) => p.circle)
  .map(([c, s]) => ({ circle: c, ...s })).sort((a, b) => SPECIAL.includes(a.circle) - SPECIAL.includes(b.circle) || b.i - a.i);
const SLOTS = [0x338ced, 0xe76624, 0x00a888, 0xd28e05, 0xe24d8b, 0x0aac23, 0x9887ef];
let slot = 0;
const colorOf = new Map(circles.map((c) => [c.circle,
  c.circle === "1:1 only" ? 0xeb6263 : c.circle === "posts only" ? 0xa1a1aa : SPECIAL.includes(c.circle) ? 0x52525b
    : slot < SLOTS.length ? SLOTS[slot++] : 0x71717a]));
// a direction per circle: around you, at three heights in turn, so
// neighbouring circles stay apart
const dirOf = new Map(circles.map((c, i) => {
  const a = (i / circles.length) * 2 * Math.PI, y = ((i % 3) - 1) * 0.5;
  return [c.circle, new THREE.Vector3(Math.cos(a), y, Math.sin(a)).normalize()];
}));
const hash = (s) => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.codePointAt(0), 16777619); return (h >>> 0) / 4294967296; };
const R0 = 4.5, R1 = 14;
const radius = (i) => R0 + (R1 - R0) * (1 - Math.log1p(i) / Math.log1p(maxI));
const posOf = new Map();
for (const p of people) {
  const d = dirOf.get(p.circle).clone();
  // spread around the circle's direction, deterministic per name
  const u = new THREE.Vector3(0, 1, 0).cross(d).normalize(), w = d.clone().cross(u).normalize();
  const a = hash(p.person) * 2 * Math.PI, s = 0.22 + 0.42 * hash(p.person + "·");
  d.addScaledVector(u, Math.cos(a) * s).addScaledVector(w, Math.sin(a) * s).normalize();
  posOf.set(p.person, d.multiplyScalar(radius(p.interactions)));
}

const root = new THREE.Group();
v.scene.add(root);
const you = new THREE.Mesh(new THREE.SphereGeometry(0.6, 32, 32), new THREE.MeshStandardMaterial({ color: 0xf4f4f5, roughness: 0.5 }));
root.add(you);
const meName = (coverage.find((c) => c.part === "profile") || {}).note || "";
v.hover(you, `<b>You</b>${meName ? " · " + meName.replace(/^you: /, "") : ""}<br>${people.length} people in the export, ${people.filter((p) => p.interactions).length} you interacted with`);

const dimmed = (p) => S.circle && S.circle !== p.circle;
const fmt = (n) => Number(n || 0).toLocaleString("en");
const tip = (p) => {
  const parts = [
    p.messages_1to1 ? `${fmt(p.messages_1to1)} messages 1:1 (${fmt(p.from_them_1to1)} from them, ${fmt(p.from_you_1to1)} from you)` : "",
    p.group_messages || p.group_chats ? `${fmt(p.group_messages)} of their messages in ${p.group_chats} group chat${p.group_chats === 1 ? "" : "s"} with you` : "",
    p.reactions_in_chats ? `${fmt(p.reactions_in_chats)} reactions in chats` : "",
    p.comments ? `${fmt(p.comments)} comments of yours on their posts` : "",
    p.reactions ? `${fmt(p.reactions)} likes/reactions of yours on their posts` : "",
  ].filter(Boolean);
  return `<b>${p.person}</b> · #${p.rank} of ${people.length} by interactions (${fmt(p.interactions)})<br>` +
    `circle: ${p.circle}${p.friend ? ` · friends since ${p.friend_since || "?"}` : " · not in your friends list"}${p.relation ? " · " + p.relation : ""}<br>` +
    (parts.length ? parts.join("<br>") + "<br>" : "no chats or interactions in the export<br>") +
    (p.first ? `first ${p.first} · last ${p.last}` : "") +
    ((e) => e ? `<br><span style="color:#fde047">shares ${e.shared_chats} group chat${e.shared_chats === 1 ? "" : "s"} with ${expandWho}: ${e.chats}</span>` : "")(expanded.find((e) => e.person === p.person && e.shared_chats > 0)) +
    `<br><span style="color:#a1a1aa">click: pick, then Drill down or Expand</span>`;
};

// you → each person, brighter for more interactions
const spokes = [];
for (const p of people) {
  const pos = posOf.get(p.person);
  const k = Math.log1p(p.interactions) / Math.log1p(maxI);
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), pos]),
    new THREE.LineBasicMaterial({ color: colorOf.get(p.circle), transparent: true, opacity: dimmed(p) ? 0.03 : 0.08 + 0.5 * k }));
  root.add(line);
  spokes.push({ p, line, k });
}
// people ↔ people through shared group chats: faint; the expanded person's bright
const exp = new Set(expanded.filter((e) => e.shared_chats > 0).map((e) => e.person));
const faint = [];
for (const l of links) {
  const a = posOf.get(l.a), b = posOf.get(l.b);
  if (!a || !b) continue;
  const hot = expandWho && (l.a === expandWho || l.b === expandWho);
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]),
    new THREE.LineBasicMaterial({ color: hot ? 0xfde047 : 0x71717a, transparent: true, opacity: hot ? 0.85 : 0.12 }));
  line.visible = hot || !!S.allLinks;
  if (!hot) faint.push(line);
  root.add(line);
  // not hoverable: a line's hit zone (a world unit wide) would take the hover
  // from the people beside it; the Expand table lists these links
}

const labels = new Set(people.slice(0, 10).map((p) => p.person));
[S.selected, expandWho, drillWho, ...exp].forEach((n) => n && labels.add(n));
const label = (text, pos, color) => {
  const c = document.createElement("canvas"), g = c.getContext("2d");
  g.font = "28px system-ui, sans-serif";
  c.width = Math.ceil(g.measureText(text).width) + 8; c.height = 36;
  g.font = "28px system-ui, sans-serif"; g.fillStyle = color; g.fillText(text, 4, 28);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  sp.scale.set(c.width / 100, c.height / 100, 1);
  sp.position.copy(pos).add(new THREE.Vector3(0, 0.55, 0));
  root.add(sp);
  return sp;
};
const marks = [];
for (const p of people) {
  const pos = posOf.get(p.person);
  const picked = p.person === S.selected || p.person === expandWho || p.person === drillWho;
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.12 + 0.38 * Math.sqrt(p.interactions / maxI), 20, 20),
    new THREE.MeshStandardMaterial({ color: colorOf.get(p.circle), roughness: 0.6, transparent: true,
      opacity: dimmed(p) ? 0.15 : 1, emissive: picked || exp.has(p.person) ? 0x444444 : 0x000000 }));
  m.position.copy(pos);
  root.add(m);
  if (picked) {
    const ring = new THREE.Mesh(new THREE.SphereGeometry(0.2 + 0.38 * Math.sqrt(p.interactions / maxI), 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xfde047, wireframe: true, transparent: true, opacity: 0.3 }));
    ring.position.copy(pos); root.add(ring);
  }
  const sp = labels.has(p.person) ? label(p.person, pos, exp.has(p.person) ? "#fde047" : "#e4e4e7") : null;
  marks.push({ p, m, sp });
  v.hover(m, () => tip(p), { click: () => { S.selected = p.person; panel(); },
    enter: () => m.scale.setScalar(1.5), leave: () => m.scale.setScalar(1) });
}

// --- the legend (click a circle to pick it out), the panel, the caveats
const css = "position:absolute;font:11px/1.45 system-ui,sans-serif;color:#d4d4d8;background:rgba(9,9,11,.82);border:1px solid #27272a;border-radius:6px;padding:6px 8px";
const rows = [];
function apply() {
  for (const { p, line, k } of spokes) line.material.opacity = dimmed(p) ? 0.03 : 0.08 + 0.5 * k;
  for (const { p, m, sp } of marks) { m.material.opacity = dimmed(p) ? 0.15 : 1; if (sp) sp.visible = !dimmed(p); }
  for (const l of faint) l.visible = !!S.allLinks;
  for (const [c, row] of rows) row.style.opacity = S.circle && S.circle !== c ? "0.4" : "1";
  v.render();
}
const legend = document.createElement("div");
legend.style.cssText = css + ";left:8px;top:8px;max-width:230px;max-height:55%;overflow:auto";
legend.innerHTML = `<div style="color:${src.status === "sample" ? "#fbbf24" : "#86efac"};margin-bottom:3px">` +
  (src.status === "sample" ? "Made-up sample. Open your own export: the data node's <b>Your files…</b>" : "Your export, read in this browser only") +
  `</div><div style="color:#a1a1aa;margin-bottom:2px">Circles (colour, direction) · click to pick out</div>`;
for (const c of circles) {
  const row = document.createElement("div");
  row.style.cssText = "cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis";
  rows.push([c.circle, row]);
  row.innerHTML = `<span style="display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;background:#${colorOf.get(c.circle).toString(16).padStart(6, "0")}"></span>${c.circle} <span style="color:#71717a">${c.n}</span>`;
  row.title = `${c.circle}: ${c.n} people, ${fmt(c.i)} interactions`;
  row.onclick = () => { S.circle = S.circle === c.circle ? null : c.circle; apply(); };
  legend.appendChild(row);
}
const all = document.createElement("label");
all.style.cssText = "display:block;margin-top:4px;color:#a1a1aa;cursor:pointer";
all.innerHTML = `<input type="checkbox" ${S.allLinks ? "checked" : ""} style="vertical-align:-2px"> all group-chat links (${links.length})`;
all.querySelector("input").onchange = (e) => { S.allLinks = e.target.checked; apply(); };
legend.appendChild(all);
v.el.appendChild(legend);
apply();

const box = document.createElement("div");
box.style.cssText = css + ";right:8px;top:8px;width:250px;display:none";
v.el.appendChild(box);
function panel() {
  const p = byName.get(S.selected);
  if (!p) { box.style.display = "none"; return; }
  box.style.display = "block";
  const btn = "display:block;width:100%;margin-top:5px;padding:3px 6px;text-align:left;border-radius:4px;border:1px solid #3f3f46;background:#18181b;color:#e4e4e7;cursor:pointer;font:inherit";
  box.innerHTML = tip(p).replace(/<br><span[^>]*>click:.*?<\/span>$/, "") +
    `<button data-k="drill" style="${btn}"><b>Drill down</b> ▸ every chat and interaction with ${p.person} (table: Drill down)</button>` +
    `<button data-k="expand" style="${btn}"><b>Expand</b> ⤢ who ${p.person} shares group chats with (${links.filter((l) => l.a === p.person || l.b === p.person).length})</button>` +
    `<button data-k="close" style="${btn};color:#a1a1aa">Close</button>`;
  box.querySelector("[data-k=drill]").onclick = () => setParameter("person", p.person);
  box.querySelector("[data-k=expand]").onclick = () => setParameter("expand", p.person);
  box.querySelector("[data-k=close]").onclick = () => { S.selected = null; panel(); };
}
panel();

const note = document.createElement("div");
note.style.cssText = "position:absolute;left:8px;right:8px;bottom:6px;font:11px sans-serif;color:#71717a;pointer-events:none";
note.textContent = "Only what your export holds: names only (no profiles, no live Facebook: its API no longer gives friend lists), your own side of comments and reactions, group members not exported · " +
  "distance: fewer interactions, farther out (log) · size: interactions · drag to orbit, wheel to zoom";
v.el.appendChild(note);

// keep the view the person chose across redraws (a new parameter, a new file)
if (S.cam) { v.camera.position.fromArray(S.cam.p); v.controls.target.fromArray(S.cam.t); v.controls.update(); }
else {
  // from the side and close: the people you interact with fill the view, the
  // farthest reach its edges
  v.camera.position.copy(new THREE.Vector3(0.3, 0.4, 1).normalize().multiplyScalar(R1 * 1.85));
  v.controls.target.set(0, 0, 0);
  v.controls.update();
}
v.controls.addEventListener("end", () => { S.cam = { p: v.camera.position.toArray(), t: v.controls.target.toArray() }; });
return v.el;