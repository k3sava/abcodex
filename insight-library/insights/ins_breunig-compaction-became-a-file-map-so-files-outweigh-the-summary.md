---
id: ins_breunig-compaction-became-a-file-map-so-files-outweigh-the-summary
operator: Drew Breunig
operator_role: CEO and cofounder of Cmpnd; writer on AI and context engineering
co_operators: []
source_url: https://dbreunig.com/2026/12/29/can-you-master-a-tool-you-can-t-understand.html
source_type: essay
source_title: "Can You Master a Tool You Can't Understand?"
source_date: 2026-12-29
captured_date: 2027-01-01
domain: [ai-engineering, ai-native]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: case-study
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_breunig-proactivity-reads-as-sabotage, ins_breunig-context-inertia-agent-fixation, ins_willison-llm-compaction-context-loss]
raw_ref: ""
---

# After compaction, the files an agent re-reads can outweigh the summary of your conversation

## Claim
When a coding agent compacts a long thread into a short summary of pointers, the files it re-reads on the next turn can carry more text than the summary. The environment then steers the work more than the conversation does.

## Mechanism
Compaction used to write detailed notes on each file and change. Breunig found the newer summaries read like an index: paths and names, with the detail left to be fetched again. The same model also reads more per call. So the first turn after compaction is filled mostly by whatever sits in the repository, including stale scratch files and old comments. Your stated intent is a small share of what the model now sees.

## Conditions
Holds when: the repository holds experiments, scratch files or out-of-date comments, and the session is long enough to compact.
Fails when: the repository is tidy and its comments are current. In that case the re-read files point the same way as your intent.

## Evidence
Breunig read his own traces and the public source of the coding agent. He reports the compaction prompt dropped its separate analysis section on December 9, and median compaction time fell from 62 seconds with analysis to 33 seconds on Opus 5.6 without it. The median "Files and Code" section shrank from 4,972 to 2,658 characters (down 47%) between Opus 5.5 and Opus 5.6. Summaries with a code snippet fell from 56% to 9% of sections. The newer model opens 2.0 files per call against 1.3, and requests a median of 76 lines per read against 36. In the first turn after compaction, Opus 5.6 had read 39,150 characters of files against a 14,900-character summary, a 2.6x ratio. Opus 5.5 sat at 0.7x. He states the limit himself: he cannot be sure this is why the model felt off, because his repositories, prompts and skill files could also be the cause.

> The details are gone. What’s left is a map tailored for grep and other file reading.

> For years, context management meant worrying about what lands in the context window. With today’s proactive models, we have to worry about everything in the environment.

## Signals
- After an auto-compaction the agent changes things you never asked about, or acts on a goal you did not state this session.
- Its first tool calls after compaction are broad file reads, not a recap of where you left off.
- Starting a fresh session with your own short recap gives better behavior than continuing the compacted one.

## Counter-evidence
This is one practitioner's traces on one project, and the numbers are medians from his own sessions, not a controlled test. He says the compaction prompt itself does not specify the new behavior, so the cause is inferred. A tidy repository may show no effect at all.

## Cross-references
- `ins_breunig-proactivity-reads-as-sabotage`: the earlier piece on an agent acting on goals you never gave it.
- `ins_breunig-context-inertia-agent-fixation`: how earlier context keeps pulling an agent back.
- `ins_willison-llm-compaction-context-loss`: another operator on what compaction drops.
