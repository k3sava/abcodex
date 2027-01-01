---
id: ins_breunig-tune-the-environment-to-what-you-want-not-the-model-quirks
operator: Drew Breunig
operator_role: CEO and cofounder of Cmpnd; writer on AI and context engineering
co_operators: []
source_url: https://dbreunig.com/2026/12/29/can-you-master-a-tool-you-can-t-understand.html
source_type: essay
source_title: "Can You Master a Tool You Can't Understand?"
source_date: 2026-12-29
captured_date: 2027-01-01
domain: [ai-engineering, ai-native]
lifecycle: [ai-workflow, process-cadence]
maturity: frontier
artifact_class: playbook
score: { originality: 4, specificity: 3, evidence: 3, transferability: 5, source: 4 }
tier: B
related: [ins_breunig-proactivity-reads-as-sabotage, ins_breunig-training-priors-resist-runtime-instructions]
raw_ref: ""
---

# Invest in what your environment says you want, because learning a model's quirks expires with the next model

## Claim
Skill with one agent model decays every time a new model ships, so the lasting work is shaping your repository and instructions to reflect what you want, not learning how today's model misbehaves.

## Mechanism
Models are opaque. There are no docs on why one made a choice and no source to read. Breunig argues the labs also tune them as products, with built-in defaults and biases. Your feel for those quirks is local to your projects and resets when a new model lands. Cues you leave in the environment persist across models: he notes style from one model generation stuck around in docs, comments and skills, and later models picked it up. So the environment is the part you keep, for good or bad.

## Conditions
Holds when: you keep the same codebase across several model releases and you care how the work gets done.
Fails when: the task is in-distribution. For a greenfield demo, describing the outcome and accepting the model's defaults works, as he saw with beginners prompting.

## Evidence
Breunig writes that this year he had to extract one model generation's overwrought prose from docs, comments and skills, and that the style survived into the next model because the newer one read the leftover cues. He also says there was a moment around two model releases this year when tricks built over the past year became nearly worthless because saying what you wanted was enough.

> Opaque tools require experience to master. When those tools frequently change, experience is harder to accumulate.

> The challenge (and the skill) is to spend time making our environment reflect what we want, rather than a model’s quirks.

## Signals
- You can delete a workaround file after a model upgrade and nothing breaks.
- Your instructions describe goals and constraints, not corrections for one model's habits.
- Old generated prose or stale notes are removed before they can cue the next model.

## Counter-evidence
Breunig gives the opposing case himself: the path of least resistance can be the best path, and for beginners or in-distribution work, learning quirks is wasted effort. He also concedes he cannot prove which quirk caused a given failure.

## Cross-references
- `ins_breunig-proactivity-reads-as-sabotage`: the proactivity complaint that prompted this investigation.
- `ins_breunig-training-priors-resist-runtime-instructions`: why instructions alone do not always override a model's habits.
