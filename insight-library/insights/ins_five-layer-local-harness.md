---
id: ins_five-layer-local-harness
operator: Tom Tunguz
operator_role: General Partner, Theory Ventures
co_operators: []
source_url: https://tomtunguz.com/ninety-days-of-failed-experiments/
source_type: essay
source_title: "How to Build Your Own Local Agent"
source_date: 2026-12-04
captured_date: 2026-12-10
domain: [ai-native, engineering]
lifecycle: [ai-workflow, process-cadence]
maturity: frontier
artifact_class: playbook
score: { originality: 4, specificity: 5, evidence: 4, transferability: 3, source: 4 }
tier: B
related: [ins_three-tier-ai-harness, ins_agent-pricing-usage-based]
raw_ref: ""
---

# Moving 70 percent of AI agent calls to a local device requires a five-layer harness, not just a better model

## Claim
Running the majority of AI agent work on-device requires a surrounding five-layer harness; substituting a better local model alone is not sufficient to achieve local-first inference rates.

## Mechanism
Five layers supply what a model cannot provide alone: pre-flight loads relevant context into the window; memory persists and overnight condenses long-term knowledge; skills refine task playbooks from observed execution; APIs convert recurring model errors into deterministic code; validation blocks bad writes before they reach external systems. Each layer narrows the gap between local model capability and cloud model quality on the specific task set.

## Conditions
Holds when: tasks have clear success/failure criteria that enable automated validation, and the task set is repeatable enough to build execution-derived skills. Fails when: tasks require deep reasoning the local model cannot handle, or when task diversity prevents meaningful skill refinement.

## Evidence
> "A better local model opens the door; the harness & watchdog around it are what move 71% of the work onto my Mac."

A 90-day experiment shifted 71 percent of calls to local processing and reduced calls per task from 2.88 to 1.26. Email and task data stay local as a privacy boundary; heavy research and coding escalate to cloud models. The local email classifier runs at 82.9 percent accuracy, missing roughly one in six emails, which Tunguz treats as a known and manageable failure mode rather than a reason to skip local processing entirely.

## Signals
- Local inference rate rises above 60 percent of total calls.
- Calls per task drops as the skills layer eliminates redundant back-and-forth.
- Validation layer starts catching output failures before they reach external systems.

## Counter-evidence
Local stacks have hard accuracy limits. The 82.9 percent classifier means one in six emails is mishandled, requiring human review fallback. Some task categories, including heavy research and complex code, must escalate to cloud models regardless of harness quality. The five-layer build takes sustained engineering investment to create and maintain.

## Cross-references
- `ins_three-tier-ai-harness` (Tom Tunguz, the three-tier model architecture this harness runs the worker tier of)
