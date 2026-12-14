---
id: ins_yan-eval-scope-penalty
operator: Eugene Yan
operator_role: Principal Applied Scientist; author of eugeneyan.com
co_operators: []
source_url: https://eugeneyan.com/speaking/neurips-2026
source_type: talk
source_title: "Evals: The Rest of the Iceberg and Horizons to Explore"
source_date: 2026-12-12
captured_date: 2026-12-14
domain: [engineering, ai-native]
lifecycle: [ai-workflow, process-cadence]
maturity: applied
artifact_class: framework
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 5 }
tier: B
related: [ins_yan-eval-grader-errors-persist, ins_yan-pass-k-reliability-metric, ins_yan-eval-attention-bottleneck, ins_yan-eval-infra-confounder]
raw_ref: ""
---

# Task-scoped evals penalize models that do extra helpful work, making careful models appear less capable

## Claim
When an eval scores only the explicitly requested task, models that go further by fixing adjacent code or improving surrounding context score lower than models that do exactly and only what was asked, even when the broader response is more useful.

## Mechanism
Benchmarks define a narrow requested output. Graders compare the response to that expected output. A model that fixes a bug outside the specified scope, adds error handling, or refactors adjacent code produces output that diverges from the reference. The grader treats the divergence as failure. Models tuned to be careful and thorough in production contexts accumulate these scope penalties across a benchmark, pulling their aggregate score below models that are more literal and less helpful. The eval measures compliance, not usefulness.

## Conditions
Holds when: the benchmark uses reference-output matching or narrow task-scoped graders, and the model being evaluated is capable enough to notice and address adjacent problems.

Fails when: the grader explicitly rewards broader improvements, the task is fully isolated with no adjacent context, or the model only rarely produces out-of-scope improvements.

## Evidence
Yan presented this as the "scope penalty" in his NeurIPS 2026 JUDGe workshop keynote. He described a pattern where careful, more expensive models score lower on aggregate benchmarks even though they are more useful in real-world settings, precisely because they do more than asked.

> "Careful, more expensive models may score lower on aggregate even though they are more useful."

## Signals
- In your eval error log, failures contain correct solutions to the requested task plus additional improvements.
- Higher-capability models score unexpectedly lower than lighter models on a benchmark.
- Human reviewers prefer outputs that the grader marked as failures.

## Counter-evidence
Scope penalties can be minimized by designing prompts with strict boundary conditions ("only modify the specified function, make no other changes"). When benchmarks adopt this design, the penalty largely disappears. Some teams argue the fix belongs in the prompt, not in the eval design.

## Cross-references
- `ins_yan-eval-grader-errors-persist`: Eugene Yan on grader failure as the binding constraint when model accuracy rises.
- `ins_yan-pass-k-reliability-metric`: Eugene Yan on average pass rate hiding reliability.
- `ins_yan-eval-infra-confounder`: Infrastructure constraints as a separate confounder that lowers scores independent of model capability.
