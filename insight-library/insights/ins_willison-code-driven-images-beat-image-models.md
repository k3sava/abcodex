---
id: ins_willison-code-driven-images-beat-image-models
operator: Simon Willison
operator_role: Co-creator of Django; creator of Datasette; independent AI and engineering writer
co_operators: []
source_url: https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/
source_type: essay
source_title: "Code-driven AI illustrations are more useful than images from dedicated image models"
source_date: 2026-11-28
captured_date: 2026-11-29
domain: [ai-native, engineering]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: framework
score: { originality: 4, specificity: 4, evidence: 3, transferability: 4, source: 4 }
tier: B
related: [ins_willison-fable-class-proactive-tools]
raw_ref: ""
---

# For editable, non-photorealistic work, text-LLM-generated SVG and code now outperforms dedicated image model output

## Claim
Frontier text-output LLMs generating SVG, HTML/CSS, Blender scripts, or shaders are more useful than dedicated image models for diagrams, editable posters, UI components, visualizations, and game assets. Only photorealistic images still favor image-specific models.

## Mechanism
Code-defined images have three structural properties that pixel-output images lack.

First, editability. Because the image is defined as code, follow-up changes are code changes rather than pixel regenerations.

> "because these images are _defined using code_ you (or the model) can make further edits to them"

Pixel-output images are "inherently _flat_": their elements are fused and cannot be targeted separately. A label that is wrong in a bitmap requires regeneration or manual editing in a raster tool. A label that is wrong in an SVG is one text change.

Second, element control. Individual components of a code-defined image (a text label, a shape, a layer, a color fill) are addressable in source. Each can be changed without touching the rest of the image.

Third, real typography. SVG and HTML render text with actual font-based typography. Model-generated lettering in pixel images is inconsistent pixel-pattern output, not readable type.

Willison frames this as a variant of the "bitter lesson" for image generation: specialist image models were expected to hold an enduring structural advantage. General text LLMs improved enough at visual reasoning and design that writing code became the more useful path for most use cases.

## Conditions
Holds when: the output needs to be edited, animated, or inspected element by element. The brief is for diagrams, charts, UI mockups, explainer graphics, or game assets, not photorealistic renders.
Fails when: the goal is photorealism or a specific artistic style the model cannot express through code. Specialist image models with structured layout APIs (such as Ideogram 4.0's bounding-box JSON) are narrowing the editability advantage for non-photorealistic work.

## Evidence
Willison's kakapo poster: an SVG poster created iteratively in Google AI Studio with Gemini 4 Neon, with factual statistics verified against external sources and confirmed correct. The iterative process required feedback loops because AI Studio does not render SVG, so the model needed image feedback to catch visual errors. No quantitative benchmarks are presented; evidence is anecdotal and example-based.

He also cites claims that models such as Claude Opus 5.5, GPT-6 Astra, and Gemini 4 Neon can produce usable 3D models, textures, and sprites through code, though he treats those claims as reported rather than personally verified.

## Signals
- Design briefs that previously required image model iteration can be completed with SVG prompting and direct text editing.
- Downstream edits to AI-generated images require a code change rather than a full regeneration prompt.
- Typography in AI-generated images is legible and consistent without additional correction passes.
- Willison revised his prior view that Anthropic was at a disadvantage without a strong dedicated image model.

## Counter-evidence
Specialist image models with structured layout control are narrowing the advantage. Willison explicitly acknowledges Ideogram 4.0's bounding-box JSON as a development he had not factored in. For teams without engineering context, code-defined images require more setup than clicking "generate." The kakapo example required feedback iterations that general users won't replicate directly.

## Cross-references
- `ins_willison-fable-class-proactive-tools`: Willison's Nov 24, 2026 finding that Fable-class models build the tools a task requires rather than stopping at pre-supplied tool limits. Same underlying pattern: general text LLMs outpacing specialist tools by extending capability through code.
