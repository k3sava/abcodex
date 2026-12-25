// abcodex: the one script. Every page reads without it; this adds search, theme, keys, listen, share and copy.
(() => {
  const D = document, root = D.documentElement, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const main = $("main"), q = $("#q"), R = $("#r"), PAGE = R && R.dataset.page != null;
  const say = t => { const e = $("#say"); if (!e) return; e.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => (e.textContent = ""), 3000); };

  // theme: the icon shows the mode a press goes to
  const th = $("#theme"), label = () => { const to = root.dataset.theme === "dark" ? "Light" : "Dark"; th.setAttribute("aria-label", to + " mode"); th.title = to + " mode (d)"; };
  const flip = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; store("codex-theme", root.dataset.theme); label(); };
  th.onclick = flip; label();

  // search: results take the place of the page; nothing floats
  const KINDS = [["p", "Playbooks", "/play/"], ["t", "Patterns", "/pat/"], ["c", "Disagreements", "/con/"], ["i", "Insights", "/ins/"], ["o", "Operators", "/o/"], ["d", "Days", "/today/"]];
  const st = { k: "", t: "", d: "", s: "", n: 50 };
  let IDX, cur = 0, built = false;
  const load = () => IDX || (IDX = fetch("/s.json").then(r => r.json()).then(j => { j.r.forEach(r => (r.h = [r[2], r[3], r[4].map(i => j.d[i]).join(" ")].map(x => (x || "").toLowerCase()))); return j; }));
  const sel = (name, opts, val) => `<div class="sel" role="group" aria-label="${name}" data-f="${name}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === val}">${l}</button>`).join("")}</div>`;
  const build = doms => {
    built = true;
    R.innerHTML = `<h1 ${PAGE ? "" : "hidden"}>Search the codex</h1><div class="flt">${sel("k", [["", "All"], ...KINDS], st.k)}${sel("t", [["", "Any tier"], ["A", "A"], ["B", "B"], ["C", "C"]], st.t)}
<label>Domain <select data-f="d" aria-label="Domain"><option value="">all</option>${doms.map((d, i) => [d, i]).sort().map(([d, i]) => `<option value="${i}">${esc(d)}</option>`).join("")}</select></label>
<label>Sort <select data-f="s" aria-label="Sort"><option value="">best match</option><option value="date">newest</option><option value="tier">tier</option></select></label></div><p class="m" role="status" id="n"></p><div id="out"></div>`;
    $$("select", R).forEach(s => (s.value = st[s.dataset.f]));
    R.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.more) { st.n += 50; return draw(); }
      const f = b.dataset.k != null ? "k" : b.parentNode.dataset.f; if (!f) return;
      st[f] = b.dataset.k != null ? b.dataset.k : b.dataset.v; st.n = 50;
      $$(`[data-f=${f}] button`, R).forEach(x => x.setAttribute("aria-pressed", x.dataset.v === st[f])); draw();
    });
    R.addEventListener("change", e => { const f = e.target.dataset.f; if (f) { st[f] = e.target.value; st.n = 50; draw(); } });
  };
  const row = (r, on) => {
    const k = KINDS.find(x => x[0] === r[0]), m = r[0] === "i" ? [r[3], (r[6] || "").slice(0, 4), r[5] && "tier " + r[5]] : r[0] === "d" ? [r[6]] : [r[3]];
    return `<li${on ? ' class="on"' : ""}><a href="${k[2]}${esc(r[1])}/">${esc(r[2])}</a><span>${esc(m.filter(Boolean).join(" · "))}</span></li>`;
  };
  async function draw() {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean), on = !!words.length || PAGE;
    if (!on) { if (R) R.hidden = true; main.hidden = false; return; }
    const j = await load(); if (!built) build(j.d);
    if (!PAGE) { main.hidden = true; R.hidden = false; }
    const hits = [];
    for (const r of j.r) {
      if ((st.k && r[0] !== st.k) || (st.t && r[5] !== st.t) || (st.d !== "" && !r[4].includes(+st.d))) continue;
      let sc = r[5] === "A" ? .5 : 0, ok = true;
      for (const w of words) { const i = r.h[0].indexOf(w), s = (i < 0 ? 0 : i === 0 || /\W/.test(r.h[0][i - 1]) ? 3 : 1) + (r.h[1].includes(w) ? 2 : 0) + (r.h[2].includes(w) ? 1 : 0); if (!s) { ok = false; break; } sc += s; }
      if (ok) hits.push([sc, r]);
    }
    const byDate = (a, b) => (b[1][6] || "").localeCompare(a[1][6] || "");
    hits.sort(st.s === "date" || (!st.s && !words.length) ? byDate : st.s === "tier" ? (a, b) => (a[1][5] || "Z").localeCompare(b[1][5] || "Z") || b[0] - a[0] : (a, b) => b[0] - a[0]);
    $("#n").textContent = hits.length ? `${hits.length.toLocaleString("en-US")} ${hits.length === 1 ? "result" : "results"}` : "Nothing matches. Try one word, or an operator's name.";
    let html = "", first = true; cur = 0;
    if (!st.k && words.length) for (const [k, name] of KINDS) {
      const g = hits.filter(h => h[1][0] === k); if (!g.length) continue; let max = k === "i" ? 8 : 5; if (g.length <= max + 2) max = g.length;
      html += `<h2>${name}</h2><ul class="rows">${g.slice(0, max).map(h => { const s = row(h[1], first); first = false; return s; }).join("")}</ul>` + (g.length > max ? `<button type="button" class="more" data-k="${k}" data-v="${k}">All ${g.length} ${name.toLowerCase()}</button>` : "");
    } else html = `<ul class="rows">${hits.slice(0, st.n).map((h, i) => row(h[1], !i && words.length)).join("")}</ul>` + (hits.length > st.n ? `<button type="button" class="more" data-more="1">Show 50 more</button>` : "");
    $("#out").innerHTML = html;
    if (PAGE) { const p = new URLSearchParams(); if (q.value) p.set("q", q.value); for (const f of "kts") if (st[f]) p.set(f, st[f]); if (st.d !== "") p.set("d", j.d[st.d]); history.replaceState(null, "", location.pathname + (p + "" ? "?" + p : "")); }
  }
  if (q) {
    q.addEventListener("input", () => { st.n = 50; draw(); });
    q.addEventListener("focus", load, { once: true });
    q.form.addEventListener("submit", e => { const a = $("#out .on a") || $("#out a"); if (a) { e.preventDefault(); location.href = a.href; } else if (PAGE) e.preventDefault(); });
    q.addEventListener("keydown", e => {
      if (e.key === "Escape") { q.value = ""; draw(); q.blur(); }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const li = $$("#out li"); if (!li.length) return; e.preventDefault();
      li[cur] && li[cur].classList.remove("on"); cur = (cur + (e.key === "ArrowDown" ? 1 : -1) + li.length) % li.length; li[cur].classList.add("on"); li[cur].scrollIntoView({ block: "nearest" });
    });
    if (PAGE) load().then(j => { const p = new URLSearchParams(location.search); q.value = p.get("q") || ""; for (const f of "kts") st[f] = p.get(f) || ""; const d = j.d.indexOf(p.get("d")); st.d = d < 0 ? "" : String(d); draw(); });
  }

  // lists that sort or filter in place
  $$("[data-sorts]").forEach(g => g.addEventListener("click", e => {
    const b = e.target.closest("button"), list = $(g.dataset.sorts); if (!b || !list) return;
    $$("button", g).forEach(x => x.setAttribute("aria-pressed", x === b));
    const k = b.dataset.by, dir = b.dataset.desc != null ? -1 : 1;
    [...list.children].sort((a, c) => dir * (isNaN(a.dataset[k]) ? a.dataset[k].localeCompare(c.dataset[k]) : a.dataset[k] - c.dataset[k])).forEach(li => list.append(li));
  }));
  const of = $("#of"); if (of) of.addEventListener("input", () => { const v = of.value.toLowerCase(); let n = 0; $$(".az li").forEach(li => { n += !(li.hidden = !li.textContent.toLowerCase().includes(v)); }); $("#ofn").textContent = n + " shown"; });

  // page keys: listen, share, copy
  const synth = window.speechSynthesis; let rate = +store("codex.readRate") || 1;
  const copy = (t, msg) => navigator.clipboard.writeText(t).then(() => say(msg), () => say("Could not copy"));
  const listen = b => {
    if (!synth) return say("This browser cannot read aloud");
    const stop = () => { b.setAttribute("aria-pressed", "false"); b.textContent = "Listen"; };
    if (synth.speaking) { synth.cancel(); return stop(); }
    const parts = [$("h1"), ...$$(".txt>*")].map(el => { const c = el.cloneNode(true); $$(".ev", c).forEach(x => x.remove()); return c.textContent.trim(); }).filter(Boolean);
    parts.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.rate = rate; if (i === parts.length - 1) u.onend = stop; synth.speak(u); });
    b.setAttribute("aria-pressed", "true"); b.textContent = "Stop"; say("Reading aloud. [ and ] change the speed");
  };
  const act = { listen, share: () => { const d = { title: D.title, url: location.href }; navigator.share ? navigator.share(d).catch(() => {}) : copy(d.url, "Link copied"); },
    cite: b => copy(b.dataset.cite, "Citation copied"), md: b => fetch(b.dataset.md).then(r => r.text()).then(t => copy(t, "Markdown copied"), () => say("Could not copy")) };
  D.addEventListener("click", e => { const b = e.target.closest("[data-do]"); if (b) act[b.dataset.do](b); });
  addEventListener("pagehide", () => synth && synth.cancel());

  // the side list follows the reader
  const marks = $$(".side a[href^='#']");
  if (marks.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) marks.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)); }), { rootMargin: "0px 0px -75% 0px" });
    marks.forEach(a => { const h = D.getElementById(a.hash.slice(1)); h && io.observe(h); });
  }

  // keys
  let g = 0; const GO = { h: "/", p: "/playbooks/", t: "/today/", o: "/operators/", a: "/patterns/", b: "/search/" };
  D.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    const k = e.key, press = n => { const b = $(`[data-do=${n}]`); if (b) { b.click(); e.preventDefault(); } };
    if (g && Date.now() - g < 900 && GO[k]) { g = 0; location.href = GO[k]; return; }
    g = 0;
    if (k === "/") { q.focus(); e.preventDefault(); }
    else if (k === "g") g = Date.now();
    else if (k === "d") flip();
    else if (k === "?") location.href = "/about/#keys";
    else if (k === "l") press("listen"); else if (k === "s") press("share"); else if (k === "c") press("cite"); else if (k === "m") press("md");
    else if (k === "j" || k === "k") { const a = $(`.pn a[rel=${k === "j" ? "next" : "prev"}]`); if (a) location.href = a.href; }
    else if (k === "[" || k === "]") { rate = Math.min(2, Math.max(.5, +(rate + (k === "]" ? .1 : -.1)).toFixed(1))); store("codex.readRate", rate); say(`Reading speed ${rate.toFixed(1)}×`); const b = $("[data-do=listen][aria-pressed=true]"); if (b) { synth.cancel(); setTimeout(() => listen(b), 120); } }
    else if (k === "Escape" && synth && synth.speaking) press("listen");
  });
})();
