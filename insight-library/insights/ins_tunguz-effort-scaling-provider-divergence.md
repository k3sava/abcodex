---
id: ins_tunguz-effort-scaling-provider-divergence
operator: Tom Tunguz
operator_role: General Partner, Theory Ventures
co_operators: []
source_url: https://tomtunguz.com/state-of-the-art-on-your-laptop/
source_type: essay
source_title: "An A for Effort"
source_date: 2026-12-11
captured_date: 2026-12-12
domain: [ai-native, engineering]
lifecycle: [ai-workflow, strategy]
maturity: frontier
artifact_class: framework
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: []
raw_ref: ""
tags: [ai-models, inference, effort-scaling, local-llm, model-selection]
---

# Model Size Beats Thinking Effort. Vendors Convert Extra Thinking at Very Different Rates

Running a larger model at low effort outperforms running a smaller model at maximum effort. The mechanism is architectural: a model activating too few parameters per token cannot benefit from extended reasoning, so extra effort produces near-zero lift.

Tom Tunguz benchmarked effort scaling across cloud and local models. The laptop model (Qwen4 35B A3B) activates roughly 3B parameters per token. That falls below the threshold where longer reasoning chains pay off. Its score stays flat as effort rises.

Cloud models tell a different story. Google converts extra thinking into about 5 benchmark points per step. Anthropic delivers around 2.5. OpenAI delivers about 1.3. The same "effort" token spend buys very different capability gains depending on which architecture is running it.

> "High effort is sold as if it were a fixed amount of thought. It is not."

> "Vendors convert extra thinking into intelligence at very different rates."

The cost asymmetry compounds the gap. Raising effort from lowest to highest multiplies cost per task from 1.4x on the laptop model to nearly 20x on Claude Sonnet 5.5. Doubling intelligence required roughly 11x more tokens on Gemini 4 Hydrogen and 14x on Claude Sonnet 5.5.

The practical rule: load the largest model that fits in RAM at low effort. Spinning up a smaller local model at maximum effort wastes tokens and misses the size floor where effort actually converts.

> "model size beats thinking effort, both in the cloud & on your laptop."
