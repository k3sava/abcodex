#!/usr/bin/env node
// Blocks a commit range that adds a secret, a key file, a local machine path or a
// personal email address. GitHub push protection catches known provider key formats;
// this catches the rest before anything merges to the public main branch.
// Usage: node scripts/leak-scan.mjs [base-ref]   (default origin/main; scans base...HEAD)
// Exit 1 on any hit. Prints file and rule only, never the matched value.
import { execSync } from 'node:child_process';
const base = process.argv[2] || 'origin/main';
const diff = execSync(`git diff --no-color -U0 ${base}...HEAD`, { encoding: 'utf8', maxBuffer: 1 << 28 });
const rules = [
  ['provider key', /\bsk-(ant-)?[A-Za-z0-9_-]{24,}|\b(ghp|gho|ghs|ghu)_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[0-9A-Za-z_-]{35}\b|\bxox[baprs]-[A-Za-z0-9-]{10,}/],
  ['private key block', /-----BEGIN [A-Z ]*PRIVATE KEY/],
  ['signed token', /\beyJ[A-Za-z0-9_-]{20,}\.eyJ[A-Za-z0-9_-]{20,}\./],
  ['assigned secret', /(api[_-]?key|secret|token|passw(or)?d|client_secret)["']?\s*[:=]\s*["'][A-Za-z0-9_\-/+=]{16,}["']/i],
  ['bearer value', /bearer\s+[A-Za-z0-9_\-.=]{20,}/i],
  ['local machine path', /\/(Users|home)\/[a-z0-9._-]+\//],
  ['email address', /\b[A-Za-z0-9._%+-]+@(?!anthropic\.com|example\.(com|org)|users\.noreply\.github\.com)[A-Za-z0-9.-]+\.[a-z]{2,}\b/],
];
const fileRule = /(^|\/)(\.env(\..*)?|credentials(\.json)?|id_rsa|id_ed25519|.*\.pem|.*\.p12|\.DS_Store)$/;
let file = '', hits = [];
for (const line of diff.split('\n')) {
  if (line.startsWith('+++ b/')) { file = line.slice(6); if (fileRule.test(file)) hits.push([file, 'file that should not be committed']); continue; }
  if (!line.startsWith('+') || line.startsWith('+++')) continue;
  if (file === 'scripts/leak-scan.mjs') continue;
  for (const [name, re] of rules) if (re.test(line)) hits.push([file, name]);
}
if (hits.length) {
  for (const [f, n] of hits) console.log(`LEAK  ${f} · ${n}`);
  console.log(`\n${hits.length} hit(s). Remove them, or write the value as "unknown". Nothing merges in this state.`);
  process.exit(1);
}
console.log(`leak-scan: clean (${base}...HEAD)`);
