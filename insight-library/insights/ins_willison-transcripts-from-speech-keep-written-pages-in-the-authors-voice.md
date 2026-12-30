---
id: ins_willison-transcripts-from-speech-keep-written-pages-in-the-authors-voice
operator: Simon Willison
operator_role: Co-creator of Django; creator of Datasette
co_operators: []
source_url: https://simonwillison.net/2026/Dec/29/advent-calendar-retrospective/
source_type: essay
source_title: "Datasette video advent calendar retrospective"
source_date: 2026-12-29
captured_date: 2026-12-30
domain: [engineering, design-ux]
lifecycle: [ai-workflow]
maturity: applied
artifact_class: workflow
score: { originality: 3, specificity: 4, evidence: 3, transferability: 4, source: 4 }
tier: B
related: []
raw_ref: ""
---

# Building written pages from spoken subtitles keeps AI-assisted text close to the author's own voice

## Claim
Willison turned each demo video into a written page built from its subtitles plus a few key frames. Because the words come from what he said aloud, the page avoids generic AI prose.

## Mechanism
The model edits speech the author already produced instead of writing from scratch. The voice is set by the source, and the model only tidies it.

## Conditions
Holds when: the author talks through the material first and the edit stays light.

Fails when: the spoken take is thin, so the model has to fill gaps with its own phrasing.

## Evidence
Each transcript page used the video's subtitles and fewer than 20 key frames. The work produced a reusable transcript skill.

> "the words that appear on the page are a lightly edited version of what I said out loud"

## Signals
- Readers who know the author hear the same cadence on the page.
- Little rewriting is needed after the first pass.

## Counter-evidence
Willison offers no reader test of voice fidelity. Speech transcripts carry filler and repetition that some pages will still need cut.

## Cross-references
- (none in current corpus)
