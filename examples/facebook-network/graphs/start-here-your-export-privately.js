// Start here: what this board does, how to open your own export, what stays
// private, and what the export can't say. Reads the coverage step, so it
// says whether the sample or your own export is loaded and which parts
// are missing.
const rows = Array.isArray(data) ? data : [];
const src = rows.find((r) => r.part === "source") || {};
const missing = rows.filter((r) => r.status === "missing").map((r) => r.part);
const box = document.createElement("div");
box.style.cssText = "font:14px/1.5 system-ui,sans-serif;padding:8px 14px;max-width:780px";
box.innerHTML = `
<h3 style="margin:0 0 6px;font-size:17px">Your Facebook network, from your own export</h3>
<p style="margin:0 0 8px">Who you actually talk to on Facebook and Messenger: every person in your
<b>Download Your Information</b> export, placed in 3D around you (closer: more messages, comments and
reactions; colour: the group chat or Facebook group you share), with when each relationship was active.</p>
<p style="margin:0 0 8px;padding:6px 8px;border-radius:6px;background:${src.status === "sample" ? "rgba(251,191,36,.12)" : "rgba(134,239,172,.12)"}">
${src.status === "sample"
  ? "<b>Now showing a made-up sample</b> (fake names). To see your own:"
  : `<b>Now showing your export</b> (${src.note || "your files"}), read in this browser.`}</p>
<ol style="margin:0 0 8px 18px;padding:0">
<li>On facebook.com: <a href="https://accountscenter.facebook.com/info_and_permissions/dyi/" target="_blank" rel="noopener" style="color:#60a5fa">Accounts Centre › Your information and permissions › Download your information</a>.
Choose <b>JSON</b> (not HTML), a date range, and at least <i>Friends and followers</i>, <i>Messages</i>,
<i>Comments and reactions</i> and <i>Groups</i>. Facebook e-mails you when the zip is ready (minutes to days).</li>
<li>Click <b>Your files…</b> on the <i>Facebook export</i> data node and pick the zip (or all the zips, if Facebook split it;
or <b>folder…</b> for the unzipped folder). Every step after it runs again on your data.</li></ol>
<p style="margin:0 0 8px"><b>Private:</b> the zip is opened in this browser tab. Only its JSON files are read; photos and videos
are skipped. Nothing is uploaded to Seebra: it stays in this tab until you close it, unless you save or share the board
yourself, or ask the AI about a node (that sends what the node shows).</p>
<p style="margin:0 0 4px"><b>Next:</b> hover a person for their counts and dates · click one, then <b>Drill down</b>
(every chat and interaction with them, with the file it came from) or <b>Expand</b> (who they share group chats with) ·
the timeline shows when each relationship was active · <i>What the export holds</i> lists the parts found and missing.</p>
<p style="margin:0;opacity:.7">Mind: only what the export holds. Names only (two people with one name are one node);
your side of comments and reactions only; a group's members aren't exported; Facebook's API no longer gives friend lists,
so there is no live data.${missing.length ? ` <b>Missing from this export:</b> ${missing.join(", ")}.` : ""}</p>`;
return box;