#!/usr/bin/env node
// build-static.mjs: writes every page of the site into docs/ as plain HTML.
//
// One template (page()), one stylesheet (docs/style.css), one script (docs/app.js).
// Every page reads with scripts off and carries its own title, description, canonical
// address, share picture and Schema.org graph, so crawlers and AI agents get the whole text.
//
//   /                      contents: jobs, their playbooks, what landed today
//   /play/<id>/            playbook (+ /play/<slug>/ alias)      /playbooks/
//   /pat/<id>/  /con/<id>/ pattern, contradiction                /patterns/
//   /ins/<id>/             insight card
//   /o/<slug>/             operator                              /operators/
//   /d/<domain>/           domain
//   /today/<date>/         one day                               /today/
//   /search/ (/browse/)    search and filters                    /about/  /404.html
//
// Run after build-index.mjs so INDEX.json is current. Design rules: design/BRIEF.md.

import { readFile, writeFile, mkdir, copyFile, readdir } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, escapeHtml, escapeAttr, parseFrontmatter, mdToHtml, splitVisuals, injectBeforeNthStep, makeLinker, liftRefs, opSlug } from "./site-lib.mjs";

const ROOT = join(fileURLToPath(import.meta.url), "..", "..");
const LIB = join(ROOT, "insight-library");
const DOCS = join(ROOT, "docs");
const PERSON_KESAVA_ID = "https://iamkesava.com/#kesava";
const ORG_CODEX_ID = SITE_URL + "/#org";
const ORG = { "@type": "Organization", "@id": ORG_CODEX_ID, "name": "abcodex", "url": SITE_URL, "founder": { "@id": PERSON_KESAVA_ID } };
const ORG_FULL = { ...ORG, "logo": { "@type": "ImageObject", "url": `${SITE_URL}/og.png` } };
const crumbsLd = (...items) => ({ "@type": "BreadcrumbList", "itemListElement": [["abcodex", "/"], ...items].map(([name, path], i) => ({ "@type": "ListItem", "position": i + 1, "name": name, "item": SITE_URL + path })) });

// JTBD H1 + lede per domain. Falls back to "operator insights tagged X" so
// new domains don't ship as blank slates. Keep these short; they front the
// page above the index, and they read in voice search.
const DOMAIN_TITLES = {
  "pmm": "Position B2B products so the buyer self-selects",
  "gtm": "Build a go-to-market that doesn't leak in the funnel",
  "marketing": "Move the market, not just the dashboard",
  "ai-native": "Build for an AI-native operating model",
  "leadership": "Lead operators who actually shipped things",
  "growth-demand": "Generate demand the sales team can close",
  "strategy": "Make the choice that matters, then defend it",
  "product": "Ship the thing the buyer pulls out of your hand",
  "content": "Write so the right people self-identify",
  "founder-craft": "Build the company most founders skip",
  "growth": "Run growth like a system, not a stunt",
  "engineering": "Engineer for the system that actually runs",
  "sales": "Sell the way the buyer already wants to buy",
  "hiring": "Hire operators who change the slope",
  "sales-cs": "Move buyers from no-decision to expansion",
  "design": "Design so the function is obvious",
  "founder-operator": "Operate as the founder, not the manager",
  "research-discovery": "Find the problem before you sell the answer",
  "design-ux": "Design UX that earns the next click",
  "seo": "Earn pages worth ranking, in the AI-search era",
  "customer-success": "Make first-value the cheapest part of the loop",
  "aeo": "Get cited by AI search, not crawled-and-skipped",
  "content-strategy": "Plan content as a system, not a calendar",
  "research": "Research that changes the decision",
  "marketing-ops": "Wire marketing so attribution is honest",
  "strategy-bets": "Place fewer bets, fund the ones that pay back",
  "ai-ops": "Operate AI systems that actually learn",
  "ai-product": "Ship AI products people return to on Tuesday",
  "ai-tools": "Build AI tools operators reach for first",
  "ai-gtm": "Sell into a buyer who already used ChatGPT",
  "ai-engineering": "Engineer the AI system, not the prompt",
};
const DOMAIN_LEDES = {
  "pmm": "Positioning, narrative, launch, sales enablement, win/loss. Insights from named operators who ran the play and shipped the artifact.",
  "gtm": "Funnel mechanics, ICP, segmentation, sales motion, attribution. From operators who built the GTM, not the deck about it.",
  "ai-native": "How operating changes when the agent is on the team. Verification loops, evals, AI-mediated workflows, agent infrastructure.",
  "marketing": "Demand creation, brand, content, performance. Tactics that survived contact with a real budget.",
  "leadership": "Decision-making, hiring, scaling, the calls that compound. Operators who led teams that shipped.",
  "growth-demand": "Acquisition, activation, retention, expansion. Demand-gen, lifecycle, growth loops, paid + organic.",
  "strategy": "Where to play, how to win, what to refuse. Operator-grade strategy, not consultant abstractions.",
  "product": "Discovery, prototyping, scope, taste, prioritization. From PMs who shipped products people actually use.",
  "content": "Headlines, structure, voice, distribution. Writing operators use to move attention and pipeline.",
  "founder-craft": "Hard parts founders don't talk about: cofounders, hiring, cash, narrative, when to push.",
  "growth": "Loops, levers, channel economics. The systems that compound, not the campaign that spiked.",
  "engineering": "Architecture, AI codegen, evals, agents, infra. From engineers who shipped at scale.",
  "sales": "Discovery, qualification, negotiation, multi-thread. From sellers who closed real revenue.",
  "hiring": "How to source, screen, sequence, and decide. Hiring as the highest-leverage operator move.",
  "sales-cs": "Bridge between sales and CS: handoffs, expansion, retention, churn signals.",
  "design": "Information design, interaction, type, accessibility. Design that earns the click.",
  "founder-operator": "Founders as operators: what changes once you're the one paying salaries.",
  "research-discovery": "Customer interviews, JTBD, demand-side analysis, problem framing.",
  "design-ux": "UX systems, mobile, accessibility, micro-interactions, motion. From designers who shipped products.",
  "seo": "On-page, technical, content, links. SEO in the AI-search era, from operators who run real sites.",
  "customer-success": "Onboarding, activation, expansion, churn. CS as a growth function.",
  "aeo": "Answer-engine optimization: structured data, schema, llms.txt, .well-known surfaces. Designed for AI search.",
  "content-strategy": "Content as a system: taxonomy, surface, refresh cadence, internal linking.",
  "research": "User research, market research, AI research. From operators using research to ship.",
  "marketing-ops": "Attribution, lead routing, lifecycle automation, data plumbing.",
  "strategy-bets": "Portfolio bets, prioritization, kill criteria. Where to invest, what to defund.",
  "ai-ops": "Running AI in production: monitoring, evals, drift, cost, fallbacks.",
  "ai-product": "Building AI features and products: prompts, UX, evals, latency, trust.",
  "ai-tools": "Tools operators reach for: codegen, agents, copilots, research, ops.",
  "ai-gtm": "Selling into AI-aware buyers: positioning, ROI framing, anti-slop signals.",
  "ai-engineering": "Engineering AI systems: retrieval, evals, agents, observability, safety.",
};


// ── small helpers ──
const e = escapeHtml;
const n = x => Number(x).toLocaleString("en-US");
const plural = (c, w) => `${n(c)} ${w}${Number(c) === 1 ? "" : "s"}`;
const dateLong = d => /^\d{4}-\d\d-\d\d$/.test(d || "") ? new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : (d || "undated");
const arr = v => Array.isArray(v) ? v : v ? [v] : [];
const strip = md => md.replace(/\*\*/g, "").replace(/\*([^*]+)\*/g, "$1").replace(/`[^`]+`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };

// The jobs a reader arrives with, in the order a product marketer meets them. Each maps to
// folders under insight-library/playbooks/. A folder not named here lands under "More plays".
const PROBLEMS = [
  ["Know the buyer", ["jtbd"]], ["Position the product", ["positioning"]], ["Say it clearly", ["messaging", "narrative"]],
  ["Price it", ["pricing"]], ["Launch it", ["launch"]], ["Get found in AI search", ["aeo"]], ["Write copy that converts", ["copywriting"]],
  ["Beat the alternative", ["competitive"]], ["Help sales sell", ["sales-discovery", "sales-enablement"]], ["Prove it worked", ["measurement"]],
  ["Work with AI agents", ["ai-native-gtm"]], ["Design the page and the docs", ["design"]], ["Decide well", ["decision-quality"]],
];
const problemOf = folder => (PROBLEMS.find(([, f]) => f.includes(folder)) || ["More plays"])[0];

// ── the one template ──
const GLASS = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.2-1.5 1.5-4.2-4.3A7.5 7.5 0 1 1 10.5 3zm0 2.2a5.3 5.3 0 1 0 0 10.6 5.3 5.3 0 0 0 0-10.6z"/></svg>`;
const MOON = `<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>`;
const SUN = `<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm-1-6h2v4h-2zm0 18h2v4h-2zM1 11h4v2H1zm18 0h4v2h-4zM5.6 4.2l2.8 2.8L7 8.4 4.200 5.600zm11.400 11.400 2.800 2.800-1.400 1.400-2.800-2.800zM7 15.600 8.400 17l-2.800 2.800-1.400-1.400zM18.400 4.200l1.400 1.400L17 8.400 15.600 7z"/></svg>`;
const NAV = [["playbooks", "Playbooks"], ["patterns", "Patterns"], ["operators", "Operators"], ["today", "Today"]];
const DESC = "Playbooks for product marketing and go-to-market, with the evidence under every step: named operators, their words, the source.";

function page({ title, description, canonical, jsonLd, body, ogImage, ogType = "article", cur, visual, noindex }){
  const full = title ? `${e(title)} · abcodex` : "abcodex · a builder's codex";
  const desc = e(description || DESC), og = ogImage || `${SITE_URL}/og.png`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${full}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${escapeAttr(canonical)}">
<meta name="robots" content="${noindex ? "noindex,follow" : "index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1"}">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme:light)">
<meta name="theme-color" content="#0f1211" media="(prefers-color-scheme:dark)">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${full}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${escapeAttr(canonical)}">
<meta property="og:image" content="${escapeAttr(og)}">
<meta property="og:site_name" content="a builder's codex">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${full}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${escapeAttr(og)}">
<link rel="alternate" type="application/rss+xml" title="abcodex · what landed" href="${SITE_URL}/rss.xml">
<link rel="service-doc" href="${SITE_URL}/llms.txt">
<link rel="api-catalog" href="${SITE_URL}/.well-known/api-catalog">
<link rel="describedby" href="${SITE_URL}/.well-known/agent-permissions.json">
<link rel="me" href="https://github.com/k3sava">
<link rel="me" href="https://www.linkedin.com/in/k3sava">
<link rel="me" href="https://iamkesava.com/">
<link rel="author" href="https://iamkesava.com/">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%2314171a'/%3E%3Ccircle cx='8' cy='8' r='3' fill='%2362d08c'/%3E%3C/svg%3E">
<link rel="preload" href="/assets/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/instrument-serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?v=${VERSION}">${visual ? `\n<link rel="stylesheet" href="/assets/css/pb-visuals.css?v=${VERSION}">` : ""}
<script>try{document.documentElement.dataset.theme=localStorage.getItem("codex-theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")}catch(e){}</script>
<script src="/app.js?v=${VERSION}" defer></script>${visual ? `\n<script src="/assets/js/pb-visuals.js?v=${VERSION}" defer></script>` : ""}
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>` : ""}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="hd">
<a class="wm" href="/" aria-label="abcodex, contents">abcodex</a>
<nav aria-label="Primary">${NAV.map(([p, l]) => `<a href="/${p}/"${cur === p ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
<form class="find" action="/search/" role="search">${GLASS}<input id="q" name="q" type="search" placeholder="Search the codex" aria-label="Search the codex" autocomplete="off" spellcheck="false"><kbd aria-hidden="true">/</kbd></form>
<button class="key" id="theme" type="button" aria-label="Dark mode">${MOON}${SUN}</button>
</header>
${cur === "search" ? "" : `<section id="r" hidden aria-label="Search results"></section>\n`}<main id="main" tabindex="-1">
${body}
</main>
<footer class="ft">
<a href="/about/">About</a><a href="/search/">Search</a><a href="/rss.xml">RSS</a><a href="/llms.txt">llms.txt</a><a href="/sitemap.xml">Sitemap</a><a href="/insight-library/INDEX.json">INDEX.json</a><a href="https://github.com/k3sava/abcodex" rel="noopener">GitHub</a>
<span>Made by <a href="https://iamkesava.com" rel="noopener author">Kesava</a> · <a href="https://apps.iamkesava.com/">apps</a> · <a href="https://tools.iamkesava.com/">tools</a> · <a href="https://toys.iamkesava.com/">toys</a> · v${VERSION}</span>
</footer>
</body>
</html>
`;
}

// Page parts shared by every reading page.
const crumb = (...items) => `<p class="crumb">${items.map(([l, h]) => h ? `<a href="${h}">${e(l)}</a>` : e(l)).join(" / ")}</p>`;
const KEYS = `<button type="button" data-do="listen" aria-pressed="false" title="Read this page aloud (l)">Listen</button><button type="button" data-do="share" title="Share this page (s)">Share</button>`;
const head = ({ h1, lead = "", by = "", facts = [], keys = KEYS }) => {
  const f = facts.filter(Boolean).map(x => `<span>${x}</span>`).join("");
  return `<header class="ph"><h1>${e(h1)}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}${by ? `<p class="by">${by}</p>` : ""}${f || keys ? `<div class="facts">${f}${keys}${keys ? `<span id="say" role="status"></span>` : ""}</div>` : ""}</header>`;
};
const cols = (side, text, cls = "", pre = "") => `<div class="cols">${side || "<div></div>"}${pre ? `<div class="txt pre">${pre}</div>` : ""}<article class="txt${cls ? " " + cls : ""}">${text}</article></div>`;
const dl = pairs => `<aside class="side"><dl>${pairs.filter(p => p && p[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></aside>`;
const rows = items => items.length ? `<ul class="rows">${items.join("")}</ul>` : "";
const group = (label, items) => items.length ? `<h4>${label}</h4>${rows(items)}` : "";
const domainLinks = ds => arr(ds).map(d => `<a href="/d/${d}/">${e(d)}</a>`).join(", ");

// Operator quotes in a playbook: quote, "· who, where, when", then the card it comes from.
const quotes = html => html.replace(/<blockquote>\s*((?:<p>(?:(?!<\/p>)[\s\S])*<\/p>\s*)+?)<p>· ((?:(?!<\/p>)[\s\S])+)<\/p>\s*(?:<p class="ev-only"><a class="x" href="([^"]+)">(?:(?!<\/a>)[\s\S])*<\/a><\/p>\s*)?<\/blockquote>/g,
  (m, q, who, href) => `<figure class="q"><blockquote>${q.trim()}</blockquote><figcaption>${href ? `<a href="${href}">${who}</a>` : who}</figcaption></figure>`);

const VERSION = (() => { const d = new Date(); return `${d.getUTCFullYear()}.${d.getUTCMonth() + 1}.${d.getUTCDate()}`; })();

async function ensureDir(p){ await mkdir(p, { recursive: true }); }
async function loadVisual(id){ const p = join(ROOT, "assets/visuals", id, "animated.html"); return existsSync(p) ? await readFile(p, "utf8") : ""; }
async function copySocialOg(id){
  const src = join(ROOT, "assets/visuals", id, "social.png");
  if (!existsSync(src)) return null;
  const dest = join(DOCS, "og", "play", `${id}.png`);
  await ensureDir(dirname(dest)); await copyFile(src, dest);
  return `${SITE_URL}/og/play/${id}.png`;
}
async function copyVisualImages(id){
  const dir = join(ROOT, "assets/visuals", id);
  let entries; try { entries = await readdir(dir); } catch { return; }
  const imgs = entries.filter(f => /\.(png|jpg|webp|svg)$/.test(f) && f !== "social.png");
  if (!imgs.length) return;
  const destDir = join(DOCS, "assets", "visuals", id);
  await ensureDir(destDir);
  for (const f of imgs) await copyFile(join(dir, f), join(destDir, f));
}

async function main(){
  const INDEX = JSON.parse(await readFile(join(LIB, "INDEX.json"), "utf8"));
  const link = makeLinker(INDEX);
  let count = 0;
  const write = async (path, opts) => { const out = join(DOCS, path); await ensureDir(dirname(out)); await writeFile(out, typeof opts === "string" ? opts : page(opts)); count++; };
  const bodyOf = async rec => {
    const { fm, body } = parseFrontmatter(await readFile(join(LIB, rec.path), "utf8"));
    const md = body.replace(/^#\s+[^\n]+\n+/, "");
    return { fm, md, html: quotes(liftRefs(link(mdToHtml(md)))) };
  };

  // ── lookups ──
  const cardById = new Map(INDEX.insights.map(x => [x.id, x]));
  const opBySlug = new Map(INDEX.operators.map(o => [o.slug, o]));
  const patById = new Map(INDEX.patterns.map(p => [p.id, p]));
  const conById = new Map((INDEX.contradictions || []).map(c => [c.id, c]));
  const push = (map, k, v) => { if (!map.has(k)) map.set(k, []); map.get(k).push(v); };
  const opsOf = c => [...new Set([c.operator, ...(c.co_operators || [])].map(opSlug).filter(Boolean))];
  const patternsForCard = new Map(), playbooksForCard = new Map(), cardsForOperator = new Map(), patternsForOperator = new Map(), playbooksForOperator = new Map(), playbooksForPattern = new Map();
  for (const p of INDEX.patterns) for (const cid of (p.uses_cards || [])) push(patternsForCard, cid, p);
  for (const pb of INDEX.playbooks) for (const cid of (pb.uses_cards || [])) push(playbooksForCard, cid, pb);
  for (const ins of INDEX.insights) for (const s of opsOf(ins)) push(cardsForOperator, s, ins);
  for (const p of INDEX.patterns) for (const s of new Set((p.uses_cards || []).map(id => cardById.get(id)).filter(Boolean).flatMap(opsOf))) push(patternsForOperator, s, p);

  // playbooks: read each once (steps, the patterns and contradictions it stands on)
  const plays = [];
  for (const p of (INDEX.playbooks || [])){
    if (!p.id || !existsSync(join(LIB, p.path))) continue;
    const b = await bodyOf(p);
    const steps = [...b.md.matchAll(/^###\s+(\d+)\.\s+(.+?)\s*$/gm)].map(m => ({ num: +m[1], name: strip(m[2]) }));
    const folder = p.path.split("/")[1];
    const ops = new Set((p.uses_cards || []).map(id => cardById.get(id)).filter(Boolean).flatMap(opsOf));
    for (const name of arr(b.fm.originating_operators)) ops.add(opSlug(name));
    for (const s of ops) push(playbooksForOperator, s, p);
    const pl = { ...p, ...b, steps, folder, problem: problemOf(folder), cards: (p.uses_cards || []).map(id => cardById.get(id)).filter(Boolean),
      pats: arr(b.fm.uses_patterns).map(id => patById.get(id)).filter(Boolean), cons: arr(b.fm.uses_contradictions).map(id => conById.get(id)).filter(Boolean), opCount: arr(b.fm.originating_operators).length };
    for (const pt of pl.pats) push(playbooksForPattern, pt.id, pl);
    plays.push(pl);
  }
  const playMeta = p => [p.steps.length && plural(p.steps.length, "step"), plural(p.cards.length, "card")].filter(Boolean).join(" · ");

  // ── rows ──
  const rowIns = c => `<li data-title="${e((c.title || c.id).toLowerCase())}" data-date="${e(c.source_date || "")}" data-tier="${e(c.tier || "C")}"><a href="/ins/${c.id}/">${e(c.title || c.id)}</a><span>${e([c.operator, (c.source_date || "").slice(0, 4), c.tier && "tier " + c.tier].filter(Boolean).join(" · "))}</span></li>`;
  const rowPat = p => `<li><a href="/pat/${p.id}/">${e(p.title || p.id)}</a><span>${p.convergence_count ? plural(p.convergence_count, "operator") : "pattern"}</span></li>`;
  const rowCon = c => `<li><a href="/con/${c.id}/">${e(c.title || c.id)}</a><span>both sides</span></li>`;
  const rowPlay = p => `<li><a href="/play/${p.id}/">${e(p.title || p.id)}</a><span>${playMeta(p) || "playbook"}</span></li>`;
  const rowOp = o => `<li><a href="/o/${o.slug}/">${e(o.name || o.slug)}</a><span>${plural((cardsForOperator.get(o.slug) || []).length, "card")}</span></li>`;
  const rowDay = d => `<li><a href="/today/${d.date}/">${e(d.title || "release")}</a><span>${e(dateLong(d.date))}${(d.insights_added || []).length ? ` · ${plural(d.insights_added.length, "card")}` : ""}</span></li>`;
  const playRec = id => plays.find(p => p.id === id);

  const groupsOfPlays = [...PROBLEMS.map(([label]) => label), "More plays"].map(label => ({ label, plays: plays.filter(p => p.problem === label) })).filter(g => g.plays.length);
  const toc = `<ol class="toc">${groupsOfPlays.map((g, i) => `<li><h2><i>${String(i + 1).padStart(2, "0")}</i>${g.label}</h2><ol>${g.plays.map(p => `<li><a href="/play/${p.id}/">${e(p.title)}</a><span>${playMeta(p)}</span></li>`).join("")}</ol></li>`).join("")}</ol>`;
  const daily = [...(INDEX.daily || [])].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const C = { cards: INDEX.insights.length, ops: INDEX.operators.length, pats: INDEX.patterns.length, cons: (INDEX.contradictions || []).length, plays: plays.length,
    tierA: INDEX.insights.filter(c => c.tier === "A").length, domains: new Set(INDEX.insights.flatMap(c => c.domain || [])).size };

  // ── home ──
  {
    const t = daily[0], tc = t ? (t.insights_added || []).map(id => cardById.get(id)).filter(Boolean) : [];
    const ld = JSON.parse(readFileSync(join(ROOT, "scripts/site-home-ld.json"), "utf8"));
    ld["@graph"].push({ "@type": "ItemList", "name": "Playbooks", "numberOfItems": plays.length, "itemListElement": plays.map((p, i) => ({ "@type": "ListItem", "position": i + 1, "url": `${SITE_URL}/play/${p.id}/`, "name": p.title })) });
    await write("index.html", {
      title: "", canonical: `${SITE_URL}/`, ogType: "website", jsonLd: ld,
      body: `<script>(function(){var h=location.hash;if(h.indexOf("#/")==0&&h.length>2){var s=h.slice(2).split("#")[0].split("/"),m={browse:"search",timeline:"search",flash:"search",map:"patterns"};location.replace("/"+(m[s[0]]||s[0])+"/"+(s[1]?s[1]+"/":""))}})()</script>
<section class="hero"><h1>What are you working on this week?</h1><p class="lead">Pick the job. You get the play, step by step, and under each step the evidence: a named operator, their words, the source.</p></section>
${toc}
${t ? `<section class="new"><h2>New today<small>${dateLong(t.date)}</small></h2><div><h3><a href="/today/${t.date}/">${e(t.title || "What landed")}</a></h3>${t.summary ? `<p>${e(t.summary)}</p>` : ""}${rows(tc.map(rowIns))}</div></section>` : ""}
<p class="lib">Under the plays: <a href="/search/?k=i">${n(C.cards)} insights</a> from <a href="/operators/">${n(C.ops)} operators</a>, <a href="/patterns/">${C.pats} patterns</a> where they agree and <a href="/patterns/#contradictions">${C.cons} places</a> where they do not.</p>`,
    });
  }

  // ── playbooks ──
  for (const p of plays){
    const visualHtml = await loadVisual(p.id);
    const socialOgUrl = await copySocialOg(p.id);
    await copyVisualImages(p.id);
    const [v1, v2, v3, v4] = splitVisuals(visualHtml);
    let html = p.html;
    const after = (id, ins) => { const re = new RegExp(`(<h2 [^>]*id="${id}"[^>]*>[^<]*</h2>)`); if (!re.test(html)) return false; html = html.replace(re, `$1${ins}`); return true; };
    if (v1 && !after("how-to-use", v1) && !after("steps", v1)){ const i = html.indexOf("<h2 "); html = i < 0 ? html + v1 : html.slice(0, i) + v1 + html.slice(i); }
    if (v2){ let k = 0; html = html.replace(/<h3 id="step-\d+"/g, m => ++k === 6 ? v2 + m : m); }
    if (v3 || v4) after("compare-honestly", [v3, v4].filter(Boolean).join("\n"));
    const lines = p.md.split("\n");
    const introText = strip(lines.slice(0, lines.findIndex(l => /^#+\s/.test(l)) >>> 0).filter(l => l.trim()).slice(0, 3).join(" ")).slice(0, 400);
    // HowTo steps for the schema: numbered H3s, else H2 sections
    const steps = [];
    for (let i = 0; i < lines.length; i++){
      const m = lines[i].match(/^###\s+(\d+)\.\s+(.+?)\s*$/); if (!m) continue;
      const buf = [];
      for (let j = i + 1; j < lines.length && buf.length < 3; j++){ if (/^#+/.test(lines[j]) || /^---+$/.test(lines[j].trim())) break; if (/^[>|]/.test(lines[j]) || /^[-*]\s/.test(lines[j])) continue; if (lines[j].trim()) buf.push(lines[j].trim()); }
      steps.push({ "@type": "HowToStep", "position": +m[1], "name": strip(m[2]), "text": strip(buf.join(" ")).slice(0, 500) || strip(m[2]), "url": `${SITE_URL}/play/${p.id}/#step-${String(+m[1]).padStart(2, "0")}` });
    }
    const h2s = [...html.matchAll(/<h2 id="([^"]+)">((?:(?!<\/h2>)[\s\S])*)<\/h2>/g)].map(m => ({ id: m[1], name: m[2].replace(/<[^>]+>/g, "") }));
    if (!steps.length) for (const h of h2s) if (!/^(references|sources|links|see also)$/i.test(h.name)) steps.push({ "@type": "HowToStep", "position": steps.length + 1, "name": h.name, "text": h.name, "url": `${SITE_URL}/play/${p.id}/#${h.id}` });
    // the side list: sections, with the numbered steps under the section that holds them
    const sideItems = [...html.matchAll(/<h2 id="([^"]+)">((?:(?!<\/h2>)[\s\S])*)<\/h2>|<h3 id="(step-(\d+))"><span class="n">\d+<\/span>((?:(?!<\/h3>)[\s\S])*)<\/h3>/g)]
      .map(m => m[1] ? `<li><a href="#${m[1]}">${m[2].replace(/<[^>]+>/g, "")}</a></li>` : `<li><a href="#${m[3]}"><i>${+m[4]}</i>${m[5].replace(/<[^>]+>/g, "").split(". ")[0].replace(/\.$/, "")}</a></li>`);
    const under = (p.pats.length || p.cons.length || p.cards.length)
      ? `<h2 id="evidence">The evidence under this play</h2>${group("Where operators agree", p.pats.map(rowPat))}${group("Where they disagree", p.cons.map(rowCon))}${group("The cards, each with its source", p.cards.map(rowIns))}` : "";
    if (under) sideItems.push(`<li><a href="#evidence">The evidence</a></li>`);
    const side = sideItems.length >= 3 ? `<nav class="side" aria-label="In this playbook"><b>${p.steps.length ? "The steps" : "In this play"}</b><ol>${sideItems.join("")}</ol></nav>` : "";
    const opNames = [...new Set(arr(p.fm.originating_operators).map(s => (opBySlug.get(opSlug(s)) || {}).name || s).concat(p.cards.map(c => c.operator).filter(Boolean)))];
    await write(`play/${p.id}/index.html`, {
      title: p.title, cur: "playbooks", visual: !!visualHtml,
      description: introText ? `${p.title}: ${introText.slice(0, 155)}` : `Playbook: ${p.title}. ${opNames.slice(0, 4).join(", ")}.`,
      canonical: `${SITE_URL}/play/${p.id}/`, ogImage: socialOgUrl || `${SITE_URL}/og/play/${p.id}.svg`,
      jsonLd: { "@context": "https://schema.org", "@graph": [
        { "@type": "HowTo", "name": p.title, "description": introText || `Playbook built on operator insights from ${opNames.slice(0, 6).join(", ")}.`, "url": `${SITE_URL}/play/${p.id}/`, ...(steps.length ? { "step": steps } : {}), "publisher": ORG },
        crumbsLd(["playbooks", "/playbooks/"], [p.title, `/play/${p.id}/`]),
        ...(p.cards.length ? [{ "@type": "ItemList", "name": "Insights this playbook builds on", "itemListElement": p.cards.map((c, i) => ({ "@type": "ListItem", "position": i + 1, "url": `${SITE_URL}/ins/${c.id}/`, "name": c.title || c.id })) }] : []),
        { "@type": "WebPage", "@id": `${SITE_URL}/play/${p.id}/#webpage`, "url": `${SITE_URL}/play/${p.id}/`, "name": p.title, "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", "article h3", ".q blockquote"] }, "isPartOf": { "@id": ORG_CODEX_ID } },
      ] },
      body: `${crumb(["Playbooks", "/playbooks/"], [p.problem])}${head({ h1: p.title, facts: [p.steps.length && plural(p.steps.length, "step"), `<a href="#evidence">${plural(p.cards.length, "card")}</a>`, p.opCount && plural(p.opCount, "operator")] })}${(() => { const k = html.indexOf("<h2 "); return k > 0 && side ? cols(side, html.slice(k) + under, "play", html.slice(0, k)) : cols(side, html + under, "play"); })()}`,
    });
    if (p.id.startsWith("pb_")){
      const canonical = `${SITE_URL}/play/${p.id}/`;
      await write(`play/${p.id.replace(/^pb_/, "")}/index.html`, redirect(p.title, canonical, `/play/${p.id}/`));
    }
  }

  // ── insight cards ──
  for (const i of INDEX.insights){
    if (!existsSync(join(LIB, i.path))) continue;
    const b = await bodyOf(i);
    const opName = i.operator || "unknown", slug = opSlug(opName), url = `${SITE_URL}/ins/${i.id}/`;
    const html = b.html.replace(/(<h2 id="claim">Claim<\/h2>\s*)<p>/, '$1<p class="claim">');
    const co = (i.co_operators || []).map(c => `<a href="/o/${opSlug(c)}/">${e(c)}</a>`).join(", ");
    const src = i.source_url ? `<a href="${escapeAttr(i.source_url)}" rel="external nofollow noopener">${e(i.source_title || host(i.source_url))}</a>` : e(i.source_title || "");
    const minutes = Math.max(1, Math.round(b.md.trim().split(/\s+/).length / 225));
    const cite = `${opName}${(i.co_operators || []).length ? " with " + i.co_operators.join(", ") : ""}, "${i.source_title || i.title}," ${i.source_url || ""}, ${i.source_date || "n.d."}. ${url}`;
    const sibs = [...(cardsForOperator.get(slug) || [])].sort((a, c) => (c.source_date || "").localeCompare(a.source_date || "") || a.id.localeCompare(c.id));
    const at = sibs.findIndex(c => c.id === i.id), prev = sibs[at - 1], next = sibs[at + 1];
    const related = arr(i.related).map(id => cardById.get(id)).filter(c => c && c.id !== i.id).slice(0, 6);
    const connects = [group("Playbooks that use this card", (playbooksForCard.get(i.id) || []).map(p => playRec(p.id)).filter(Boolean).slice(0, 6).map(rowPlay)),
      group("Patterns it belongs to", (patternsForCard.get(i.id) || []).slice(0, 6).map(rowPat)), group("Related cards", related.map(rowIns)),
      group(`More from ${e(opName)}`, sibs.filter(c => c.id !== i.id && !related.includes(c)).slice(0, 6).map(rowIns))].join("");
    const faq = [];
    for (const sec of ["Mechanism", "Conditions", "Evidence", "Signals", "Counter-evidence"]){
      const m = b.md.match(new RegExp(`(^|\\n)##\\s+${sec}\\s*\\n([\\s\\S]+?)(?=\\n##\\s+|$)`));
      const answer = m ? strip(m[2].trim().replace(/^[-*]\s+/gm, "")).replace(/\s+/g, " ").slice(0, 1200) : "";
      if (answer.length > 40) faq.push({ "@type": "Question", "name": sec, "acceptedAnswer": { "@type": "Answer", "text": answer } });
    }
    await write(`ins/${i.id}/index.html`, {
      title: i.title || i.id, cur: "operators",
      description: `${opName}: "${i.title}" (${i.source_type || "source"}, ${i.source_date || "undated"}).`,
      canonical: url, ogImage: `${SITE_URL}/og/ins/${i.id}.svg`,
      jsonLd: { "@context": "https://schema.org", "@graph": [
        { "@type": "Article", "@id": `${url}#article`, "headline": i.title || i.id, "datePublished": i.source_date || undefined, "dateModified": i.captured_date || i.source_date || undefined,
          "author": [{ "@type": "Person", "@id": `${SITE_URL}/o/${slug}/#person`, "name": opName, "url": `${SITE_URL}/o/${slug}/`, ...(i.operator_role ? { "jobTitle": i.operator_role } : {}) },
            ...(i.co_operators || []).map(c => ({ "@type": "Person", "@id": `${SITE_URL}/o/${opSlug(c)}/#person`, "name": c, "url": `${SITE_URL}/o/${opSlug(c)}/` }))],
          ...(i.source_url ? { "isBasedOn": { "@type": "CreativeWork", "url": i.source_url, ...(i.source_title ? { "name": i.source_title } : {}), ...(i.source_type ? { "encodingFormat": i.source_type } : {}), ...(i.source_date ? { "datePublished": i.source_date } : {}) } } : {}),
          "publisher": { "@id": ORG_CODEX_ID }, "url": url, "mainEntityOfPage": url, "keywords": (i.domain || []).join(", "), "license": "https://opensource.org/licenses/MIT",
          "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".claim"] }, ...(i.tier ? { "additionalType": `${SITE_URL}/tier/${i.tier}` } : {}) },
        ORG_FULL, crumbsLd(["operators", "/operators/"], [opName, `/o/${slug}/`], [i.title || i.id, `/ins/${i.id}/`]),
        ...(faq.length ? [{ "@type": "FAQPage", "mainEntity": faq }] : []),
      ] },
      body: `${crumb(["Operators", "/operators/"], [opName, `/o/${slug}/`])}${head({ h1: i.title || i.id,
        by: `<a href="/o/${slug}/">${e(opName)}</a>${co ? ` with ${co}` : ""}${i.operator_role ? `, ${e(i.operator_role)}` : ""}`,
        facts: [`${minutes} min read`],
        keys: `${KEYS}<button type="button" data-do="cite" data-cite="${e(cite)}" title="Copy a citation (c)">Copy citation</button><button type="button" data-do="md" data-md="/insight-library/${e(i.path)}" title="Copy this card as markdown (m)">Copy markdown</button>${i.source_url ? `<a href="${escapeAttr(i.source_url)}" rel="external nofollow noopener">Original source</a>` : ""}<a href="https://raw.githubusercontent.com/k3sava/abcodex/main/insight-library/${e(i.path)}" rel="noopener">Raw file</a>` })}${cols(
        dl([["Source", src], ["Published", `${e(dateLong(i.source_date))}${i.source_type ? `, ${e(i.source_type)}` : ""}`], ["Tier", e(i.tier || "C")], ["Domains", domainLinks(i.domain)], ["Lifecycle", e(arr(i.lifecycle).join(", "))]]),
        `${html}${connects ? `<h2 id="connects">Where this connects</h2>${connects}` : ""}${prev || next ? `<nav class="pn" aria-label="More from ${e(opName)}">${prev ? `<a rel="prev" href="/ins/${prev.id}/"><small>Newer from ${e(opName)} (k)</small>${e(prev.title)}</a>` : ""}${next ? `<a rel="next" href="/ins/${next.id}/"><small>Older from ${e(opName)} (j)</small>${e(next.title)}</a>` : ""}</nav>` : ""}`, "card")}`,
    });
  }

  // ── operators ──
  for (const op of INDEX.operators){
    if (!existsSync(join(LIB, op.path))) continue;
    const b = await bodyOf(op), name = op.name || op.slug, url = `${SITE_URL}/o/${op.slug}/`;
    const cards = [...(cardsForOperator.get(op.slug) || [])].sort((a, c) => (a.tier || "C").localeCompare(c.tier || "C") || (c.source_date || "").localeCompare(a.source_date || ""));
    const ext = op.external && typeof op.external === "object" ? Object.entries(op.external).filter(([, v]) => typeof v === "string" && /^https?:\/\//.test(v)) : [];
    const doms = [...new Set(cards.flatMap(c => c.domain || []))].slice(0, 8);
    const sorter = cards.length > 2 ? `<div class="flt"><div class="sel" role="group" aria-label="Sort insights" data-sorts="#opc"><button type="button" data-by="tier" aria-pressed="true">Tier</button><button type="button" data-by="date" data-desc aria-pressed="false">Newest</button><button type="button" data-by="title" aria-pressed="false">A to Z</button></div></div>` : "";
    await write(`o/${op.slug}/index.html`, {
      title: name, cur: "operators", description: `${name} on abcodex. Operator profile, insights, primary sources.`, canonical: url, ogImage: `${SITE_URL}/og/o/${op.slug}.svg`,
      jsonLd: { "@context": "https://schema.org", "@graph": [
        { "@type": "Person", "@id": `${url}#person`, "name": name, "url": url, ...(arr(op.roles).length ? { "description": arr(op.roles).join("; ") } : {}), ...(ext.length ? { "sameAs": ext.map(x => x[1]) } : {}), "mainEntityOfPage": url },
        crumbsLd(["operators", "/operators/"], [name, `/o/${op.slug}/`]) ] },
      body: `${crumb(["Operators", "/operators/"])}${head({ h1: name, lead: e(arr(op.roles).join("; ")), facts: [plural(cards.length, "insight")] })}${cols(
        dl([["Elsewhere", ext.map(([k, v]) => `<a href="${escapeAttr(v)}" rel="external nofollow noopener">${e(k)}</a>`).join(", ")], ["Domains", domainLinks(doms)], ["First captured", e(dateLong(op.captured_first))]]),
        `${cards.length ? b.html.replace(/<h2[^>]*>(?:Cards|Insights)<\/h2>(?:(?!<h2)[\s\S])*/, "") : b.html}${cards.length ? `<h2 id="insights">${plural(cards.length, "insight")}</h2>${sorter}<ul class="rows" id="opc">${cards.map(c => rowIns({ ...c, operator: "" })).join("")}</ul>` : ""}${group("Patterns this operator is part of", (patternsForOperator.get(op.slug) || []).slice(0, 12).map(rowPat))}${group("Playbooks that use their cards", (playbooksForOperator.get(op.slug) || []).map(p => playRec(p.id)).filter(Boolean).slice(0, 12).map(rowPlay))}`, "sm")}`,
    });
  }

  // ── patterns ──
  for (const p of INDEX.patterns){
    if (!p.id || !existsSync(join(LIB, p.path))) continue;
    const b = await bodyOf(p), url = `${SITE_URL}/pat/${p.id}/`;
    const cards = (p.uses_cards || []).map(id => cardById.get(id)).filter(Boolean);
    const ops = [...new Set(cards.flatMap(opsOf))].map(s => opBySlug.get(s)).filter(Boolean).slice(0, 12);
    const pbs = [...new Set([...(playbooksForPattern.get(p.id) || []), ...cards.flatMap(c => (playbooksForCard.get(c.id) || []).map(x => playRec(x.id)).filter(Boolean))])].slice(0, 6);
    await write(`pat/${p.id}/index.html`, {
      title: p.title || p.id, cur: "patterns", description: `Synthesis pattern: ${p.title || p.id}. Where ${cards.length} operators converge on the same idea from different angles.`, canonical: url, ogImage: `${SITE_URL}/og/pat/${p.id}.svg`,
      jsonLd: { "@context": "https://schema.org", "@graph": [
        { "@type": "Article", "headline": p.title || p.id, "url": url, "mainEntityOfPage": url, ...(p.captured_date ? { "datePublished": p.captured_date } : {}), ...(p.last_updated ? { "dateModified": p.last_updated } : {}), "keywords": (p.domains || []).join(", "), "license": "https://opensource.org/licenses/MIT", "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", "article p:first-of-type"] }, "publisher": ORG },
        crumbsLd(["patterns", "/patterns/"], [p.title || p.id, `/pat/${p.id}/`]),
        ...(cards.length ? [{ "@type": "ItemList", "name": `Cards in pattern: ${p.title || p.id}`, "numberOfItems": cards.length, "itemListElement": cards.map((c, i) => ({ "@type": "ListItem", "position": i + 1, "url": `${SITE_URL}/ins/${c.id}/`, "name": c.title || c.id })) }] : []) ] },
      body: `${crumb(["Patterns", "/patterns/"])}${head({ h1: p.title || p.id, facts: [p.convergence_count && `${plural(p.convergence_count, "operator")} agree`, plural(cards.length, "card")] })}${cols(
        dl([["Tier", e(p.tier || "")], ["Domains", domainLinks(p.domains)], ["Captured", p.captured_date && e(dateLong(p.captured_date))], ["Updated", p.last_updated && e(dateLong(p.last_updated))]]),
        `${b.html}<h2 id="inside">Inside this pattern</h2>${group("Playbooks that stand on it", pbs.map(rowPlay))}${group("The cards", cards.map(rowIns))}${group("The operators", ops.map(rowOp))}`, "sm")}`,
    });
  }

  // ── contradictions ──
  for (const c of (INDEX.contradictions || [])){
    if (!c.id || !existsSync(join(LIB, c.path))) continue;
    const b = await bodyOf(c), url = `${SITE_URL}/con/${c.id}/`;
    const ids = new Set([...arr(c.uses_cards), ...arr(c.side_a_cards), ...arr(c.side_b_cards), ...[...b.md.matchAll(/`(ins_[^`]+)`/g)].map(m => m[1])]);
    const cards = [...ids].map(id => cardById.get(id)).filter(Boolean);
    const pbs = plays.filter(p => p.cons.some(x => x.id === c.id));
    await write(`con/${c.id}/index.html`, {
      title: c.title || c.id, cur: "patterns", description: `Contradiction: ${c.title || c.id}. Where operators disagree on the same question.`, canonical: url,
      jsonLd: { "@context": "https://schema.org", "@graph": [
        { "@type": "Article", "headline": c.title || c.id, "url": url, "mainEntityOfPage": url, ...(c.captured_date ? { "datePublished": c.captured_date } : {}), "license": "https://opensource.org/licenses/MIT", "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", "article p:first-of-type"] }, "publisher": ORG },
        crumbsLd(["patterns", "/patterns/"], [c.title || c.id, `/con/${c.id}/`]) ] },
      body: `${crumb(["Patterns", "/patterns/"], ["Where operators disagree", "/patterns/#contradictions"])}${head({ h1: c.title || c.id, facts: ["Both sides, and the conditions that decide", cards.length && plural(cards.length, "card")] })}${cols(
        dl([["Captured", c.captured_date && e(dateLong(c.captured_date))], ["Domains", domainLinks(c.domains)]]),
        `${b.html}${cards.length || pbs.length ? `<h2 id="inside">Where the disagreement lives</h2>${group("Playbooks that weigh it", pbs.map(rowPlay))}${group("Cards on both sides", cards.map(rowIns))}` : ""}`, "sm")}`,
    });
  }

  // ── days ──
  const counts = d => [["insights_added", "card"], ["operators_added", "operator"], ["patterns_added", "pattern"], ["playbooks_added", "playbook"]].map(([k, w]) => (d[k] || []).length ? `${plural(d[k].length, w)} added` : "").filter(Boolean);
  const dayText = async d => {
    const b = await bodyOf(d), cards = (d.insights_added || []).map(id => cardById.get(id)).filter(Boolean);
    return `${d.summary ? `<p>${e(d.summary)}</p>` : ""}${b.html}${group("Cards added", cards.map(rowIns))}${group("Sources read", arr(d.sources).filter(s => /^https?:/.test(s)).map(s => `<li><a href="${escapeAttr(s)}" rel="external nofollow noopener">${e(host(s))}</a><span>${e(s.replace(/^https?:\/\/[^/]+/, "").slice(0, 60))}</span></li>`))}`;
  };
  const daySide = d => dl([["Date", e(dateLong(d.date))], ["Added", counts(d).map(c => c.replace(" added", "")).join("<br>")], ["Feed", `<a href="/rss.xml">RSS</a>`]]);
  for (const [k, d] of daily.entries()){
    if (!existsSync(join(LIB, d.path))) continue;
    const newer = daily[k - 1], older = daily[k + 1];
    await write(`today/${d.date}/index.html`, {
      title: `${d.title || "release"} (${d.date})`, cur: "today", description: d.summary || `Release notes for ${d.date}.`, canonical: `${SITE_URL}/today/${d.date}/`,
      jsonLd: { "@context": "https://schema.org", "@type": "Article", "headline": d.title || `release ${d.date}`, "datePublished": d.date, "url": `${SITE_URL}/today/${d.date}/`, "publisher": ORG },
      body: `${crumb(["Today", "/today/"])}${head({ h1: d.title || `Release ${d.date}`, facts: [e(dateLong(d.date))] })}${cols(daySide(d), `${await dayText(d)}<nav class="pn" aria-label="Other days">${newer ? `<a rel="prev" href="/today/${newer.date}/"><small>${e(dateLong(newer.date))} (k)</small>${e(newer.title || "release")}</a>` : ""}${older ? `<a rel="next" href="/today/${older.date}/"><small>${e(dateLong(older.date))} (j)</small>${e(older.title || "release")}</a>` : ""}</nav>`, "sm")}`,
    });
  }

  // ── list pages ──
  const list = (path, { title, h1, lead, description, body, facts = [], cls = "sm", side = "" }) => write(`${path}/index.html`, {
    title, cur: path, description, canonical: `${SITE_URL}/${path}/`,
    jsonLd: { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", "name": title, "url": `${SITE_URL}/${path}/`, "publisher": ORG }, crumbsLd([path, `/${path}/`])] },
    body: `${head({ h1, lead, facts, keys: "" })}${body}`,
  });
  await list("playbooks", { title: "Run the play the operators ran · playbooks", h1: "Run the play the operators ran", lead: `${plays.length} playbooks, sorted by the job you have. Each one is a set of steps, and under each step the operators and sources it stands on.`,
    description: `${plays.length} methodology playbooks in abcodex, grouped by the job to be done. Each carries named operators, step-by-step workflow, and HowTo schema.`, body: toc.replace('class="toc"', 'class="toc" style="border-top:0"') + `<div style="height:var(--s8)"></div>` });
  {
    const pats = [...INDEX.patterns].filter(p => p.id).sort((a, b) => (b.convergence_count || 0) - (a.convergence_count || 0) || (a.title || a.id).localeCompare(b.title || b.id));
    const byDom = new Map(); for (const p of pats) push(byDom, (p.domains && p.domains[0]) || "other", p);
    const groups = [...byDom.entries()].sort((a, b) => b[1].length - a[1].length);
    await list("patterns", { title: "See where operators converge on the same answer · patterns", h1: "See where operators agree, and where they do not",
      lead: `${pats.length} patterns, each one an idea that three or more operators reached from different directions. And <a href="#contradictions">${C.cons} disagreements</a>, with both sides and the conditions that decide.`,
      description: `${pats.length} cross-operator convergences in abcodex. Each pattern names the operators, the cards, and the implication.`,
      body: cols(`<nav class="side" aria-label="On this page"><b>On this page</b><ol>${groups.map(([d]) => `<li><a href="#d-${e(d)}">${e(d)}</a></li>`).join("")}<li><a href="#contradictions">Where operators disagree</a></li></ol></nav>`,
        `${groups.map(([d, items]) => `<h2 id="d-${e(d)}">${e(d)}</h2>${rows(items.map(rowPat))}`).join("")}<h2 id="contradictions">Where operators disagree</h2>${rows((INDEX.contradictions || []).filter(c => c.id).map(rowCon))}`, "sm") });
  }
  {
    const ops = [...INDEX.operators].sort((a, b) => (a.name || a.slug).localeCompare(b.name || b.slug));
    await list("operators", { title: "Learn from the people who shipped it · operators", h1: "Learn from the people who shipped it",
      lead: `${n(ops.length)} named operators. Every claim in the codex traces back to one of them and to one source.`,
      description: `Index of ${ops.length} operator profiles in abcodex. Primary-source, named-author insights across product, PMM, GTM, AI-native, design, engineering, leadership, sales, growth, research, and founder craft.`,
      body: `<div class="flt"><input id="of" type="search" placeholder="Filter by name" aria-label="Filter operators by name" autocomplete="off"><div class="sel" role="group" aria-label="Sort operators" data-sorts="#ops"><button type="button" data-by="name" aria-pressed="true">A to Z</button><button type="button" data-by="cards" data-desc aria-pressed="false">Most cards</button></div><span class="m" id="ofn" role="status">${ops.length} shown</span></div>
<ul class="az" id="ops">${ops.map(o => { const ct = (cardsForOperator.get(o.slug) || []).length; return `<li data-name="${e((o.name || o.slug).toLowerCase())}" data-cards="${ct}"><a href="/o/${o.slug}/">${e(o.name || o.slug)}</a><span>${ct || ""}</span></li>`; }).join("")}</ul><div style="height:var(--s8)"></div>` });
  }
  if (daily.length){
    const weekKey = iso => { const d = new Date(iso + "T00:00:00Z"); if (isNaN(d)) return "undated"; return new Date(d.getTime() - ((d.getUTCDay() || 7) - 1) * 86400000).toISOString().slice(0, 10); };
    const byWeek = new Map(); for (const d of daily.slice(1)) push(byWeek, weekKey(d.date), d);
    const t = daily[0];
    await list("today", { title: "See what changed in the codex this week · release log", h1: t.title || "What landed today", facts: [e(dateLong(t.date))],
      description: `${daily.length} releases in abcodex, newest first. Daily ingests, prompted batches, depth passes. RSS feed available.`,
      body: cols(daySide(t), `${await dayText(t)}<h2 id="earlier">Earlier</h2>${[...byWeek.entries()].map(([wk, items]) => `<h4>Week of ${e(dateLong(wk))}</h4>${rows(items.map(rowDay))}`).join("")}<p class="m" style="margin-top:var(--s5)">That is every day since ${e(dateLong(daily[daily.length - 1].date))}.</p>`, "sm") });
  }

  // ── domains ──
  const domains = [...new Set(INDEX.insights.flatMap(i => i.domain || []))].sort();
  for (const dom of domains){
    const cards = INDEX.insights.filter(i => (i.domain || []).includes(dom));
    const ops = new Set(cards.map(c => c.operator).filter(Boolean));
    const pats = INDEX.patterns.filter(p => p.id && (p.domains || []).includes(dom));
    const adj = new Map(); for (const c of cards) for (const od of (c.domain || [])) if (od !== dom) adj.set(od, (adj.get(od) || 0) + 1);
    const adjacent = [...adj.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
    const tierA = cards.filter(c => c.tier === "A");
    const rest = [...cards].sort((a, b) => (b.source_date || "").localeCompare(a.source_date || "")).slice(0, 60);
    const lede = DOMAIN_LEDES[dom] || `Operator insights tagged ${dom}, from ${ops.size} named operators with primary sources.`;
    await write(`d/${dom}/index.html`, {
      title: dom, cur: "", description: `${cards.length} insights from ${ops.size} operators in the ${dom} domain. Tier-A claims, synthesis patterns, adjacent domains.`,
      canonical: `${SITE_URL}/d/${dom}/`, ogImage: `${SITE_URL}/og/d/${dom}.svg`,
      jsonLd: { "@context": "https://schema.org", "@graph": [
        { "@type": "DefinedTerm", "name": dom, "inDefinedTermSet": `${SITE_URL}/`, "description": `Domain in abcodex. ${cards.length} insights from ${ops.size} operators.`, "url": `${SITE_URL}/d/${dom}/` },
        { "@type": "CollectionPage", "name": `${dom} · abcodex`, "url": `${SITE_URL}/d/${dom}/`, "about": { "@type": "DefinedTerm", "name": dom }, "publisher": ORG,
          "hasPart": cards.slice(0, 30).map(c => ({ "@type": "Article", "url": `${SITE_URL}/ins/${c.id}/`, "name": c.title || c.id, "author": { "@type": "Person", "name": c.operator || "unknown" } })) },
        crumbsLd(["search", "/search/"], [dom, `/d/${dom}/`]) ] },
      body: `${crumb(["Search", "/search/"], ["Domain"])}${head({ h1: DOMAIN_TITLES[dom] || dom, lead: e(lede), facts: [plural(cards.length, "card"), plural(ops.size, "operator"), `${n(tierA.length)} tier A`, plural(pats.length, "pattern")], keys: "" })}${cols(
        adjacent.length ? dl([["Domain", e(dom)], ["Next to it", adjacent.map(([od, ct]) => `<a href="/d/${od}/">${e(od)}</a> ${ct}`).join("<br>")]]) : "",
        `${tierA.length ? `<h2 id="strongest">Strongest claims</h2>${rows(tierA.slice(0, 6).map(rowIns))}` : ""}${pats.length ? `<h2 id="patterns">Patterns</h2>${rows(pats.map(rowPat))}` : ""}<h2 id="cards">${cards.length > 60 ? "Newest 60 of " : ""}${plural(cards.length, "insight")}</h2>${rows(rest.map(rowIns))}${cards.length > 60 ? `<p style="margin-top:var(--s5)"><a href="/search/?k=i&amp;d=${encodeURIComponent(dom)}">All ${n(cards.length)} in ${e(dom)}, with filters</a></p>` : ""}`, "sm")}`,
    });
  }

  // ── about ──
  await write("about/index.html", {
    title: "About abcodex, a builder's codex", cur: "about", canonical: `${SITE_URL}/about/`, ogImage: `${SITE_URL}/og.png`,
    description: "About abcodex, a builder's codex. A primary-source library of operator insights. Atomic claims, named operators, verifiable sources. MIT-licensed, AI-readable.",
    jsonLd: { "@context": "https://schema.org", "@graph": [
      { "@type": "AboutPage", "name": "About a builder's codex", "url": `${SITE_URL}/about/`, "publisher": { "@id": ORG_CODEX_ID }, "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".lead"] } },
      ORG_FULL, crumbsLd(["about", "/about/"]) ] },
    body: `${head({ h1: "About abcodex, a builder's codex", lead: "A library of usable insights from people who shipped something. Every idea attached to the person who said it, the place they said it, and the date." })}${cols(
      `<nav class="side" aria-label="On this page"><b>On this page</b><ol>${[["what", "What this is"], ["read", "How to read an insight"], ["do", "What you can do here"], ["keys", "Keys"], ["now", "The corpus right now"], ["discipline", "The discipline"], ["agents", "For agents and other tools"], ["license", "License"]].map(([id, l]) => `<li><a href="#${id}">${l}</a></li>`).join("")}</ol></nav>`,
      `<h2 id="what">What this is, in one paragraph</h2>
<p>You are learning a craft. Product marketing. Growth. Design. Building with AI. The smart move is to read what people who have done it think. The problem is the good thinking is scattered across podcasts, posts, talks, books, and threads. By the time you find a useful idea, you have forgotten where it came from, who said it, and whether it was even theirs. So you cannot go back to verify it. You cannot cite it cleanly. You cannot tell when an idea has been re-said by ten different people (a real signal) versus invented by one (a hot take).</p>
<p>This codex fixes that. Every insight is one idea from one named person, with a primary source URL and a date. We add three things the source usually skips. Why it works (mechanism). When it applies (conditions). When it fails (counter-evidence). So you can use it, not just read it.</p>
<h2 id="read">How to read an insight</h2>
<p>Every insight has the same shape. <strong>Claim</strong> states the idea in one sentence. <strong>Mechanism</strong> explains why it works. The underlying causal model. <strong>Conditions</strong> says when it applies and when it doesn't. <strong>Evidence</strong> is the operator's quote or example, with the source. <strong>Signals</strong> are the things you'd see in your own work if it's working. <strong>Counter-evidence</strong> is where it fails or who disagrees. <strong>Cross-references</strong> link to related insights.</p>
<p>If you only have a minute, read the Claim and skip the rest. If you're considering acting on the idea, read Conditions. If you want to know whether to trust it, read Evidence and Counter-evidence.</p>
<h2 id="do">What you can do here</h2>
<ul>
<li><strong>Run the play</strong>. Start from <a href="/">the job you have</a>. Each <a href="/playbooks/">playbook</a> is a set of steps you can run on Monday, with the evidence beside each step.</li>
<li><strong>Search</strong>. Press / from anywhere and type a phrase, an operator's name, or a domain. Results take the place of the page. <a href="/search/">Search</a> also filters by kind, tier and domain.</li>
<li><strong>Find agreement and disagreement</strong>. The <a href="/patterns/">patterns</a> page lists ideas where three or more operators independently agree, and the places they do not.</li>
<li><strong>Cite it</strong>. Every insight has copy citation, copy markdown, and the original source link.</li>
</ul>
<h2 id="keys">Keys</h2>
<div class="tbl"><table><thead><tr><th>Key</th><th>What it does</th></tr></thead><tbody>
<tr><td>/</td><td>Search. Up and down move through results, Enter opens one, Esc clears.</td></tr>
<tr><td>d</td><td>Light or dark.</td></tr>
<tr><td>l</td><td>Listen to the page, or stop. [ and ] change the speed.</td></tr>
<tr><td>s</td><td>Share the page.</td></tr>
<tr><td>c, m</td><td>On an insight: copy the citation, copy the card as markdown.</td></tr>
<tr><td>j, k</td><td>On an insight or a day: the next and the previous one.</td></tr>
<tr><td>g then h, p, a, o, t, b</td><td>Go to contents, playbooks, patterns, operators, today, search.</td></tr>
<tr><td>?</td><td>This list.</td></tr>
</tbody></table></div>
<h2 id="now">The corpus right now</h2>
<ul>
<li><strong>${n(C.cards)}</strong> insights across <strong>${C.domains}</strong> domains</li>
<li><strong>${n(C.ops)}</strong> operator profiles</li>
<li><strong>${C.pats}</strong> synthesis patterns (three or more operator convergences)</li>
<li><strong>${C.cons}</strong> documented contradictions (where operators disagree)</li>
<li><strong>${C.plays}</strong> methodology playbooks</li>
<li><strong>${C.tierA}</strong> Tier A claims (the highest-confidence, best-attributed)</li>
</ul>
<h2 id="discipline">The discipline</h2>
<p>Every claim traces to its primary source. Nothing is paraphrased without attribution. Nothing is invented. If we are not sure of a date, we say "unknown" rather than guess. Where operators disagree, we document the disagreement as a contradiction. Where multiple operators converge, we document the convergence as a synthesis pattern. The codex is opinionated about epistemics so you don't have to be.</p>
<h2 id="agents">For agents and other tools</h2>
<p>The corpus is built to be readable by AI search engines and other automated tools. <a href="/insight-library/INDEX.json">INDEX.json</a> is the canonical machine-readable index. Every record carries id, path, operator, source_url, source_date, domain, lifecycle, and tier. <a href="/llms.txt">llms.txt</a> documents the structure. <a href="/.well-known/agent-permissions.json">agent-permissions.json</a> declares the licensing terms (MIT, attribution required).</p>
<p>Every page is plain HTML at a fixed address, for example <code>abcodex.iamkesava.com/ins/&lt;id&gt;/</code>, with full content plus Schema.org structured data, so crawlers and AI search agents can read it without executing JavaScript.</p>
<h2 id="license">License</h2>
<p>Source on <a href="https://github.com/k3sava/abcodex" rel="noopener">GitHub</a>. Released MIT. Raw sources retain their original copyright. The codex archives short excerpts under fair use, always with attribution and a link to the canonical source.</p>`, "sm")}`,
  });

  // ── search, and its old name ──
  await write("search/index.html", {
    title: "Search the codex", cur: "search", canonical: `${SITE_URL}/search/`, ogType: "website",
    description: `Search ${n(C.cards)} insights, ${n(C.ops)} operators, ${C.pats} patterns and ${C.plays} playbooks. Filter by kind, tier and domain.`,
    jsonLd: { "@context": "https://schema.org", "@graph": [{ "@type": "SearchResultsPage", "name": "Search the codex", "url": `${SITE_URL}/search/`, "publisher": ORG }, crumbsLd(["search", "/search/"])] },
    body: `<section id="r" data-page aria-label="Search results"><h1 style="padding-top:var(--s6)">Search the codex</h1><noscript><p class="lead" style="margin-top:var(--s4)">Search needs scripts. Without them, every record is still one link away: <a href="/playbooks/">playbooks</a>, <a href="/patterns/">patterns</a>, <a href="/operators/">operators</a>, <a href="/today/">days</a>.</p></noscript></section>`,
  });
  await write("browse/index.html", redirect("Search the codex", `${SITE_URL}/search/`, "/search/"));

  // ── not found ──
  await write("404.html", {
    title: "Not found", noindex: true, canonical: `${SITE_URL}/`, description: "That page is not in the codex. Search for it, or start from the contents.",
    body: `${head({ h1: "That page is not in the codex.", lead: `It may be an old link, a typo, or an insight that was renamed. Press / and search for it, or start from <a href="/">the contents</a>.`, keys: "" })}<div style="padding:var(--s6) 0 var(--s8)">${rows([`<li><a href="/playbooks/">Playbooks</a><span>${plays.length}</span></li>`, `<li><a href="/patterns/">Patterns and disagreements</a><span>${C.pats + C.cons}</span></li>`, `<li><a href="/operators/">Operators</a><span>${n(C.ops)}</span></li>`, `<li><a href="/today/">Today</a><span>${e(dateLong((daily[0] || {}).date))}</span></li>`, `<li><a href="/search/">Search</a><span>${n(C.cards)} insights</span></li>`])}</div>`,
  });

  await ensureDir(join(DOCS, "assets", "css")); await ensureDir(join(DOCS, "assets", "js"));
  await copyFile(join(ROOT, "assets/css/pb-visuals.css"), join(DOCS, "assets/css/pb-visuals.css"));
  await copyFile(join(ROOT, "assets/js/pb-visuals.js"), join(DOCS, "assets/js/pb-visuals.js"));
  console.log(`build-static: emitted ${count} static HTML files under docs/`);
}

// A same-origin forward for an old or short address; search engines read it as a 301.
function redirect(title, canonical, path){
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${e(title)} · abcodex</title><link rel="canonical" href="${canonical}"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0; url=${path}"><meta property="og:url" content="${canonical}"><link rel="stylesheet" href="/style.css"></head><body><main><p class="lead" style="padding:var(--s7) 0">Moved to <a href="${path}">${e(title)}</a>.</p></main><script>location.replace(${JSON.stringify(path)}+location.search+location.hash)</script></body></html>
`;
}

main().catch(err => { console.error(err); process.exit(1); });
