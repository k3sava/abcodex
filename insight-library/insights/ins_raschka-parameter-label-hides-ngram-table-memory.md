---
id: ins_raschka-parameter-label-hides-ngram-table-memory
operator: Sebastian Raschka
operator_role: LLM research engineer and independent researcher, Ahead of AI
co_operators: []
source_url: https://magazine.sebastianraschka.com/p/roundup-looped-transformers-qwen4
source_type: essay
source_title: "Looped Transformers, Qwen4 on the DGX Spark, and the Open-Weight Gap"
source_date: 2026-12-19
captured_date: 2026-12-27
domain: [ai-engineering, ai-native]
lifecycle: [measurement, ai-workflow]
maturity: applied
artifact_class: case-study
score: { originality: 3, specificity: 5, evidence: 4, transferability: 3, source: 4 }
tier: B
related: []
raw_ref: ""
---

# Two models with the same 35B-A3B label can differ by 12 GiB of RAM

## Claim
A model name's total and active parameter counts do not tell you what it needs to load. Qwen4 and Qwen3.6 both carry 35B-A3B in their names, yet Qwen4 took about 12 GiB more RAM on the same machine.

## Mechanism
Qwen4 ships a 20B-parameter n-gram table that the headline number does not describe as core model weight. The table has to sit in memory even though it is not what drives the per-token compute. Raschka puts the real size at about 55B for the core model and embeddings, not 35B. Memory is set by everything you load. The name only summarizes part of it.

## Conditions
Holds when: you size hardware from the model name, or compare two releases by their labels.

Fails when: the architectures match closely enough that the label does track the loaded size.

## Evidence
Raschka ran both on a DGX Spark. He measured 32.0 GiB for Qwen4 against 20.4 GiB for Qwen3.6, before entering a prompt.

> Most of those extra 12 GiB come from Qwen4's 20B-parameter n-gram table.

## Signals
- Loaded memory exceeds what the total parameter count at your quantization predicts
- Two same-labeled models show different idle memory before any prompt

## Counter-evidence
This is one measurement on one machine and one runtime setup. Quantization and loading choices can shift the numbers, and Raschka does not claim a general rule about labels.

## Cross-references
- (none in current corpus)
