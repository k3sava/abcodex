// site-lib.mjs: shared helpers for build-static.mjs (frontmatter, markdown, cross-reference links).
export const SITE_URL = "https://abcodex.iamkesava.com";
export const escapeHtml = s => (s || "").toString().replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// YAML scalar decoder — single quotes use '' to escape ', double quotes use
// backslash escapes. Apply once per value so frontmatter strings render as
// the author wrote them (e.g. "can't" instead of "can''t").
export function unyaml(v){
  if (typeof v !== "string") return v;
  if (v.length >= 2 && v.startsWith("'") && v.endsWith("'")) return v.slice(1, -1).replace(/''/g, "'");
  if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) return v.slice(1, -1).replace(/\\(["\\\/bfnrt])/g, (_, c) => ({n:"\n",t:"\t",r:"\r",b:"\b",f:"\f","\\":"\\","\"":"\"","\/":"/"}[c] || c));
  return v;
}
export function parseFrontmatter(text){
  if (!text.startsWith("---\n")) return { fm: {}, body: text };
  const end = text.indexOf("\n---", 4);
  if (end < 0) return { fm: {}, body: text };
  const fm = text.slice(4, end);
  const body = text.slice(end + 4).trimStart();
  const obj = {};
  let lastKey = null;
  for (const line of fm.split("\n")){
    if (line.trim() === "") continue;
    const top = line.match(/^([a-zA-Z_][\w-]*):\s*(.*)$/);
    if (top){
      const [, k, vRaw] = top;
      lastKey = k;
      const v = vRaw.trim();
      if (v === ""){ obj[k] = []; continue; }
      if (v.startsWith("[") && v.endsWith("]")){
        obj[k] = v.slice(1, -1).split(",").map(s => unyaml(s.trim())).filter(Boolean);
      } else {
        obj[k] = unyaml(v);
      }
      continue;
    }
    if (line.startsWith("  - ") && lastKey){
      const item = unyaml(line.slice(4).trim());
      if (!Array.isArray(obj[lastKey])) obj[lastKey] = [];
      obj[lastKey].push(item);
    }
  }
  return { fm: obj, body };
}

// Minimal markdown → HTML for static pages. Handles headings, lists, blockquotes,
// tables, code blocks, inline bold/code/links. Tables are converted to responsive
// <div class="md-table-wrap"><table> structures.
export function mdToHtml(md){
  const lines = md.split("\n");
  const out = [];
  let inList = false, inOl = false, inQuote = false, inCode = false, codeLang = "", codeBuf = [];
  let inTable = false, tableBuf = [];
  const inline = s => s
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s({\[])\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${escapeAttr(u)}">${t}</a>`);
  const slugify = t => t.toLowerCase().replace(/[^\w\s-]/g,"").trim().replace(/[\s_]+/g,"-").replace(/^-+|-+$/g,"");
  const usedIds = new Set();
  const makeId = text => {
    let id = slugify(text.replace(/\*\*/g,"").replace(/`[^`]+`/g,""));
    if (!id) id = "section";
    if (usedIds.has(id)){ let n=2; while(usedIds.has(id+"-"+n)) n++; id=id+"-"+n; }
    usedIds.add(id); return id;
  };
  const flushTable = () => {
    if (!tableBuf.length){ inTable=false; return; }
    const rows = tableBuf.map(r => r.replace(/^\||\|$/g,"").split("|").map(c=>c.trim()));
    const sepIdx = rows.findIndex(r => r.every(c => /^[:\- ]+$/.test(c)));
    if (sepIdx < 0){ for(const r of tableBuf) out.push(`<p>${inline(r)}</p>`); tableBuf=[]; inTable=false; return; }
    const head = rows.slice(0, sepIdx), body = rows.slice(sepIdx+1);
    let h = `<div class="tbl"><table>`;
    if (head.length) h += "<thead>"+head.map(r=>"<tr>"+r.map(c=>`<th>${inline(c)}</th>`).join("")+"</tr>").join("")+"</thead>";
    h += "<tbody>"+body.map(r=>"<tr>"+r.map(c=>`<td>${inline(c)}</td>`).join("")+"</tr>").join("")+"</tbody>";
    h += "</table></div>"; out.push(h); tableBuf=[]; inTable=false;
  };
  const closeQuote = () => {
    if (!inQuote) return;
    out.push("</blockquote>"); inQuote = false;
  };
  for (const line of lines){
    if (line.startsWith("```")){
      if(inList){out.push("</ul>");inList=false;} if(inOl){out.push("</ol>");inOl=false;} closeQuote(); flushTable();
      if(!inCode){ codeLang=line.replace(/^```/,"").trim(); codeBuf=[]; inCode=true; }
      else { out.push(`<pre><code${codeLang?` class="language-${escapeHtml(codeLang)}"`:""} >${escapeHtml(codeBuf.join("\n"))}</code></pre>`); codeBuf=[]; codeLang=""; inCode=false; }
      continue;
    }
    if(inCode){ codeBuf.push(line); continue; }
    if (/^\|/.test(line)){
      if(inList){out.push("</ul>");inList=false;} if(inOl){out.push("</ol>");inOl=false;} closeQuote();
      tableBuf.push(line); inTable=true; continue;
    }
    if(inTable && !/^\|/.test(line)) flushTable();
    if (/^#\s+/.test(line)){ if(inList){out.push("</ul>");inList=false;} if(inOl){out.push("</ol>");inOl=false;} closeQuote(); flushTable(); const t=line.replace(/^#\s+/,""); out.push(`<h1 id="${makeId(t)}">${inline(t)}</h1>`); continue; }
    if (/^##\s+/.test(line)){ if(inList){out.push("</ul>");inList=false;} if(inOl){out.push("</ol>");inOl=false;} closeQuote(); flushTable(); const t=line.replace(/^##\s+/,""); out.push(`<h2 id="${makeId(t)}">${inline(t)}</h2>`); continue; }
    if (/^###\s+/.test(line)){
      if(inList){out.push("</ul>");inList=false;} if(inOl){out.push("</ol>");inOl=false;} closeQuote(); flushTable();
      const t=line.replace(/^###\s+/,"");
      const stepM=t.match(/^(\d+)\.\s+(.+)/);
      if(stepM){const num=String(stepM[1]).padStart(2,"0");out.push(`<h3 id="step-${num}"><span class="n">${+num}</span>${inline(stepM[2])}</h3>`);}
      else{out.push(`<h3 id="${makeId(t)}">${inline(t)}</h3>`);}
      continue;
    }
    if (/^>\s?/.test(line)){
      if(inList){out.push("</ul>");inList=false;} if(inOl){out.push("</ol>");inOl=false;} flushTable();
      if(!inQuote){ out.push("<blockquote>"); inQuote=true; }
      out.push(`<p>${inline(line.replace(/^>\s?/,""))}</p>`); continue;
    }
    if(inQuote && line.trim()===""){ closeQuote(); continue; }
    if(!inQuote && line.trim()===""){ if(inList){out.push("</ul>");inList=false;} if(inOl){out.push("</ol>");inOl=false;} flushTable(); out.push(""); continue; }
    if (/^[-*]\s+/.test(line)){
      if(inOl){out.push("</ol>");inOl=false;} closeQuote(); flushTable();
      if(!inList){out.push("<ul>");inList=true;} out.push(`<li>${inline(line.replace(/^[-*]\s+/,""))}</li>`); continue;
    }
    if (/^\d+\.\s+/.test(line)){
      if(inList){out.push("</ul>");inList=false;} closeQuote(); flushTable();
      if(!inOl){out.push("<ol>");inOl=true;} out.push(`<li>${inline(line.replace(/^\d+\.\s+/,""))}</li>`); continue;
    }
    if (/^---+$/.test(line.trim())){ if(inList){out.push("</ul>");inList=false;} if(inOl){out.push("</ol>");inOl=false;} closeQuote(); flushTable(); out.push("<hr>"); continue; }
    if(!inQuote) out.push(`<p>${inline(line)}</p>`);
  }
  if (inList) out.push("</ul>");
  if (inOl) out.push("</ol>");
  if (inQuote) out.push("</blockquote>");
  flushTable();
  return out.join("\n");
}
export function splitVisuals(html){
  // Split a visual HTML file into individual <div class="pbv"> blocks.
  if (!html) return [];
  const visuals = [];
  let pos = 0;
  while (true){
    const start = html.indexOf('<div class="pbv"', pos);
    if (start < 0) break;
    const next = html.indexOf('<div class="pbv"', start + 1);
    visuals.push(next < 0 ? html.slice(start).trim() : html.slice(start, next).trim());
    if (next < 0) break;
    pos = next;
  }
  return visuals;
}
export function injectBeforeNthStep(html, insertion, n){
  // Insert `insertion` immediately before the nth occurrence of <div class="pb-step">
  let count = 0;
  return html.replace(/<div class="pb-step">/g, m => {
    count++;
    return count === n ? insertion + m : m;
  });
}
export function escapeAttr(s){ return s.replace(/"/g, "&quot;"); }

// Cross-references. Body text names other records as `ins_x`, `pat_x`, `con_x` or by
// file path. makeLinker turns each into a root-relative link that carries the record's
// title, so a reader sees the claim and a crawler sees a real address.
export const opSlug = s => (s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export function makeLinker(INDEX){
  const byId = new Map(), byPath = new Map();
  const add = (r, url, kind, by) => { const e = { url, kind, title: r.title || r.name || r.id || r.slug, by };
    if (r.id) byId.set(r.id.toLowerCase(), e); if (r.slug) byId.set("o:" + r.slug, e); if (r.path) byPath.set(r.path.toLowerCase(), e); };
  for (const r of INDEX.insights) add(r, `/ins/${r.id}/`, "ins", r.operator);
  for (const r of INDEX.operators) add(r, `/o/${r.slug}/`, "op");
  for (const r of INDEX.patterns) if (r.id) add(r, `/pat/${r.id}/`, "pat");
  for (const r of INDEX.contradictions || []) if (r.id) add(r, `/con/${r.id}/`, "con");
  for (const r of INDEX.playbooks || []) if (r.id) add(r, `/play/${r.id}/`, "play");
  const LABEL = { pat: "Pattern", con: "Disagreement", play: "Playbook" };
  return function link(html){
    html = html.replace(/href="([^"]+)"/g, (m, href) => {
      if (/^(#|https?:|mailto:|\/)/.test(href)) return m;
      const e = byPath.get(href.replace(/^(\.\.?\/)+/, "").replace(/^insight-library\//, "").toLowerCase());
      return e ? `href="${e.url}"` : m;
    });
    // link text that is only an id or slug becomes the title
    html = html.replace(/<a href="(\/(?:ins|o|pat|con|play)\/([^/"]+)\/)">([^<]+)<\/a>/g, (m, href, key, text) => {
      const e = byId.get(key.toLowerCase()) || byId.get("o:" + key);
      return e && text.trim().toLowerCase() === key.toLowerCase() ? `<a href="${href}">${escapeHtml(e.title)}</a>` : m;
    });
    html = html.replace(/<code>((?:ins|pat|con|pb)_[^<]+)<\/code>/g, (m, id) => {
      const e = byId.get(id.trim().toLowerCase());
      if (!e) return m;
      const who = e.kind === "ins" ? e.by : LABEL[e.kind];
      return `<a class="x"${who ? ` data-by="${escapeHtml(who)}"` : ""} href="${e.url}">${escapeHtml(e.title)}</a>`;
    });
    // a bare id in running text (pattern "Sources" lists) becomes a link too
    html = html.replace(/(<a\b[\s\S]*?<\/a>|<[^>]+>)|\b((?:ins|pat|con|pb)_[a-z0-9][a-z0-9-]*[a-z0-9])\b/g, (m, tag, id) => {
      if (tag) return m;
      const e = byId.get(id);
      return e ? `<a href="${e.url}">${escapeHtml(e.title)}</a>` : m;
    });
    return html;
  };
}
// A paragraph or list item that ends in cross-references: lift them into one note,
// set in the margin on wide screens and under the text on narrow ones.
export function liftRefs(html){
  return html.replace(/<(p|li)>((?:(?!<\/\1>)[\s\S])*?)\s*((?:<a class="x"[^>]*>(?:(?!<\/a>)[\s\S])*<\/a>[\s,;]*)+)<\/\1>/g,
    (m, tag, text, refs) => (refs = refs.replace(/<\/a>[\s,;]+/g, "</a>").replace(/<a class="x" data-by="([^"]*)"([^>]*)>/g, '<a class="x"$2><b>$1</b> '), text.trim()) ? `<${tag} class="has-ev">${text}<span class="ev">${refs.trim()}</span></${tag}>` : `<${tag} class="ev-only">${refs.trim()}</${tag}>`);
}
