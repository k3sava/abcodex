---
id: ins_willison-astra-code-driven-video
operator: Simon Willison
operator_role: Creator of Datasette; independent researcher and blogger
co_operators: []
source_url: https://simonwillison.net/2026/Dec/13/astra-is-a-beast/
source_type: essay
source_title: "GPT-6.3 Astra is a beast at video creation and 3D modeling"
source_date: 2026-12-13
captured_date: 2026-12-17
domain: [ai-engineering, ai-product]
lifecycle: [ai-workflow]
maturity: frontier
artifact_class: case-study
score: { originality: 4, specificity: 4, evidence: 4, transferability: 3, source: 4 }
tier: B
related: [ins_willison-instruction-over-review, ins_willison-confirmation-fatigue-agent-approval]
raw_ref: ""
---

# GPT-6.3 Astra creates video by writing a custom animation engine in code, not by invoking a video generation model

## Claim
GPT-6.3 Astra produces video output by writing a custom animation engine, typically in C++, with separate code modules for each physical system (fluid simulation, rigid bodies, audio). It does not use a video generation model. The model's willingness to reach for C++ for performance-intensive rendering tasks distinguishes it from earlier frontier models.

## Mechanism
Decomposing animation into code-based modules allows the model to reason about each physical property independently and explicitly. Code is also reproducible and debuggable. Because OpenAI retired Sora, code-driven output is Astra's primary path to video. The model generates static reference images first, then writes the animation logic as a separate step. Each physical system gets its own module: tear fluid simulation, coin and banknote physics, deforming geometry. Final audio and captions are added by separate scripts. The resulting pipeline mirrors how a human engineer would architect a small game or simulation engine.

> "Unsurprisingly, the answer is code, combined with their static image generation model."

> "Astra is the first model I've used which seems keen to use C++!"

## Conditions
Holds when: the target output involves physically simulated or precisely timed multi-layer animation. Code-driven video works well when each component has clear physical rules the model can express in code. Fails when: the target output is naturalistic, photorealistic, or requires spatial coherence across extended camera motion. Code-driven animation cannot produce footage-quality or long-form narrative video. Willison notes a Blender render where the model had only modeled the bird's visible side, so the face moved out of sync with the body when the camera angle changed.

## Evidence
Willison documents his own tests of GPT-6.3 Astra in December 2026. For a viral "AI slop" video, Astra generated six triptych reference images, then wrote a custom C++ animation engine of approximately 1,635 lines. Separate modules handled tear fluid simulation, coin and banknote physics, and deforming pelican geometry. Narration came from CMU's Flite speech engine, the score from FluidSynth, and captions from a Node script. Willison also observed that Astra generates 3D work (Three.js gardens, Blender architectural scenes, an explorable pool) that community members are sharing widely.

## Signals
- Model outputs a build script or compilation step rather than a rendered video file.
- Model proposes separate modules for distinct physical systems rather than a single monolithic animation loop.
- Model reaches for C++ or Rust for performance-sensitive rendering rather than Python.
- Generated video has consistent internal logic but lacks photorealism or smooth camera motion.

## Counter-evidence
Code-driven animation is a workaround for the absence of a video generation model, not a superior technique. When a capable video generation model is available (as GPT-4o-based Sora was before its retirement), direct video generation often produces more naturalistic, cohesive output than code-driven assembly. The technique also requires a model that can write correct, compilable C++ for novel domains, which is a capability that varies significantly across tasks and that can silently fail.

## Cross-references
- `ins_willison-instruction-over-review`: Willison's argument that instruction quality, not review frequency, determines agent output quality
- `ins_willison-confirmation-fatigue-agent-approval`: Willison on where human checkpoints add vs. subtract value in agentic pipelines
