---
id: ins_breunig-garden-your-repo-instead-of-learning-model-quirks
operator: Drew Breunig
operator_role: Writer and builder on agents, context engineering and AI tooling
co_operators: []
source_url: https://www.dbreunig.com/2026/12/29/can-you-master-a-tool-you-can-t-understand.html
source_type: essay
source_title: "Can You Master a Tool You Can't Understand?"
source_date: 2026-12-29
captured_date: 2027-01-02
domain: [ai-native, engineering]
lifecycle: [ai-workflow, process-cadence]
maturity: frontier
artifact_class: framework
score: { originality: 4, specificity: 4, evidence: 3, transferability: 5, source: 4 }
tier: B
related: [ins_breunig-compaction-summaries-became-pointer-maps]
raw_ref: ""
---

# Spend your effort making the codebase say what you want, because knowledge of one model's quirks expires with the next release

## Claim
Learning an agent's quirks is a short-lived investment. The lasting one is shaping your repository, docs and skills so that whichever model arrives next picks up your preferences.

## Mechanism
Models are opaque and change often, so experience with one does not carry over. Proactive models also read everything in the environment and copy its style. What you leave in the repo therefore steers every later model, including ones that did not exist when you wrote it. Your stated preferences persist in files. Your memory of a model's habits does not.

## Conditions
Holds when: you care how the work gets done, the task is novel or off the model's default path, or several model generations will touch the same project.
Fails when: the path of least resistance is open to you. Breunig notes that simply saying what you want, and taking the model's defaults, works for well-trodden tasks.

## Evidence
Breunig says one of his most annoying jobs this year was pulling the Opus 5 writing style out of a codebase. It ran through the docs, the comments and the skills. It persisted after Opus 5.5 fixed the writing, because later models picked up cues from what Opus 5 had left behind.

> "Opaque tools require experience to master. When those tools frequently change, experience is harder to accumulate."

## Signals
- Model swaps stop breaking your workflow, because your conventions live in the repo.
- Old-model phrasing and habits are absent from your docs, comments and skills.
- You review the environment as carefully as you review the prompt.

## Counter-evidence
Breunig raises the opposite case himself. Beginners get strong results by describing what they want and accepting defaults, and his 10-year-old son builds browser games this way. The tradeoff is that the default path may differ for the next model family.

## Cross-references
- `ins_breunig-compaction-summaries-became-pointer-maps`: the same essay, showing how the environment overwhelms the conversation after compaction.
