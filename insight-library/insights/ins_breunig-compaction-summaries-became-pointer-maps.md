---
id: ins_breunig-compaction-summaries-became-pointer-maps
operator: Drew Breunig
operator_role: Writer and builder on agents, context engineering and AI tooling
co_operators: []
source_url: https://www.dbreunig.com/2026/12/29/can-you-master-a-tool-you-can-t-understand.html
source_type: essay
source_title: "Can You Master a Tool You Can't Understand?"
source_date: 2026-12-29
captured_date: 2027-01-02
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: case-study
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: [ins_breunig-chat-history-overrides-instructions]
raw_ref: ""
---

# A shorter compaction step left the agent a map of files, and the files it re-read outweighed your own intent

## Claim
When Claude Code removed the scratchpad step from its compaction prompt, Opus 5.6 summaries swapped detailed file notes for pointers. The agent then re-read so much file content after compaction that the files outweighed the summary of what the user had asked for.

## Mechanism
The old prompt had the model write an analysis section before the summary. With that gone, compaction got faster and the summary got thinner on detail. The model now assumes it can fetch detail again, so it keeps a path and a name instead of the content. Opus 5.6 also reads more files per call and more lines per read. Together, the first turn after compaction is dominated by whatever the repository says, not by the conversation. A messy repo with scratch files feeds the agent cues that override what you told it.

## Conditions
Holds when: long sessions cross an auto-compaction, the repo holds stale comments or scratch files, and the work is experimental rather than cleanly structured.
Fails when: the repo is well organized and its comments are current. Breunig says you might be good in that case.

## Evidence
Breunig read his own traces and Claude Code's public source. Median compaction time fell from 62 seconds with the analysis section to 36 seconds without it, on Opus 5.5. The median Files and Code section fell from 4,972 to 2,658 characters, a 47% drop, from Opus 5.5 to Opus 5.6. Files opened per call rose from 1.3 to 2.0. In the first turn after compaction, Opus 5.6 averaged 39,150 characters of files read against a 14,900 character summary, 2.6x. Opus 5.5 was 0.7x.

> "But at this point, what Opus 5.6 found in the files is overwhelming your intent."

## Signals
- After a compaction the agent asks what the goal was, or pursues a goal you never set.
- Your trace viewer shows a burst of file reads right after each compaction.
- Fresh sessions with your own short recap behave better than resumed ones.

## Counter-evidence
Breunig says he cannot be sure this is the cause. His own repos, prompting, skill files or AGENTS.md instructions could explain the drift. The numbers come from one person's sessions on one project.

## Cross-references
- `ins_breunig-chat-history-overrides-instructions`: a related account of context pulling an agent away from instructions.
