// Builds the four comps (home + one playbook each) from the real library. node design/comps/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontmatter, mdToHtml, makeLinker, liftRefs, escapeHtml as e } from "../../scripts/site-lib.mjs";

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, "../.."), LIB = join(ROOT, "insight-library");
const I = JSON.parse(readFileSync(join(LIB, "INDEX.json"), "utf8"));
const link = makeLinker(I), card = new Map(I.insights.map(c => [c.id, c]));
const n = x => x.toLocaleString("en-US");

// problems, in the order a product marketer meets them; folder names come from insight-library/playbooks/
const PROBLEMS = [
  ["Know the buyer", ["jtbd"]], ["Position the product", ["positioning"]], ["Say it clearly", ["messaging", "narrative"]],
  ["Price it", ["pricing"]], ["Launch it", ["launch"]], ["Get found in AI search", ["aeo"]], ["Write copy that converts", ["copywriting"]],
  ["Beat the alternative", ["competitive"]], ["Help sales sell", ["sales-discovery", "sales-enablement"]], ["Prove it worked", ["measurement"]],
  ["Work with AI agents", ["ai-native-gtm"]], ["Design the page and the docs", ["design"]], ["Decide well", ["decision-quality"]],
];
const plays = I.playbooks.map(p => {
  const md = parseFrontmatter(readFileSync(join(LIB, p.path), "utf8"));
  const steps = (md.body.match(/^###\s+\d+\.\s/gm) || []).length;
  return { ...p, folder: p.path.split("/")[1], steps, ops: (md.fm.originating_operators || []).length, cards: (p.uses_cards || []).length, md };
});
const groups = PROBLEMS.map(([label, folders]) => ({ label, plays: plays.filter(p => folders.includes(p.folder)) }));
const meta = p => `${p.steps ? p.steps + " steps · " : ""}${p.cards} cards`;
const today = [...I.daily].sort((a, b) => b.date.localeCompare(a.date))[0];
const todayCards = today.insights_added.map(id => card.get(id)).filter(Boolean);
const dateLong = d => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const C = { cards: I.insights.length, ops: I.operators.length, pats: I.patterns.length, cons: I.contradictions.length, plays: plays.length };

// the playbook used in every comp
const P = plays.find(p => p.id === "pb_positioning-document");
let body = liftRefs(link(mdToHtml(P.md.body.replace(/^#\s+[^\n]+\n+/, ""))));
body = body.replace(/<blockquote>\s*((?:<p>[\s\S]*?<\/p>\s*)+?)<p>· ([^<]+)<\/p>\s*<p class="ev-only"><a class="x" href="([^"]+)">[\s\S]*?<\/a><\/p>\s*<\/blockquote>/g,
  (m, q, who, href) => `<figure class="q"><blockquote>${q.trim()}</blockquote><figcaption><a href="${href}">${who}</a></figcaption></figure>`);
const cut = body.indexOf("<h2 "), intro = body.slice(0, cut), rest = body.slice(cut);
const stepNames = [...P.md.body.matchAll(/^###\s+(\d+)\.\s+(.+)$/gm)].map(m => [m[1], m[2].split(". ")[0].replace(/\.$/, "")]);
const pats = (P.md.fm.uses_patterns || []).map(id => I.patterns.find(x => x.id === id)).filter(Boolean);
const cons = (P.md.fm.uses_contradictions || []).map(id => I.contradictions.find(x => x.id === id)).filter(Boolean);
const pcards = (P.uses_cards || []).map(id => card.get(id)).filter(Boolean);
const under = (h = "h2") => `<section class="under"><${h} id="evidence">The evidence under this play</${h}>
<h3>Where operators agree</h3><ul class="rows">${pats.map(p => `<li><a href="#">${e(p.title)}</a><span>${p.convergence_count || (p.uses_cards || []).length} operators</span></li>`).join("")}</ul>
<h3>Where they disagree</h3><ul class="rows">${cons.map(c => `<li><a href="#">${e(c.title)}</a><span>both sides</span></li>`).join("")}</ul>
<h3>The cards, each with its source</h3><ul class="rows">${pcards.map(c => `<li><a href="#">${e(c.title)}</a><span>${e(c.operator)} · ${(c.source_date || "").slice(0, 4)}</span></li>`).join("")}</ul></section>`;

const face = (fam, file, extra = "") => `@font-face{font-family:"${fam}";src:url(fonts/${file}) format("woff2");font-display:swap;${extra}}`;
const page = (title, css, html, cls = "") => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-text-size-adjust:100%}body{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}a{color:inherit}ul,ol{list-style:none}img{max-width:100%}
${css}</style></head><body class="${cls}">${html}</body></html>`;
const out = (name, html) => { writeFileSync(join(HERE, name), html); console.log(name, (html.length / 1024).toFixed(0) + " KB"); };
const moon = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>`;
const glass = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.2-1.5 1.5-4.2-4.3A7.5 7.5 0 1 1 10.5 3zm0 2.2a5.3 5.3 0 1 0 0 10.6 5.3 5.3 0 0 0 0-10.6z"/></svg>`;

/* ───────────── A · Contents: the codex as a book. The home page is its contents page. ───────────── */
{
  const css = `${face("Instrument Serif", "instrument-serif.woff2")}${face("Instrument Sans", "instrument-sans.woff2", "font-weight:400 700;")}
:root{--paper:#fff;--ink:#14171a;--soft:#5b6168;--rule:#e2e4e1;--accent:#0b7a3e;--wash:#f1f6f1;--serif:"Instrument Serif",Georgia,serif;--sans:"Instrument Sans",system-ui,sans-serif;--page:min(1280px,100% - 48px)}
body{font:400 17px/1.6 var(--sans);color:var(--ink);background:var(--paper)}
a{text-decoration:none}a:hover{color:var(--accent)}
.hd{width:var(--page);margin:0 auto;display:flex;align-items:center;gap:28px;height:72px;border-bottom:1px solid var(--ink)}
.hd .wm{font:400 30px/1 var(--serif);letter-spacing:-.01em}.hd nav{display:flex;gap:22px;font-size:15px;color:var(--soft);margin-left:auto}
.hd .find{display:flex;align-items:center;gap:8px;width:260px;height:44px;padding:0 12px;border:1px solid var(--rule);color:var(--soft);font-size:15px}.hd .find kbd{margin-left:auto;font:inherit;font-size:13px}
.hd .key{width:44px;height:44px;display:grid;place-items:center}
main{width:var(--page);margin:0 auto}
.lead{padding:72px 0 56px;display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:end}
h1{font:400 76px/.98 var(--serif);letter-spacing:-.02em}.lead p{font-size:20px;line-height:1.45;color:var(--soft);max-width:30em}
.toc{border-top:1px solid var(--ink)}
.toc>li{display:grid;grid-template-columns:1fr 2fr;gap:48px;padding:22px 0 20px;border-bottom:1px solid var(--rule)}
.toc h2{font:400 30px/1.1 var(--serif);letter-spacing:-.01em}.toc h2 i{font:400 13px/1 var(--sans);font-style:normal;color:var(--soft);margin-right:14px;font-variant-numeric:tabular-nums;vertical-align:middle}
.toc ol li{display:flex;align-items:baseline;gap:12px;padding:5px 0}.toc ol a{font-size:18px;line-height:1.35;font-weight:500}.toc ol li::after{content:"";flex:1;border-bottom:1px dotted #b9bdb8;order:1;min-width:24px;transform:translateY(-4px)}.toc ol span{order:2;font-size:13px;color:var(--soft);white-space:nowrap;font-variant-numeric:tabular-nums}
.new{display:grid;grid-template-columns:1fr 2fr;gap:48px;padding:64px 0 24px}.new h2{font:400 30px/1.1 var(--serif)}.new h2 small{display:block;font:400 13px/1.4 var(--sans);color:var(--soft);margin-top:8px}
.new h3{font:400 44px/1.05 var(--serif);letter-spacing:-.015em;margin-bottom:14px}.new p{color:var(--soft);max-width:38em;margin-bottom:20px}
.new li{padding:10px 0;border-top:1px solid var(--rule);display:flex;gap:16px;justify-content:space-between;align-items:baseline}.new li a{font-weight:500}.new li span{font-size:13px;color:var(--soft);white-space:nowrap}
.lib{padding:40px 0 72px;font:400 30px/1.25 var(--serif);max-width:26em;margin-left:calc(33.333% + 32px)}.lib a{color:var(--accent);border-bottom:1px solid currentColor}
.ft{width:var(--page);margin:0 auto;border-top:1px solid var(--ink);padding:20px 0 48px;display:flex;gap:22px;font-size:13px;color:var(--soft);flex-wrap:wrap}.ft span{margin-left:auto}
/* playbook */
.crumb{padding:28px 0 0;font-size:13px;color:var(--soft)}
.ph{padding:20px 0 40px;border-bottom:1px solid var(--ink)}.ph h1{font-size:64px;max-width:15em}.ph .facts{margin-top:20px;font-size:13px;color:var(--soft);display:flex;gap:18px;align-items:center;flex-wrap:wrap}.ph .facts a{height:44px;display:inline-flex;align-items:center;gap:6px;color:var(--ink)}
.pb{display:grid;grid-template-columns:232px minmax(0,640px) 1fr;gap:56px;padding:40px 0 80px}
.steps{position:sticky;top:24px;align-self:start;font-size:13px;line-height:1.35}.steps b{display:block;font:400 22px/1 var(--serif);margin-bottom:12px}.steps li{display:flex;gap:10px;padding:5px 0;color:var(--soft)}.steps li i{font-style:normal;width:1.4em;text-align:right;font-variant-numeric:tabular-nums}.steps li.on{color:var(--ink);font-weight:600}
.txt{grid-column:2}.txt .intro p:first-child{font-size:20px;line-height:1.45}
.txt p,.txt ul,.txt ol,.txt .tbl{margin:0 0 16px}.txt ul li,.txt ol li{position:relative;padding-left:22px;margin-bottom:8px}.txt ul li::before{content:"";position:absolute;left:4px;top:.72em;width:6px;height:1px;background:var(--ink)}.txt ol{counter-reset:o}.txt ol li::before{counter-increment:o;content:counter(o);position:absolute;left:0;font-size:13px;color:var(--soft);top:.25em}
.txt h2{font:400 44px/1.05 var(--serif);letter-spacing:-.015em;margin:56px 0 18px;padding-top:20px;border-top:1px solid var(--ink)}
.txt h3{font:400 30px/1.1 var(--serif);margin:44px 0 14px;position:relative}.txt h3 .n{position:absolute;right:calc(100% + 18px);top:-6px;font-size:44px;color:var(--accent)}
.txt strong{font-weight:600}.txt code{font:inherit;background:var(--wash);padding:0 4px}
.has-ev{position:relative}.ev{position:absolute;left:calc(100% + 56px);top:2px;width:250px;font-size:13px;line-height:1.4;color:var(--soft);padding-left:12px;border-left:2px solid var(--accent)}.ev a{display:block}.ev a+a{margin-top:8px}.ev b{display:block;font-weight:600;color:var(--ink)}
.q{margin:24px 0}.q blockquote{font:400 30px/1.2 var(--serif);letter-spacing:-.005em}.q figcaption{margin-top:10px;font-size:13px;color:var(--soft)}.q figcaption a{border-bottom:1px solid var(--rule)}
.tbl{overflow-x:auto}table{border-collapse:collapse;font-size:15px;width:100%}th,td{text-align:left;padding:8px 12px 8px 0;border-bottom:1px solid var(--rule);vertical-align:top}th{font-weight:600}
.under h3{font:600 13px/1.4 var(--sans);color:var(--soft);margin:28px 0 4px}.rows li{padding:10px 0;border-bottom:1px solid var(--rule);display:flex;justify-content:space-between;gap:16px;align-items:baseline}.rows li::before{display:none}.rows{margin:0}.txt .rows li{padding-left:0}.rows a{font-weight:500}.rows span{font-size:13px;color:var(--soft);white-space:nowrap}
@media(max-width:1180px){.pb{grid-template-columns:minmax(0,680px);justify-content:center}.steps{position:static;grid-column:1;columns:2;column-gap:32px;padding-bottom:24px;border-bottom:1px solid var(--rule)}.steps b{column-span:all}.txt{grid-column:1}.ev{position:static;display:block;width:auto;margin-top:8px}.txt h3 .n{position:static;margin-right:12px;font-size:30px}}
@media(max-width:820px){.hd{flex-wrap:wrap;height:auto;padding:12px 0;gap:8px 12px}.hd nav{order:3;width:100%;margin:0;justify-content:space-between;gap:8px}.hd .find{width:44px;border:0;margin-left:auto;padding:0;justify-content:center}.hd .find span,.hd .find kbd{display:none}
.lead{grid-template-columns:1fr;padding:40px 0 32px;gap:16px}h1{font-size:44px}.toc>li,.new{grid-template-columns:1fr;gap:10px}.toc ol li{flex-wrap:wrap;gap:0 12px}.toc ol li::after{display:none}.toc ol a{flex-basis:100%}.lib{margin-left:0;font-size:22px}.new h3{font-size:30px}.new li{flex-direction:column;gap:2px}.ph h1{font-size:40px}.steps{columns:1}.q blockquote{font-size:22px}.txt h2{font-size:30px}.txt h3{font-size:22px}.txt h3 .n{font-size:22px}.rows li{flex-direction:column;gap:2px}}`;
  const hd = `<header class="hd"><a class="wm" href="a-home.html">abcodex</a><nav><a href="#">Playbooks</a><a href="#">Patterns</a><a href="#">Operators</a><a href="#">Today</a></nav><label class="find">${glass}<span>Search the codex</span><kbd>/</kbd></label><a class="key" href="#" aria-label="dark">${moon}</a></header>`;
  const ft = `<footer class="ft"><a href="#">About</a><a href="#">RSS</a><a href="#">llms.txt</a><a href="#">GitHub</a><span>Every claim traces to a named operator and a source.</span></footer>`;
  out("a-home.html", page("A · Contents", css, `${hd}<main>
<section class="lead"><h1>What are you working on this week?</h1><p>Pick the job. You get the play, step by step, and under each step the evidence: a named operator, their words, the source.</p></section>
<ol class="toc">${groups.map((g, i) => `<li><h2><i>${String(i + 1).padStart(2, "0")}</i>${g.label}</h2><ol>${g.plays.map(p => `<li><a href="a-play.html">${e(p.title)}</a><span>${meta(p)}</span></li>`).join("")}</ol></li>`).join("")}</ol>
<section class="new"><h2>New today<small>${dateLong(today.date)}</small></h2><div><h3><a href="#">${e(today.title)}</a></h3><p>${e(today.summary)}</p><ul>${todayCards.map(c => `<li><a href="#">${e(c.title)}</a><span>${e(c.operator)}</span></li>`).join("")}</ul></div></section>
<p class="lib">Under the plays: <a href="#">${n(C.cards)} insights</a> from <a href="#">${C.ops} operators</a>, <a href="#">${C.pats} patterns</a> where they agree and <a href="#">${C.cons} places</a> where they do not.</p>
</main>${ft}`));
  out("a-play.html", page("A · Contents · playbook", css, `${hd}<main>
<p class="crumb"><a href="a-home.html">Contents</a> / Position the product</p>
<header class="ph"><h1>${e(P.title)}</h1><p class="facts"><span>${P.steps} steps</span><span>${P.cards} cards</span><span>${P.ops} operators</span><span>three to four weeks</span><a href="#">Listen</a><a href="#">Share</a></p></header>
<div class="pb"><nav class="steps"><b>The steps</b><ol>${stepNames.map(([i, t], k) => `<li class="${k === 0 ? "on" : ""}"><i>${i}</i><a href="#step-${i.padStart(2, "0")}">${e(t)}</a></li>`).join("")}</ol></nav>
<article class="txt"><div class="intro">${intro}</div>${rest}${under()}</article></div></main>${ft}`));
}

/* ───────────── B · Ask: one question, one field. The answer appears as you type. ───────────── */
{
  const q = "positioning", hit = s => (s || "").toLowerCase().includes(q);
  const rPlays = plays.filter(p => hit(p.title) || p.folder === "positioning" || (Array.isArray(p.domain) ? p.domain : [p.domain]).includes("positioning")).sort((a, b) => (b.folder === "positioning") - (a.folder === "positioning")).slice(0, 4);
  const rPats = I.patterns.filter(p => pats.includes(p)).slice(0, 4);
  const rCards = I.insights.filter(c => hit(c.title)).sort((a, b) => (a.tier || "C").localeCompare(b.tier || "C")).slice(0, 6);
  const css = `${face("Geist", "geist-latin.woff2", "font-weight:100 900;")}
:root{--paper:#fafaf7;--ink:#111;--soft:#666;--rule:#dcdcd6;--accent:#1d4ed8;--sans:Geist,system-ui,sans-serif;--page:min(1040px,100% - 48px)}
body{font:400 16px/1.55 var(--sans);color:var(--ink);background:var(--paper)}a{text-decoration:none}
.hd{width:var(--page);margin:0 auto;height:64px;display:flex;align-items:center;gap:24px;font-size:15px}.hd .wm{font-weight:600;letter-spacing:-.04em;font-size:20px}.hd nav{margin-left:auto;display:flex;gap:20px;color:var(--soft)}.hd .key{width:44px;height:44px;display:grid;place-items:center}
main{width:var(--page);margin:0 auto}
.ask{padding:12vh 0 0}.ask label{display:block;font-size:20px;color:var(--soft);margin-bottom:12px}
.ask .field{display:flex;align-items:center;border-bottom:3px solid var(--ink);padding-bottom:10px}.ask .field b{font:600 72px/1 var(--sans);letter-spacing:-.05em}.ask .field i{width:3px;height:68px;background:var(--accent);margin-left:6px}.ask .field kbd{margin-left:auto;font:600 13px var(--sans);color:var(--soft)}
.try{margin-top:20px;font-size:20px;line-height:1.5;color:var(--soft)}.try a{color:var(--ink);border-bottom:1px solid var(--rule)}.try a.on{color:var(--accent);border-color:var(--accent)}
.res{margin:48px 0 0}.res h2{font:600 13px/1.4 var(--sans);color:var(--soft);margin:28px 0 6px;letter-spacing:.01em}
.res li a{display:grid;grid-template-columns:1fr auto;gap:24px;padding:14px 0;border-top:1px solid var(--rule);align-items:baseline}.res li b{font:600 28px/1.15 var(--sans);letter-spacing:-.03em}.res li.sm b{font-size:20px;letter-spacing:-.02em;font-weight:500}.res li span{font-size:13px;font-weight:600;color:var(--soft);white-space:nowrap}
.res li:first-child a{background:var(--ink);color:var(--paper);padding:18px 16px;border:0}.res li:first-child span{color:#bbb}
.day{margin:72px 0;padding:24px 0;border-top:3px solid var(--ink);display:grid;grid-template-columns:200px 1fr;gap:32px}.day h2{font:600 13px/1.4 var(--sans);color:var(--soft)}.day h3{font:600 28px/1.15 var(--sans);letter-spacing:-.03em;margin-bottom:8px}.day p{color:var(--soft);max-width:40em}
.ft{width:var(--page);margin:0 auto;padding:24px 0 48px;font-size:13px;font-weight:600;color:var(--soft);display:flex;gap:20px;flex-wrap:wrap}
/* playbook: a run sheet */
.sheet{display:grid;grid-template-columns:340px minmax(0,1fr);gap:64px;padding:32px 0 80px}
.side{position:sticky;top:24px;align-self:start}.side h1{font:600 28px/1.1 var(--sans);letter-spacing:-.03em;margin-bottom:10px}.side p{font-size:13px;font-weight:600;color:var(--soft);margin-bottom:20px}
.side ol li{display:grid;grid-template-columns:28px 1fr;gap:10px;padding:9px 10px;border-top:1px solid var(--rule);font-size:15px;line-height:1.3;align-items:center}.side ol li i{font-style:normal;width:20px;height:20px;border:1.5px solid var(--ink);display:block}.side ol li.done i{background:var(--ink)}.side ol li.on{background:var(--ink);color:var(--paper)}.side ol li.on i{border-color:var(--paper)}
.side .keys{margin-top:18px;display:flex;gap:8px}.side .keys a{height:44px;padding:0 16px;display:inline-flex;align-items:center;background:var(--ink);color:var(--paper);font-weight:600;font-size:15px}.side .keys a+a{background:none;color:var(--ink);border:1px solid var(--ink)}
.txt{max-width:660px}.txt .intro p:first-child{font-size:20px;line-height:1.4}.txt p,.txt ul,.txt ol{margin:0 0 14px}.txt li{position:relative;padding-left:20px;margin-bottom:6px}.txt ul li::before{content:"";position:absolute;left:2px;top:.6em;width:6px;height:6px;background:var(--ink)}.txt ol{counter-reset:o}.txt ol li::before{counter-increment:o;content:counter(o);position:absolute;left:0;font-weight:600;font-size:13px;top:.2em}
.txt h2{font:600 44px/1.05 var(--sans);letter-spacing:-.04em;margin:64px 0 16px}.txt h3{font:600 28px/1.15 var(--sans);letter-spacing:-.03em;margin:0 0 14px;padding-top:28px;border-top:3px solid var(--ink);margin-top:44px;display:grid;grid-template-columns:auto 1fr;gap:16px}.txt h3 .n{color:var(--accent)}
.ev{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.ev a{font-size:13px;font-weight:600;border:1px solid var(--rule);padding:6px 10px;color:var(--soft);line-height:1.3}.ev b{color:var(--ink)}
.q{margin:20px 0;padding:18px 20px;background:#efefe9}.q blockquote{font-size:20px;line-height:1.4;font-weight:500;letter-spacing:-.01em}.q figcaption{font-size:13px;font-weight:600;color:var(--soft);margin-top:8px}
.tbl{overflow-x:auto}table{border-collapse:collapse;font-size:15px}th,td{text-align:left;padding:8px 12px 8px 0;border-bottom:1px solid var(--rule);vertical-align:top}
.under h3{display:block;font-size:20px;border-top:1px solid var(--rule);padding-top:16px;margin-top:24px}.rows li{padding:8px 0;display:flex;justify-content:space-between;gap:16px}.rows li::before{display:none}.txt .rows li{padding-left:0}.rows span{font-size:13px;font-weight:600;color:var(--soft);white-space:nowrap}
@media(max-width:900px){.sheet{grid-template-columns:1fr;gap:24px}.side{position:static}.ask .field b{font-size:44px}.ask .field i{height:42px}.ask{padding-top:40px}.res li a{grid-template-columns:1fr;gap:4px}.res li b{font-size:20px}.day{grid-template-columns:1fr;gap:8px}.hd nav{display:none}.txt h2{font-size:28px}.txt h3{font-size:20px}.rows li{flex-direction:column;gap:0}}`;
  const hd = `<header class="hd"><a class="wm" href="b-home.html">abcodex</a><nav><a href="#">Playbooks</a><a href="#">Patterns</a><a href="#">Operators</a><a href="#">Today</a></nav><a class="key" href="#">${moon}</a></header>`;
  const ft = `<footer class="ft"><a href="#">About</a><a href="#">RSS</a><a href="#">llms.txt</a><span>${n(C.cards)} insights · ${C.ops} operators · ${C.pats} patterns · ${C.cons} disagreements</span></footer>`;
  const words = ["the buyer", "positioning", "messaging", "pricing", "a launch", "AI search", "copy", "competitors", "sales", "measurement", "AI agents", "design", "a decision"];
  out("b-home.html", page("B · Ask", css, `${hd}<main><section class="ask"><label>What are you working on?</label><div class="field"><b>${q}</b><i></i><kbd>esc to clear</kbd></div>
<p class="try">Or pick one: ${words.map(w => `<a href="#"${w === q ? ' class="on"' : ""}>${w}</a>`).join(", ")}.</p></section>
<section class="res"><h2>The play</h2><ul>${rPlays.map(p => `<li><a href="b-play.html"><b>${e(p.title)}</b><span>${meta(p)}</span></a></li>`).join("")}</ul>
<h2>Where operators agree</h2><ul>${rPats.map(p => `<li class="sm"><a href="#"><b>${e(p.title)}</b><span>${p.convergence_count} operators</span></a></li>`).join("")}</ul>
<h2>Where they disagree</h2><ul>${cons.map(c => `<li class="sm"><a href="#"><b>${e(c.title)}</b><span>both sides</span></a></li>`).join("")}</ul>
<h2>Cards</h2><ul>${rCards.map(c => `<li class="sm"><a href="#"><b>${e(c.title)}</b><span>${e(c.operator)} · ${(c.source_date || "").slice(0, 4)}</span></a></li>`).join("")}</ul></section>
<section class="day"><h2>New today<br>${dateLong(today.date)}</h2><div><h3>${e(today.title)}</h3><p>${e(today.summary)}</p></div></section></main>${ft}`));
  out("b-play.html", page("B · Ask · playbook", css, `${hd}<main><div class="sheet"><aside class="side"><h1>${e(P.title)}</h1><p>${P.steps} steps · ${P.cards} cards · ${P.ops} operators</p>
<ol>${stepNames.map(([i, t], k) => `<li class="${k < 2 ? "done" : k === 2 ? "on" : ""}"><i></i><a href="#step-${i.padStart(2, "0")}">${e(t)}</a></li>`).join("")}</ol><p class="keys"><a href="#">Listen</a><a href="#">Share</a></p></aside>
<article class="txt"><div class="intro">${intro}</div>${rest}${under()}</article></div></main>${ft}`));
}

/* ───────────── C · Shelf: every problem is a block of colour you can find again. ───────────── */
{
  const HUES = ["#ffd23f", "#ff7a59", "#7bdff2", "#b8f2a6", "#f7aef8", "#8093f1", "#fdc5f5", "#ffb703", "#72ddf7", "#a3e635", "#c4b5fd", "#fb923c", "#e5e5e5"];
  const css = `${face("Instrument Sans", "instrument-sans.woff2", "font-weight:400 700;")}
:root{--ink:#101010;--paper:#fff;--soft:#555;--sans:"Instrument Sans",system-ui,sans-serif;--page:min(1376px,100% - 32px)}
body{font:400 16px/1.5 var(--sans);color:var(--ink);background:var(--paper)}a{text-decoration:none}
.hd{width:var(--page);margin:16px auto 4px;background:var(--ink);color:#fff;height:64px;display:flex;align-items:center;gap:24px;padding:0 20px}.hd .wm{font:700 22px/1 var(--sans);letter-spacing:-.03em}.hd nav{display:flex;gap:20px;font-size:15px;font-weight:500}.hd .find{margin-left:auto;background:#fff;color:var(--soft);height:44px;width:300px;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:15px}.hd .key{width:44px;height:44px;display:grid;place-items:center}
main{width:var(--page);margin:0 auto}
.top{display:grid;grid-template-columns:2fr 1fr;gap:4px;margin-bottom:4px}.top h1{background:#f3f3f0;padding:40px 28px;font:700 72px/.95 var(--sans);letter-spacing:-.045em}.top .day{background:var(--ink);color:#fff;padding:24px;display:flex;flex-direction:column;gap:10px}.top .day small{font-size:13px;font-weight:600;color:#aaa}.top .day b{font:600 28px/1.1 var(--sans);letter-spacing:-.03em}.top .day p{font-size:15px;color:#ccc;margin-top:auto}
.shelf{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}.shelf section{padding:20px 20px 24px;min-height:230px;display:flex;flex-direction:column}.shelf section.w2{grid-column:span 2}.shelf section.w3{grid-column:span 3}
.shelf h2{font:700 28px/1.05 var(--sans);letter-spacing:-.035em;margin-bottom:auto;padding-bottom:28px}.shelf li a{display:block;padding:9px 0;border-top:1.5px solid var(--ink);font-weight:500;line-height:1.3}.shelf li span{display:block;font-size:13px;font-weight:600;opacity:.65}
.lib{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:4px}.lib a{background:#f3f3f0;padding:20px}.lib b{display:block;font:700 44px/1 var(--sans);letter-spacing:-.04em}.lib span{font-size:15px;font-weight:500}
.ft{width:var(--page);margin:4px auto 16px;background:var(--ink);color:#fff;padding:20px;font-size:13px;font-weight:600;display:flex;gap:20px;flex-wrap:wrap}
.hero{background:${HUES[1]};padding:28px 28px 32px;margin-bottom:4px}.hero small{font-size:13px;font-weight:600}.hero h1{font:700 72px/.95 var(--sans);letter-spacing:-.045em;max-width:14em;margin:56px 0 20px}.hero p{font-size:15px;font-weight:600;display:flex;gap:16px;flex-wrap:wrap;align-items:center}.hero p a{background:var(--ink);color:#fff;height:44px;padding:0 16px;display:inline-flex;align-items:center}
.pb{display:grid;grid-template-columns:300px minmax(0,1fr);gap:4px}.steps{background:#f3f3f0;padding:20px;position:sticky;top:4px;align-self:start;font-size:15px}.steps b{display:block;margin-bottom:10px;font-size:13px}.steps li{display:flex;gap:10px;padding:6px 0;border-top:1px solid #d6d6d0;line-height:1.3}.steps i{font-style:normal;font-weight:700;width:1.5em}
.txt{background:#fff;padding:28px clamp(20px,6vw,96px) 64px;border:1.5px solid var(--ink);min-width:0}.txt>*{max-width:680px}.txt .intro p:first-child{font-size:20px;line-height:1.4;font-weight:500}.txt p,.txt ul,.txt ol{margin:0 0 14px}.txt li{position:relative;padding-left:20px;margin-bottom:6px}.txt ul li::before{content:"";position:absolute;left:0;top:.55em;width:8px;height:8px;background:${HUES[1]}}.txt ol{counter-reset:o}.txt ol li::before{counter-increment:o;content:counter(o);position:absolute;left:0;font-weight:700;font-size:13px;top:.2em}
.txt h2{font:700 44px/1 var(--sans);letter-spacing:-.04em;margin:64px 0 20px}.txt h3{font:700 28px/1.1 var(--sans);letter-spacing:-.03em;margin:48px 0 14px;display:flex;gap:14px;align-items:flex-start}.txt h3 .n{background:${HUES[1]};min-width:44px;height:44px;display:grid;place-items:center;font-size:20px;flex:none;margin-top:-6px}
.ev{display:block;margin-top:8px;font-size:13px;font-weight:600}.ev a{display:inline-block;background:#f3f3f0;padding:6px 10px;margin:0 4px 4px 0}.q{background:var(--ink);color:#fff;padding:24px;margin:20px 0}.q blockquote{font:600 28px/1.15 var(--sans);letter-spacing:-.03em}.q figcaption{font-size:13px;font-weight:600;margin-top:12px;color:${HUES[1]}}
.tbl{overflow-x:auto}table{border-collapse:collapse;font-size:15px}th,td{text-align:left;padding:8px 12px 8px 0;border-bottom:1.5px solid var(--ink);vertical-align:top}
.under h3{font-size:20px}.rows li{padding:8px 0;border-top:1.5px solid var(--ink);display:flex;justify-content:space-between;gap:16px}.rows li::before{display:none}.txt .rows li{padding-left:0}.rows a{font-weight:500}.rows span{font-size:13px;font-weight:600;white-space:nowrap}
@media(max-width:1100px){.shelf{grid-template-columns:repeat(2,1fr)}.shelf section.w3{grid-column:auto}.top{grid-template-columns:1fr}.top h1,.hero h1{font-size:44px}.hd nav{display:none}.pb{grid-template-columns:1fr}.steps{position:static}}
@media(max-width:600px){.shelf,.lib{grid-template-columns:1fr}.shelf section.w2,.shelf section.w3{grid-column:auto}.shelf section{min-height:0}.hd .find{width:44px;padding:0;justify-content:center}.hd .find span{display:none}.lib{grid-template-columns:1fr 1fr}.q blockquote{font-size:20px}.txt h2{font-size:28px}.txt h3{font-size:20px}.rows li{flex-direction:column;gap:0}.hero h1{margin-top:28px}}`;
  const hd = `<header class="hd"><a class="wm" href="c-home.html">abcodex</a><nav><a href="#">Playbooks</a><a href="#">Patterns</a><a href="#">Operators</a><a href="#">Today</a></nav><label class="find">${glass}<span>Search the codex</span></label><a class="key" href="#">${moon}</a></header>`;
  const ft = `<footer class="ft"><a href="#">About</a><a href="#">RSS</a><a href="#">llms.txt</a><a href="#">GitHub</a></footer>`;
  out("c-home.html", page("C · Shelf", css, `${hd}<main><div class="top"><h1>What are you working on this week?</h1><a class="day" href="#"><small>New today · ${dateLong(today.date)}</small><b>${e(today.title)}</b><p>${todayCards.length} new cards from ${[...new Set(todayCards.map(c => c.operator))].join(" and ")}</p></a></div>
<div class="shelf">${groups.map((g, i) => `<section style="background:${HUES[i]}" class="${g.plays.length > 3 ? "w2" : ""}${i === 12 ? " w3" : ""}"><h2>${g.label}</h2><ul>${g.plays.map(p => `<li><a href="c-play.html">${e(p.title)}<span>${meta(p)}</span></a></li>`).join("")}</ul></section>`).join("")}</div>
<div class="lib"><a href="#"><b>${n(C.cards)}</b><span>insights, each with its source</span></a><a href="#"><b>${C.ops}</b><span>operators who said them</span></a><a href="#"><b>${C.pats}</b><span>patterns where they agree</span></a><a href="#"><b>${C.cons}</b><span>places they disagree</span></a></div></main>${ft}`));
  out("c-play.html", page("C · Shelf · playbook", css, `${hd}<main><header class="hero"><small>Position the product</small><h1>${e(P.title)}</h1><p><span>${P.steps} steps</span><span>${P.cards} cards</span><span>${P.ops} operators</span><a href="#">Listen</a><a href="#">Share</a></p></header>
<div class="pb"><nav class="steps"><b>The steps</b><ol>${stepNames.map(([i, t]) => `<li><i>${i}</i><a href="#step-${i.padStart(2, "0")}">${e(t)}</a></li>`).join("")}</ol></nav><article class="txt"><div class="intro">${intro}</div>${rest}${under()}</article></div></main>${ft}`));
}

/* ───────────── D · Front page: the returning reader first. Today leads; the plays run down the side. ───────────── */
{
  const css = `${face("Literata", "literata.woff2", "font-weight:200 900;")}${face("Literata", "literata-i.woff2", "font-weight:200 900;font-style:italic;")}${face("Instrument Sans", "instrument-sans.woff2", "font-weight:400 700;")}
:root{--paper:#fbf9f4;--ink:#1a1a18;--soft:#6a675f;--rule:#d9d5ca;--accent:#b3261e;--serif:Literata,Georgia,serif;--sans:"Instrument Sans",system-ui,sans-serif;--page:min(1280px,100% - 48px)}
body{font:400 17px/1.6 var(--serif);color:var(--ink);background:var(--paper)}a{text-decoration:none}
.mast{width:var(--page);margin:0 auto;text-align:center;padding:28px 0 0}.mast .wm{font:700 72px/1 var(--serif);letter-spacing:-.03em}.mast p{font:500 13px/1.4 var(--sans);color:var(--soft);margin-top:10px}
.bar{width:var(--page);margin:16px auto 0;border-top:3px double var(--ink);border-bottom:1px solid var(--ink);display:flex;align-items:center;gap:22px;height:48px;font:500 15px var(--sans)}.bar .find{margin-left:auto;color:var(--soft);display:flex;gap:8px;align-items:center;height:44px}.bar .key{width:44px;height:44px;display:grid;place-items:center}
main{width:var(--page);margin:0 auto}
.front{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:40px;padding:32px 0}.front>div{padding-right:40px;border-right:1px solid var(--rule)}
.k{font:600 13px/1.4 var(--sans);color:var(--accent);margin-bottom:10px}.front h1{font:600 60px/1.02 var(--serif);letter-spacing:-.025em;margin-bottom:16px}.deck{font-size:20px;line-height:1.45;color:var(--soft);margin-bottom:24px}
.briefs{display:grid;grid-template-columns:1fr 1fr;gap:0 32px;border-top:1px solid var(--ink)}.briefs a{padding:16px 0;border-bottom:1px solid var(--rule)}.briefs b{display:block;font:600 22px/1.2 var(--serif);letter-spacing:-.01em;margin-bottom:6px}.briefs span{font:500 13px var(--sans);color:var(--soft)}
.run h2{font:600 28px/1.1 var(--serif);border-bottom:1px solid var(--ink);padding-bottom:10px;margin-bottom:4px}.run h3{font:600 13px/1.4 var(--sans);color:var(--accent);margin:16px 0 2px}.run li a{display:block;padding:5px 0;font-size:16px;line-height:1.35}
.split{display:grid;grid-template-columns:1fr 1fr;gap:32px;border-top:3px double var(--ink);padding:24px 0 0;margin-top:40px}.split h2{font:600 28px/1.1 var(--serif);margin-bottom:10px}.split li a{display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-top:1px solid var(--rule);line-height:1.35}.split span{font:500 13px var(--sans);color:var(--soft);white-space:nowrap}
.ft{width:var(--page);margin:0 auto;border-top:1px solid var(--ink);padding:16px 0 48px;font:500 13px var(--sans);color:var(--soft);display:flex;gap:20px;flex-wrap:wrap}
.art{max-width:720px;margin:0 auto;padding:40px 0 80px}.art header{text-align:center;margin-bottom:32px}.art h1{font:600 56px/1.04 var(--serif);letter-spacing:-.025em;margin:8px 0 16px}.by{font:500 13px var(--sans);color:var(--soft);display:flex;gap:16px;justify-content:center;flex-wrap:wrap;align-items:center}.by a{height:44px;display:inline-flex;align-items:center;color:var(--ink);border-bottom:1px solid var(--ink)}
.txt .intro p:first-child::first-letter{font:700 76px/.8 var(--serif);float:left;padding:8px 10px 0 0}.txt p,.txt ul,.txt ol{margin:0 0 16px}.txt li{position:relative;padding-left:22px;margin-bottom:6px}.txt ul li::before{content:"•";position:absolute;left:4px}.txt ol{counter-reset:o}.txt ol li::before{counter-increment:o;content:counter(o) ".";position:absolute;left:0}
.txt h2{font:600 13px/1.4 var(--sans);color:var(--accent);margin:48px 0 14px;padding-top:14px;border-top:3px double var(--ink)}.txt h3{font:600 28px/1.15 var(--serif);letter-spacing:-.01em;margin:36px 0 12px}.txt h3 .n{color:var(--accent);margin-right:10px}.txt h3 .n::after{content:"."}
.ev{display:block;font:500 13px/1.4 var(--sans);color:var(--soft);margin-top:6px}.ev a{margin-right:12px;border-bottom:1px solid var(--rule)}.q{margin:28px -48px;text-align:center}.q blockquote{font:500 italic 30px/1.25 var(--serif)}.q figcaption{font:500 13px var(--sans);color:var(--soft);margin-top:10px}
.tbl{overflow-x:auto}table{border-collapse:collapse;font:400 15px/1.45 var(--sans)}th,td{text-align:left;padding:8px 12px 8px 0;border-bottom:1px solid var(--rule);vertical-align:top}
.contents{font:500 15px/1.4 var(--sans);columns:2;column-gap:32px;border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);padding:14px 0;margin-bottom:28px}.contents li{padding:3px 0}.contents i{font-style:normal;color:var(--accent);margin-right:8px}
.under h3{font:600 20px/1.2 var(--serif)}.rows li{padding:8px 0;border-top:1px solid var(--rule);display:flex;justify-content:space-between;gap:16px}.rows li::before{display:none}.txt .rows li{padding-left:0}.rows span{font:500 13px var(--sans);color:var(--soft);white-space:nowrap}
@media(max-width:900px){.front,.split{grid-template-columns:1fr}.front>div{border:0;padding:0}.front h1,.art h1{font-size:36px}.mast .wm{font-size:44px}.briefs{grid-template-columns:1fr}.bar{overflow:hidden;gap:14px}.bar .find span{display:none}.q{margin:24px 0}.q blockquote{font-size:22px}.contents{columns:1}.rows li,.split li a{flex-direction:column;gap:0}}`;
  const wk = new Date(today.date + "T00:00:00Z").toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });
  const mast = `<div class="mast"><a class="wm" href="d-home.html">abcodex</a><p>${wk}, ${dateLong(today.date)} · ${n(C.cards)} insights from ${C.ops} operators, each with its source</p></div><nav class="bar"><a href="#">Playbooks</a><a href="#">Patterns</a><a href="#">Operators</a><a href="#">Today</a><span class="find">${glass}<span>Search</span></span><a class="key" href="#">${moon}</a></nav>`;
  const ft = `<footer class="ft"><a href="#">About</a><a href="#">RSS</a><a href="#">llms.txt</a><a href="#">GitHub</a></footer>`;
  const topPats = [...I.patterns].sort((a, b) => (+b.convergence_count || 0) - (+a.convergence_count || 0)).slice(0, 6);
  out("d-home.html", page("D · Front page", css, `${mast}<main><div class="front"><div><p class="k">New today</p><h1>${e(today.title)}</h1><p class="deck">${e(today.summary)}</p>
<div class="briefs">${todayCards.map(c => `<a href="#"><b>${e(c.title)}</b><span>${e(c.operator)} · ${e(c.source_type || "")}</span></a>`).join("")}</div><div class="split"><section><h2>Where operators agree</h2><ul>${topPats.map(p => `<li><a href="#">${e(p.title)}<span>${p.convergence_count} operators</span></a></li>`).join("")}</ul></section>
<section><h2>Where they disagree</h2><ul>${I.contradictions.slice(0, 6).map(c => `<li><a href="#">${e(c.title)}</a></li>`).join("")}</ul></section></div></div>
<aside class="run"><h2>Run a play</h2>${groups.map(g => `<h3>${g.label}</h3><ul>${g.plays.slice(0, 2).map(p => `<li><a href="d-play.html">${e(p.title)}</a></li>`).join("")}</ul>`).join("")}</aside></div>
</main>${ft}`));
  out("d-play.html", page("D · Front page · playbook", css, `${mast}<main><article class="art"><header><p class="k">Playbook · Position the product</p><h1>${e(P.title)}</h1><p class="by"><span>${P.steps} steps, built on ${P.cards} cards from ${P.ops} operators</span><a href="#">Listen</a><a href="#">Share</a></p></header>
<div class="txt"><div class="intro">${intro}</div><ol class="contents">${stepNames.map(([i, t]) => `<li><i>${i}</i><a href="#step-${i.padStart(2, "0")}">${e(t)}</a></li>`).join("")}</ol>${rest}${under()}</div></article></main>${ft}`));
}
