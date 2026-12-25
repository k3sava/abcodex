#!/usr/bin/env node
// Worklist for the weekly synthesis pass (routine/SYNTHESIS.md).
// Lists what the library has learned that no pattern or playbook uses yet:
//   1. clusters of uncited insight cards, by topic tag, with distinct-operator counts
//   2. existing patterns that have new cards on their topic
//   3. playbooks ranked by how many uncited cards fall in their domain since their last update
// It reads files and prints. It writes nothing. Usage: node scripts/synthesis-queue.mjs [--json]
import fs from 'node:fs';
import path from 'node:path';

const LIB = path.resolve('insight-library');
const read = f => fs.readFileSync(f, 'utf8');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.md') ? [path.join(d, e.name)] : []);
const fm = t => (t.match(/^---\n([\s\S]*?)\n---/) || [, ''])[1];
const field = (h, k) => ((h.match(new RegExp(`^${k}:\\s*(.*)$`, 'm')) || [, ''])[1] || '').trim().replace(/^["']|["']$/g, '');
const list = (h, k) => field(h, k).replace(/[\[\]]/g, '').split(',').map(s => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);

const patterns = walk(path.join(LIB, 'synthesis/patterns')).map(f => ({ f, t: read(f) }));
const playbooks = walk(path.join(LIB, 'playbooks')).map(f => ({ f, t: read(f) }));
const cited = new Set();
for (const { t } of [...patterns, ...playbooks, ...walk(path.join(LIB, 'synthesis/contradictions')).map(f => ({ t: read(f) }))])
  for (const m of t.matchAll(/ins_[a-z0-9-]+/g)) cited.add(m[0]);

const cards = walk(path.join(LIB, 'insights')).map(f => {
  const h = fm(read(f));
  return { id: path.basename(f, '.md'), operator: field(h, 'operator'), captured: field(h, 'captured_date') || field(h, 'source_date'),
    tags: [...new Set([...list(h, 'domain'), ...list(h, 'lifecycle')])], tier: field(h, 'tier'),
    title: (read(f).match(/^# (.*)$/m) || [, ''])[1] };
});
const uncited = cards.filter(c => !cited.has(c.id));

// 1. clusters of uncited cards by tag
const byTag = {};
for (const c of uncited) for (const t of c.tags) (byTag[t] ||= []).push(c);
const clusters = Object.entries(byTag).map(([tag, cs]) => ({ tag, cards: cs.length, operators: new Set(cs.map(c => c.operator)).size,
  newest: cs.map(c => c.captured).sort().pop(), ids: cs.sort((a, b) => b.captured.localeCompare(a.captured)).map(c => c.id) }))
  .filter(c => c.operators >= 3).sort((a, b) => b.cards - a.cards);

// 2 and 3. patterns and playbooks with new material on their topic since their last update
const stale = (items, dateKeys) => items.map(({ f, t }) => {
  const h = fm(t); const tags = [...list(h, 'domains'), ...list(h, 'domain')];
  const since = dateKeys.map(k => field(h, k)).filter(Boolean).sort().pop() || '0000';
  const fresh = uncited.filter(c => c.captured > since && c.tags.some(x => tags.includes(x)));
  return { id: field(h, 'id'), file: path.relative('.', f), last_updated: since, new_cards: fresh.length,
    new_operators: new Set(fresh.map(c => c.operator)).size, ids: fresh.sort((a, b) => b.captured.localeCompare(a.captured)).map(c => c.id) };
}).sort((a, b) => b.new_cards - a.new_cards);
const pat = stale(patterns, ['last_updated', 'captured_date']);
const pb = stale(playbooks, ['updated_date', 'last_updated', 'captured_date']);

if (process.argv.includes('--json')) { fs.writeSync(1, JSON.stringify({ cards: cards.length, uncited: uncited.length, clusters, patterns: pat, playbooks: pb }, null, 1) + '\n'); process.exit(0); }
console.log(`cards ${cards.length} · used by a pattern, contradiction or playbook ${cards.length - uncited.length} · unused ${uncited.length}`);
console.log(`\n# 1. Unused cards by topic (3 or more operators)\n`);
for (const c of clusters.slice(0, 25)) console.log(`${String(c.cards).padStart(4)} cards · ${String(c.operators).padStart(3)} operators · newest ${c.newest} · ${c.tag}`);
console.log(`\n# 2. Patterns with new cards on their topic since last update\n`);
for (const p of pat.slice(0, 15)) console.log(`${String(p.new_cards).padStart(4)} cards · ${String(p.new_operators).padStart(3)} operators · last ${p.last_updated} · ${p.id}`);
console.log(`\n# 3. Playbooks with new cards in their domain since last update\n`);
for (const p of pb.slice(0, 28)) console.log(`${String(p.new_cards).padStart(4)} cards · ${String(p.new_operators).padStart(3)} operators · last ${p.last_updated} · ${p.file.replace('insight-library/playbooks/', '')}`);
console.log(`\nCard ids for any row: node scripts/synthesis-queue.mjs --json`);
