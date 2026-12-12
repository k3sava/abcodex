---
id: ins_willison-datasette-local-llm-offline
operator: Simon Willison
operator_role: Co-creator of Django; creator of Datasette; independent AI and engineering writer
co_operators: []
source_url: https://simonwillison.net/2026/Dec/9/running-local-llms/
source_type: essay
source_title: "Running local LLMs like Qwen inside Datasette to analyze data and build custom apps (Advent Day 9)"
source_date: 2026-12-09
captured_date: 2026-12-12
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: case-study
score: { originality: 4, specificity: 5, evidence: 4, transferability: 4, source: 4 }
tier: B
related: []
raw_ref: ""
tags: [local-llm, offline-ai, datasette, developer-tools, privacy]
---

# Embedding a Local LLM Server in a Data Tool Enables Fully Offline AI Analysis

A local LLM plugin can redirect API calls from cloud endpoints to a subprocess running on the same machine. No code changes required. All data stays on-device.

Simon Willison's `datasette-llama-server` plugin starts a `llama-server` subprocess that exposes a local HTTP endpoint. The Datasette LLM plugin queries that endpoint using the same interface it uses for cloud APIs. Once the model files are downloaded, the full pipeline runs without network access.

The mechanism: `llama-server` speaks the OpenAI-compatible chat completions protocol. Any tool already built for OpenAI-style APIs works against it without modification. The only change is the base URL.

> "Since these are local models, all of this can run entirely offline once the models themselves have been installed."

This matters for sensitive datasets. Analysts who cannot send data to a cloud provider can still use AI-assisted querying, summarization, and schema exploration by running inference locally.

The practical constraint is RAM. Models large enough to reason well require significant memory. The plugin loads whichever model fits; model capability scales with model size, so hardware sets the ceiling.
