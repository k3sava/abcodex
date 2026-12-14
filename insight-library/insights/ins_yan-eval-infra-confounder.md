---
id: ins_yan-eval-infra-confounder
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
related: [ins_yan-eval-grader-errors-persist, ins_yan-eval-scope-penalty, ins_yan-pass-k-reliability-metric]
raw_ref: ""
---

# Benchmark CPU and memory limits cost points independent of model capability, making infra settings a hidden variable in model comparisons

## Claim
Strict hardware constraints imposed during a benchmark run can deduct several percentage points from a model's score without any change in what the model is capable of, so identical models running under different infrastructure settings will produce different benchmark results.

## Mechanism
Benchmarks that run code, use agents, or call external tools impose CPU and memory limits to control costs and prevent runaway processes. When a model's approach requires more compute than the limit allows, tasks fail at the resource boundary, not at the intelligence boundary. The model might have solved the task correctly given sufficient resources. Because most benchmark papers do not publish the full infrastructure specification, scores from different labs running the same benchmark are not directly comparable. A model may appear weaker than a competitor simply because the benchmark organizer used tighter hardware limits.

## Conditions
Holds when: the benchmark involves code execution, long-horizon agent tasks, or multi-step tool use where compute demand varies by approach.

Fails when: the benchmark is purely a text prediction task with no execution component, where hardware limits have no effect.

## Evidence
Yan's NeurIPS 2026 JUDGe workshop keynote cited a specific measurement on Terminal-Bench 2.0: strict CPU and memory limits cost approximately 6 percentage points on that benchmark, with no change in the model being evaluated. He presented this as an example of internal validity failure in evals.

> "Yet we still sum it up in one number."

## Signals
- Your model scores noticeably differently on the same benchmark across two environments with different memory or CPU limits.
- Task failure logs show resource-exhaustion errors rather than wrong-answer errors.
- Score variance between benchmark providers exceeds what model version differences would explain.

## Counter-evidence
Hardware limits are a legitimate control for cost and reproducibility. Some researchers argue that a model that cannot solve tasks within reasonable resource constraints is not production-ready, so the penalty is intentional and meaningful. Yan's response is that the constraint should be disclosed and standardized, not hidden.

## Cross-references
- `ins_yan-eval-grader-errors-persist`: Grader design as a separate layer of eval unreliability.
- `ins_yan-eval-scope-penalty`: Scope mismatch as another form of internal validity failure.
- `ins_yan-pass-k-reliability-metric`: Run-to-run variance as a third layer, where the same model and infra still produce noisy results.
