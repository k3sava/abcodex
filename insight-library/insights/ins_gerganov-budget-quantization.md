---
id: ins_gerganov-budget-quantization
operator: Georgi Gerganov
operator_role: Creator of llama.cpp, ggml, and the GGUF format; founder of ggml.ai
co_operators: []
source_url: https://github.com/ggml-org/llama.cpp/releases/tag/v1.1.0
source_type: essay
source_title: "llama.cpp v1.1.0 release notes"
source_date: 2026-11-26
captured_date: 2026-11-30
domain: [on-device-ai, engineering-ai-eng]
lifecycle: [ai-workflow-tooling]
maturity: applied
artifact_class: framework
score: { originality: 3, specificity: 4, evidence: 3, transferability: 4, source: 4 }
tier: B
related: [ins_gerganov-llama-stable-api-ecosystem]
raw_ref: ""
---

# Specifying a file-size or quality budget produces better quantized models than picking a fixed quantization type manually

## Claim
Budget-aware per-tensor quantization assigns higher precision to sensitive layers and lower precision to insensitive ones, reaching a user-specified bits-per-weight or size target at lower total error than any single uniform quantization type at the same size.

## Mechanism
Quantization sensitivity varies by layer. Some tensors lose a disproportionate share of accuracy when precision drops; others tolerate lower precision with minimal effect. A fixed quantization type (Q4\_K\_M, Q5\_K\_S, and so on) applies one rule uniformly across all tensors, leaving headroom wasted on insensitive layers while shortchanging sensitive ones. Budget-aware optimization scans each tensor's sensitivity, assigns a higher-precision type where the error impact is large and a lower-precision type where it is small, and sums until the size or bits-per-weight target is met. Total model error at a given size is lower than any flat uniform choice can achieve.

## Conditions
Holds when: the developer cares about quality within a size or compute budget and does not need a specific, pre-tested quantization type for downstream compatibility.

Fails when: a downstream tool, benchmark, or deployment pipeline requires a named quantization type (Q4\_K\_M, etc.) for reproducibility or hardware compatibility. Budget-aware output may also not be reproducible across different hardware or llama.cpp versions if the sensitivity scan changes.

## Evidence
The llama.cpp v1.1.0 release on November 26, 2026 adds `--target-bpw` and `--target-size` options. The release notes describe the goal:

> automatically pick a quantization type for each tensor so the file reaches a bits-per-weight or size budget at the lowest error

The selection state is saved to a file so the process can resume after interruption.

## Signals
- Quantized models produced with `--target-bpw` score higher on standard benchmarks than manually chosen types at the same file size.
- Developers stop maintaining a lookup table of quantization types and their quality tradeoffs; they describe a budget instead.

## Counter-evidence
The sensitivity measurement algorithm is not documented in the v1.1.0 release notes. Without knowing how sensitivity is scored, users cannot predict which tensors receive higher precision, audit the selection, or reproduce it on different hardware. The claim rests on the ggml-org team's assertion of "lowest error" with no published ablation data to verify the claim independently.

## Cross-references
- `ins_gerganov-llama-stable-api-ecosystem`: Gerganov's November 2026 v1.0.0 release established the stable C API contract. v1.1.0 extends usability by hiding quantization-type complexity behind a budget parameter.
