---
id: con_rebuild-workflow-vs-swap-one-step
title: Rebuild the workflow around AI vs. swap out one step at a time
captured_date: 2026-12-25
---

# Rebuild the workflow around AI vs. swap out one step at a time

## Position A, redesign from the outcome
- Operator: Andrew Ng (`ins_andrew-ng-top-down-workflow-redesign`), Kieran Flanagan (`ins_rebuild-gtm-around-ai`)
- Claim: Speeding up existing tasks gives small gains. Start from the outcome, remove the steps that should not exist, and give one cross-functional pod the mandate. Ng puts top-down redesign at 20 to 50 percent, a conference statement rather than a controlled study.

## Position B, change one step and measure it
- Operator: Kevin Indig (`ins_indig-ai-automation-sorts-not-deletes`), Florin Tatulea (`ins_florin-tatulea-mcp-outbound-staging-rule`)
- Claim: Swap out one step, not one job. Validate one workflow and learn its error rate before stacking more.

## Conditions distinguishing them
- **Authority**: redesign needs someone who can delete steps across functions (`pat_agent-first-gtm`). Without that, one step is what a team can change.
- **State of the process**: Ng's case holds where steps survive for historical reasons. A tight process has little to remove.
- **Error rate**: with no measured baseline, adding many tools at once stacks failures nobody can trace.
- **Date**: Position A's cards are from May 2026. Indig's is from September 2026 and leans on reports of weak returns from automating the wrong step.

## Resolution / synthesis
Draw the target process top-down. Ship it one step at a time. The drawing decides which step goes first and which should be deleted, and the measured step decides whether to continue. A team with no mandate to redraw the process should still ask whether the step is worth keeping before automating it (`pat_adopt-ai-one-measured-step`).
