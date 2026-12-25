#!/usr/bin/env node
// Site checks, run against a local server over the built docs/ folder.
//   python3 -m http.server 4477 --directory docs
//   PLAYWRIGHT_FROM=/path/to/a/package.json node scripts/check-site.mjs [part ...]
// Parts: sitemap matrix webkit links controls keys search weight  (default: all)
// Prints one line per finding and a JSON summary at the end; exit 1 on any fault.
import { createRequire } from "node:module";
import { readFile, mkdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = join(ROOT, "docs");
const BASE = process.env.BASE || "http://127.0.0.1:4477";
const LIVE = "https://abcodex.iamkesava.com";
const OUT = process.env.OUT || join(ROOT, "design/_scratch/checks");
const pw = createRequire(process.env.PLAYWRIGHT_FROM || import.meta.url)("playwright");
const parts = process.argv.slice(2);
const on = p => !parts.length || parts.includes(p);
const sum = {}, faults = [];
const fault = (part, msg) => { faults.push(`${part}: ${msg}`); console.log("FAULT", part, msg); };

const INDEX = JSON.parse(await readFile(join(ROOT, "insight-library/INDEX.json"), "utf8"));
const first = (dir, want) => want && existsSync(join(DOCS, dir, want)) ? want : null;
const PAGES = {
  home: "/", playbooks: "/playbooks/", playbook: "/play/pb_positioning-document/", "playbook-visual": "/play/pb_aeo-relevance-engineering/",
  patterns: "/patterns/", pattern: `/pat/${INDEX.patterns.find(p => p.id).id}/`, contradiction: `/con/${(INDEX.contradictions || []).find(p => p.id).id}/`,
  operators: "/operators/", operator: "/o/dan-shipper/", card: "/ins/ins_10-80-10-ai-workflow/",
  today: "/today/", day: `/today/${first("today", INDEX.daily?.[0]?.date) || "2026-12-25"}/`, domain: "/d/pricing/",
  about: "/about/", search: "/search/?q=pricing", "404": "/404.html",
};
const fileFor = path => { let p = decodeURIComponent(path.split(/[?#]/)[0]); if (p.endsWith("/")) p += "index.html"; return join(DOCS, p); };
const isFile = async p => { try { const s = await stat(p); return s.isFile() || (s.isDirectory() && existsSync(join(p, "index.html"))); } catch { return false; } };

// ── every address in the sitemap (built, and the one live today) is a file in docs/ ──
if (on("sitemap")){
  const locs = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  const built = locs(await readFile(join(DOCS, "sitemap.xml"), "utf8"));
  let missing = 0;
  for (const p of built) if (!await isFile(fileFor(p))) { missing++; fault("sitemap", `built sitemap address has no file: ${p}`); }
  sum.sitemap = { built: built.length, builtMissing: missing };
  try {
    const live = locs(await (await fetch(`${LIVE}/sitemap.xml`)).text()); let gone = [];
    for (const p of live) if (!await isFile(fileFor(p))) gone.push(p);
    sum.sitemap.live = live.length; sum.sitemap.liveMissing = gone.length; sum.sitemap.liveMissingList = gone.slice(0, 20);
    for (const p of gone) fault("sitemap", `address live today has no file in the new build: ${p}`);
  } catch (e) { sum.sitemap.live = "not fetched: " + e.message; }
  for (const f of ["rss.xml", "sitemap.xml", "llms.txt", "robots.txt", "CNAME", "search-index.json", "s.json", "insight-library/INDEX.json", ".well-known/agent-permissions.json"])
    if (!existsSync(join(DOCS, f))) fault("sitemap", `fixed file missing: ${f}`);
}

const SCALE = [13, 15, 17, 20, 24, 30, 36, 44, 56, 72];
const audit = () => {
  const vw = innerWidth, out = { overflow: document.documentElement.scrollWidth - vw, clipped: [], sizes: {}, upper: 0, mono: 0 };
  for (const el of document.body.querySelectorAll("*")){
    if (el.closest(".pbv,[class*=pbv],svg,script,style,noscript")) continue;
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!own) continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const cs = getComputedStyle(el); if (cs.visibility === "hidden") continue;
    const tag = el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : "");
    if (r.right > vw + 1 || r.left < -1) { let p = el, scroll = false; while ((p = p.parentElement)) if (/auto|scroll/.test(getComputedStyle(p).overflowX)) scroll = true; if (!scroll) out.clipped.push(tag + " off-screen"); }
    if (/hidden|clip/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1 && cs.textOverflow !== "ellipsis") out.clipped.push(tag + " cut");
    const fs = Math.round(parseFloat(cs.fontSize) * 10) / 10; out.sizes[fs] = (out.sizes[fs] || 0) + 1;
    if (cs.textTransform === "uppercase") out.upper++;
    if (/mono|courier|menlo|consolas/i.test(cs.fontFamily) && !el.closest("code,pre,kbd")) out.mono++;
  }
  return out;
};

async function sweep(engine, name, sizes, dsf, toEnd){
  const b = await pw[engine].launch(engine === "chromium" ? { channel: "chrome" } : {});
  const res = { loads: 0, overflow: 0, clipped: 0, errors: 0, upper: 0, mono: 0, offScale: {}, shots: 0 };
  await mkdir(join(OUT, name), { recursive: true });
  for (const [w, h] of sizes) for (const theme of ["light", "dark"]){
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, colorScheme: theme });
    const p = await c.newPage(); let errs = [];
    p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && errs.push(m.text()));
    for (const [key, path] of Object.entries(PAGES)){
      errs = [];
      await p.goto(BASE + path, { waitUntil: "load" }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(key === "search" ? 500 : 120);
      if (toEnd) { await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(250); }
      const a = await p.evaluate(audit); res.loads++;
      const dark = await p.evaluate(() => { const m = getComputedStyle(document.body).backgroundColor.match(/\d+/g).map(Number); return m[0] + m[1] + m[2] < 200; });
      if (dark !== (theme === "dark")) fault(name, `${key} ${w}x${h} asked for ${theme}, page is ${dark ? "dark" : "light"}`);
      if (a.overflow > 0) { res.overflow++; fault(name, `${key} ${w}x${h} ${theme} scrolls sideways by ${a.overflow}px`); }
      if (a.clipped.length) { res.clipped += a.clipped.length; fault(name, `${key} ${w}x${h} ${theme} clipped: ${[...new Set(a.clipped)].slice(0, 4).join(", ")}`); }
      if (errs.length) { res.errors += errs.length; fault(name, `${key} ${w}x${h} ${theme} console: ${errs[0]}`); }
      res.upper += a.upper; res.mono += a.mono;
      for (const s of Object.keys(a.sizes)) if (!SCALE.includes(+s)) res.offScale[s] = (res.offScale[s] || 0) + a.sizes[s];
      await p.screenshot({ path: join(OUT, name, `${key}-${w}x${h}-${theme}.jpg`), type: "jpeg", quality: 55 }); res.shots++;
    }
    await c.close();
  }
  await b.close();
  if (res.upper) fault(name, `${res.upper} uppercase text elements`);
  if (res.mono) fault(name, `${res.mono} monospace text elements outside code`);
  if (Object.keys(res.offScale).length) fault(name, `font sizes off the scale: ${JSON.stringify(res.offScale)}`);
  sum[name] = res;
}
if (on("matrix")) await sweep("chromium", "matrix", [[390, 844], [768, 1024], [1032, 1376], [1376, 1032], [1280, 800], [1440, 900]], 1, false);
if (on("webkit")) await sweep("webkit", "webkit", [[1032, 1376], [1376, 1032], [390, 844]], 2, true);

// ── links, controls, keyboard, search: one Chromium ──
if (["links", "controls", "keys", "search", "weight"].some(on)){
  const b = await pw.chromium.launch({ channel: "chrome" });
  const ctx = async (w = 1376, h = 1032) => { const c = await b.newContext({ viewport: { width: w, height: h } }); await c.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
    const p = await c.newPage(); p.errs = []; p.on("pageerror", e => p.errs.push(e.message)); p.on("console", m => m.type() === "error" && p.errs.push(m.text() + " @ " + p.url())); return { c, p }; };

  if (on("links")){
    const { c, p } = await ctx(); const seen = new Set(); const r = { clicked: 0, chromeClicks: 0, external: 0, bad: 0, errors: 0 };
    for (const [key, path] of Object.entries(PAGES)){
      await p.goto(BASE + path, { waitUntil: "load" }); if (key === "search") await p.waitForSelector("#r a");
      const links = await p.evaluate(() => [...document.querySelectorAll("a[href]")].map((a, i) => ({ i, href: a.getAttribute("href"), abs: a.href, chrome: !!a.closest("header,footer"), same: a.origin === location.origin, vis: !!a.getClientRects().length })));
      for (const l of links){
        if (!l.same) { if (!seen.has(l.abs)) { seen.add(l.abs); r.external++; if (!/^https?:\/\/[^ ]+\.[^ ]+/.test(l.abs)) { r.bad++; fault("links", `${key}: malformed outside link ${l.abs}`); } } continue; }
        if (l.href.startsWith("#")) { const ok = await p.evaluate(h => !!document.getElementById(decodeURIComponent(h.slice(1))), l.href); if (!ok) { r.bad++; fault("links", `${key}: no target for ${l.href}`); } r.clicked++; continue; }
        const dest = l.abs.split("#")[0]; if (!l.chrome && seen.has(dest)) continue; seen.add(dest);
        if (/\.(xml|json|txt|md)(\?|$)/.test(dest)) { const res = await c.request.get(dest); if (res.status() !== 200) { r.bad++; fault("links", `${key}: ${l.href} gives ${res.status()}`); } r.clicked++; continue; }
        if (!l.vis) { const res = await c.request.get(dest); if (res.status() !== 200) { r.bad++; fault("links", `${key}: ${l.href} gives ${res.status()}`); } r.clicked++; continue; }
        const [resp] = await Promise.all([p.waitForNavigation({ waitUntil: "domcontentloaded" }).catch(() => null), p.evaluate(i => document.querySelectorAll("a[href]")[i].click(), l.i)]);
        if (!resp || resp.status() !== 200) { r.bad++; fault("links", `${key}: ${l.href} gives ${resp ? resp.status() : "no page"}`); }
        const hash = l.abs.split("#")[1]; if (hash && resp && !await p.evaluate(h => !!document.getElementById(decodeURIComponent(h)), hash)) { r.bad++; fault("links", `${key}: ${l.href} has no such section`); }
        l.chrome ? r.chromeClicks++ : r.clicked++;
        await p.goto(BASE + path, { waitUntil: "domcontentloaded" }); if (key === "search") await p.waitForSelector("#r a");
      }
    }
    r.errors = p.errs.length; if (p.errs.length) fault("links", `console errors: ${[...new Set(p.errs)].slice(0, 3).join(" | ")}`);
    sum.links = r; await c.close();
  }

  if (on("controls")){
    const { c, p } = await ctx(); const r = { pages: 0, buttons: 0, fields: 0, errors: 0, themeFlips: 0 };
    for (const [key, path] of Object.entries(PAGES)){
      await p.goto(BASE + path, { waitUntil: "load" }); if (key === "search") await p.waitForSelector("#r a"); r.pages++;
      const n = await p.locator("button:visible").count();
      for (let i = 0; i < n; i++){ const bt = p.locator("button:visible").nth(i); if (!await bt.count()) break;
        const before = await p.evaluate(() => document.documentElement.dataset.theme || "");
        const id = await bt.evaluate(x => x.id || x.dataset.do || x.dataset.by || x.dataset.v || x.textContent.trim());
        await bt.click({ timeout: 3000 }).catch(e => fault("controls", `${key}: button "${id}" would not click`)); r.buttons++; await p.waitForTimeout(60);
        if (id === "theme") { const after = await p.evaluate(() => document.documentElement.dataset.theme || ""); if (after === before) fault("controls", `${key}: theme button changed nothing`); else r.themeFlips++; }
        if (id === "listen") await bt.click().catch(() => {});
      }
      for (const sel of ["#of", "select"]) { const f = p.locator(sel + ":visible"); for (let i = 0; i < await f.count(); i++){ r.fields++;
        if (sel === "select") { const o = await f.nth(i).locator("option").nth(1).getAttribute("value"); await f.nth(i).selectOption(o); }
        else { await f.nth(i).fill("dan"); await p.waitForTimeout(80); const left = await p.locator(".az li:visible").count(); if (!left || left > 40) fault("controls", `${key}: name filter left ${left} rows for "dan"`); await f.nth(i).fill(""); } } }
      if (key === "search") await p.goto(BASE + "/search/", { waitUntil: "load" }); // the filter buttons above narrowed the list; start clean
      await p.fill("#q", "pricing"); r.fields++; await p.waitForSelector("#r a", { timeout: 5000 }).catch(() => fault("controls", `${key}: header search gave no results`));
      await p.keyboard.press("Escape"); await p.waitForTimeout(60);
      if (key !== "search" && !await p.locator("main").isVisible()) fault("controls", `${key}: Esc did not bring the page back`);
    }
    r.errors = p.errs.length; if (p.errs.length) fault("controls", `console errors: ${[...new Set(p.errs)].slice(0, 3).join(" | ")}`);
    sum.controls = r; await c.close();
  }

  if (on("keys")){
    const { c, p } = await ctx(); const r = { pages: 0, stops: 0, expected: 0, noRing: 0, unreached: 0 };
    for (const [key, path] of Object.entries(PAGES)){
      await p.goto(BASE + path, { waitUntil: "load" }); if (key === "search") await p.waitForSelector("#r a"); r.pages++;
      const want = await p.evaluate(() => { const els = [...document.querySelectorAll("a[href],button,input,select,textarea,summary,[tabindex]:not([tabindex='-1'])")].filter(x => !x.disabled && x.getClientRects().length && getComputedStyle(x).visibility !== "hidden"); els.forEach((x, i) => x.dataset.tabn = i); return els.length; });
      r.expected += want; const hit = new Set();
      for (let i = 0; i < want + 5; i++){
        await p.keyboard.press("Tab");
        const f = await p.evaluate(() => { const a = document.activeElement; if (!a || a === document.body) return null; const cs = getComputedStyle(a.id === "q" ? a.closest(".find") : a);
          return { n: a.dataset.tabn, ring: cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) >= 1, what: a.tagName + " " + (a.id || a.textContent.trim().slice(0, 30)) }; });
        if (!f) break; if (f.n === undefined || hit.has(f.n)) break; hit.add(f.n); r.stops++;
        if (!f.ring) { r.noRing++; if (r.noRing < 6) fault("keys", `${key}: no focus ring on ${f.what}`); }
      }
      if (hit.size < want) { r.unreached += want - hit.size; fault("keys", `${key}: Tab reached ${hit.size} of ${want} controls`); }
    }
    // single keys
    await p.goto(BASE + "/ins/ins_10-80-10-ai-workflow/", { waitUntil: "load" });
    await p.keyboard.press("/"); if (await p.evaluate(() => document.activeElement.id) !== "q") fault("keys", "/ does not focus search"); await p.keyboard.press("Escape"); await p.evaluate(() => document.activeElement.blur());
    const t0 = await p.evaluate(() => document.documentElement.dataset.theme || ""); await p.keyboard.press("d"); if (await p.evaluate(() => document.documentElement.dataset.theme || "") === t0) fault("keys", "d does not flip the theme");
    await p.keyboard.press("c"); await p.waitForTimeout(150); const clip = await p.evaluate(() => navigator.clipboard.readText()).catch(() => ""); if (!/abcodex\.iamkesava\.com\/ins\//.test(clip)) fault("keys", "c did not put a citation on the clipboard"); r.citation = clip.slice(0, 90);
    await p.keyboard.press("m"); await p.waitForTimeout(150); const md = await p.evaluate(() => navigator.clipboard.readText()).catch(() => ""); if (!/^#|\*\*/m.test(md)) fault("keys", "m did not put markdown on the clipboard"); r.markdownChars = md.length;
    for (const [k, want] of [["p", "/playbooks/"], ["a", "/patterns/"], ["o", "/operators/"], ["t", "/today/"], ["b", "/search/"], ["h", "/"]]){
      await p.keyboard.press("g"); await Promise.all([p.waitForNavigation().catch(() => null), p.keyboard.press(k)]); if (new URL(p.url()).pathname !== want) fault("keys", `g ${k} went to ${p.url()}`); }
    await p.goto(BASE + "/ins/ins_10-80-10-ai-workflow/", { waitUntil: "load" }); await Promise.all([p.waitForNavigation().catch(() => null), p.keyboard.press("j")]); if (!/\/ins\/(?!ins_10-80-10)/.test(p.url())) fault("keys", `j went to ${p.url()}`);
    await p.keyboard.press("?"); await p.waitForTimeout(400); if (!/\/about\/#keys/.test(p.url())) fault("keys", `? went to ${p.url()}`);
    if (p.errs.length) fault("keys", `console errors: ${p.errs[0]}`); r.errors = p.errs.length;
    sum.keys = r; await c.close();
  }

  if (on("search")){
    const { c, p } = await ctx(); const r = {};
    await p.goto(BASE + "/", { waitUntil: "load" }); const t = Date.now(); await p.fill("#q", "pricing"); await p.waitForSelector("#r a"); r.firstResultsMs = Date.now() - t;
    r.pricing = await p.locator("#r a").count(); r.groups = await p.locator("#r h2, #r h3").allTextContents();
    await p.keyboard.press("ArrowDown"); const top = await p.evaluate(() => document.querySelector("#out .on a").getAttribute("href")); await Promise.all([p.waitForNavigation(), p.keyboard.press("Enter")]);
    if (new URL(p.url()).pathname !== top) fault("search", `Enter went to ${p.url()}, first result was ${top}`); r.enterOpens = top;
    await p.goto(BASE + "/search/?q=positioning&k=p", { waitUntil: "load" }); await p.waitForSelector("#r a"); r.filtered = await p.locator("#r .rows a").count();
    if (await p.locator("#r .rows a:not([href^='/play/'])").count()) fault("search", "kind filter from the address let other kinds through");
    await p.fill("#q", "zzzzqqq"); await p.waitForTimeout(300); r.emptyText = (await p.locator("#r").innerText()).split("\n").filter(Boolean).slice(0, 3).join(" / ");
    for (const [old, want] of [["/#/ins/ins_10-80-10-ai-workflow", "/ins/ins_10-80-10-ai-workflow/"], ["/#/play/pb_positioning-document", "/play/pb_positioning-document/"], ["/#/o/dan-shipper", "/o/dan-shipper/"], ["/#/pat/" + INDEX.patterns.find(x => x.id).id, PAGES.pattern], ["/#/con/" + INDEX.contradictions.find(x => x.id).id, PAGES.contradiction], ["/#/d/pricing", "/d/pricing/"], ["/#/patterns", "/patterns/"], ["/#/operators", "/operators/"], ["/#/playbooks", "/playbooks/"], ["/#/today", "/today/"], ["/#/browse", "/search/"], ["/#/map", "/patterns/"], ["/#/timeline", "/search/"], ["/#/flash", "/search/"], ["/browse/", "/search/"]]){
      await p.goto("about:blank"); await p.goto(BASE + old, { waitUntil: "load" }); await p.waitForTimeout(400); if (new URL(p.url()).pathname !== want) fault("search", `old address ${old} ended at ${p.url().replace(BASE, "")}`); }
    r.oldAddresses = 15; if (p.errs.length) fault("search", `console errors: ${p.errs[0]}`);
    sum.search = r; await c.close();
  }

  if (on("weight")){
    const measure = async (url, wait) => { const c = await b.newContext({ viewport: { width: 1376, height: 1032 } }); const p = await c.newPage(); const s = await c.newCDPSession(p); await s.send("Network.enable");
      let wire = 0, n = 0; const urls = []; s.on("Network.loadingFinished", e => { wire += e.encodedDataLength; n++; }); s.on("Network.responseReceived", e => urls.push(e.response.url));
      await p.goto(url, { waitUntil: "load" }); await p.waitForTimeout(wait);
      const t = await p.evaluate(() => { const nv = performance.getEntriesByType("navigation")[0]; const fcp = performance.getEntriesByName("first-contentful-paint")[0]; return { dcl: Math.round(nv.domContentLoadedEventEnd), load: Math.round(nv.loadEventEnd), fcp: fcp ? Math.round(fcp.startTime) : null, nodes: document.querySelectorAll("*").length }; });
      await c.close(); return { requests: n, wireBytes: wire, ...t, urls }; };
    const gz = async urls => { let raw = 0, z = 0; for (const u of urls){ const f = fileFor(new URL(u).pathname); if (existsSync(f)) { const d = await readFile(f); raw += d.length; z += /\.woff2$/.test(f) ? d.length : gzipSync(d).length; } } return { raw, gzip: z }; };
    const r = {};
    for (const [key, livePath, newPath] of [["home", "/", "/"], ["playbook", "/play/pb_positioning-document/", "/play/pb_positioning-document/"], ["card", "/ins/ins_10-80-10-ai-workflow/", "/ins/ins_10-80-10-ai-workflow/"], ["spa-card", "/#/insight/ins_10-80-10-ai-workflow", null]]){
      const before = process.env.NO_LIVE ? null : await measure(LIVE + livePath, 2500).catch(e => ({ error: e.message }));
      const after = newPath ? await measure(BASE + newPath, 800) : null; const est = after ? await gz(after.urls) : null;
      if (before) delete before.urls; if (after) delete after.urls;
      r[key] = { before, after: after && { ...after, gzipBytes: est.gzip } };
    }
    sum.weight = r;
  }
  await b.close();
}

console.log(JSON.stringify(sum, null, 1));
console.log(faults.length ? `${faults.length} fault(s)` : "no faults");
process.exit(faults.length ? 1 : 0);
