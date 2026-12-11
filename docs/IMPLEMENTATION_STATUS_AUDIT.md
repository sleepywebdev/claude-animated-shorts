# Implementation and Repository Audit

**Audit date:** 11 December 2026  
**Primary documentation branch:** `codex/production-skill`  
**Related production branches inspected:** `emu-war-production`, `zombie-bunker-experiment`, `main`, `assets/water-inspiration`, `docs/target-animation-pipeline-audit`.

## Executive finding

The approved creative process is a simple five-step visual workflow:

1. Plan every scene and shot.
2. Block out with plain grey, untextured shapes.
3. Create the actual shapes and models.
4. Add suitable materials, textures and detail.
5. Light the scene and finish the camera movement.

This process is documented in the Master Guide and Codex skill. It is **not an end-to-end automated production system**. The repository contains useful legacy Remotion/Three.js source, audio helpers, scripts, reference material and a standalone water study, but those parts are spread across branches and are not yet unified into one clean, current Codex-first production checkout.

## Branch and repository structure

- `codex/production-skill` contains the Codex skill, production standards, water study and reusable templates. It has no root Remotion app or root `package.json`.
- `emu-war-production` contains a Remotion app skeleton, the bridge composition, an Emu War opening animatic, package scripts, audio helpers and project-specific workflows.
- `zombie-bunker-experiment` contains the same broad app foundation plus a bunker experiment.
- `main` still contains the older template/Claude-oriented repository layout and the legacy reference bundle.
- PR #2 and PR #3 are open and stacked; PR #3 is based on PR #2's branch. They have not been merged into `main`.

Do not assume that a change on one branch is available on another. In particular, the Codex skill is not automatically present in the Remotion project branches.

## What is documented

- The five-step creative workflow and the rule to plan all scenes/shots before detailed production.
- Scene continuity, reusable references and persistent visual changes.
- Actual editable geometry for objects whose shape, components or movement must read in 3D.
- Coherent scene lighting and adaptable presets.
- The invisible-cylinder/wrapped-clothing character concept.
- Character reference sheets as a required design deliverable before detailed construction: consistent front, side, rear and three-quarter views, face/headwear, clothing, footwear, accessories and relevant props.
- Character review, camera movement, approvals, progress reporting and QA.

The character-sheet requirement has now been made explicit in `docs/CHARACTER_CONSTRUCTION.md`, `docs/PRODUCTION_MASTER_GUIDE.md` and the Codex skill.

## What is implemented or partially implemented

| Area | Status | Evidence / limitation |
|---|---|---|
| Five-step creative process | Documented | No runtime enforcing the stages or approval gates. |
| Remotion host | Partial / branch-specific | Present on `emu-war-production` and `zombie-bunker-experiment`, not on `codex/production-skill`. |
| Bridge/card production | Existing legacy implementation | Three.js environment, Canvas2D character cards, authored camera/story data and post-processing. Preserve it. |
| Emu War | Opening animatic only | `EmuWarOpening.tsx` is registered at 36 frames in `src/Root.tsx`; do not describe it as the full 41-shot short. |
| Zombie bunker | Experimental branch | Separate composition/experiment; not a complete production system. |
| Character construction | Partial legacy / target missing | Bridge uses 2D drawings on plane cards. No general target articulated rig with the full-turn, FK/IK, foot-planting, hand-grip and expression-blending behaviour. |
| Character reference sheets | Documented, not implemented as a generator | User-provided storyboard sheets are references; they are not character turnarounds. |
| Invisible-cylinder wrapping | Documented design concept | No general clothing-wrap/turn implementation proven. |
| Scene/shot manifest | Specified, not implemented | No shared typed manifest and validator in the target workflow. |
| Scene continuity and persistent edits | Documented; partial legacy examples | No general reference/layer registry or deterministic arbitrary-frame reconstruction system. |
| Lighting | Partial | Bridge day/golden presets and standalone water lighting; no shared cross-asset lighting service. |
| Water | Standalone study | Not integrated into Remotion. Current README describes slightly transparent muted grey-green water with strong mirror-like environment reflections and gentle waves. Actual rendered appearance still needs visual inspection. |
| Audio | Partial | Python synthesis, timeline and mixing helpers exist; target workflow is not fully manifest-linked. |
| Frame sheets / QA | Partial, branch-specific | Helper scripts and GitHub Actions workflows exist. Some workflows check out a different project branch and upload temporary artifacts with seven-day retention. |
| End-to-end QA | Not proven | No full integrated target-mode acceptance run is recorded. |

## Conflicts and cleanup findings

1. **Stale audit wording:** earlier audit text described a 12-stage process as the main process. That conflicts with the now-approved simple five-step creative process. This file has been corrected.
2. **Branch drift:** the Codex skill/docs branch and the Remotion production branches do not yet form one unified checkout. PR #3 is stacked on PR #2 and neither is merged.
3. **Legacy Claude instructions:** `emu-war-production` and `main` still contain the older Claude-specific root skill/README. These should not be mistaken for the canonical Codex skill.
4. **Reference-bundle policy conflict:** the older skill says its studied channel's reference frames are private and must not be uploaded/published, while the `references/frames`, `references/sheets` and reports are present in public repository branches. Do not redistribute or copy those assets further. Their removal from public branches/history requires an explicit repository cleanup decision; deleting files alone would not erase Git history.
5. **Frame-sheet workflow persistence:** the Emu War and bunker workflows upload GitHub Actions artifacts with seven-day retention, not permanent repository files. A successful workflow run is required before claiming an artifact exists.
6. **Character sheet gap:** the character-sheet deliverable was previously implied by multi-view review but not explicitly required before detailed construction. It is now explicit in the Codex skill and character standards.

## Reworked reference study

- Added `docs/ANIMATION_AND_CHARACTER_STUDY.md` as a cleaned agent-facing replacement for the old style-led study.
- Retained camera measurement/movement, walk mechanics, foot planting, blinks, expression and mouth timing, anticipation/impact, turn stability, character drawing/generation, multi-view construction and depth-of-field measurement.
- Excluded creator-specific palette, grading, outline, texture, lighting appearance and other visual-style prescriptions. The old `STYLE_BIBLE.md` is explicitly not a controlling guide.
- This is a synthesis from the original reports. It does not claim that the old private research files have already been removed from every branch or Git history.

## Remaining implementation gaps

- Bring the Codex skill and current production code into one deliberately maintained branch without replacing the bridge/card pipeline.
- Implement a typed scene/shot/asset/reference/visual-change/audio manifest and validator.
- Implement a production ledger and approval-state tracking.
- Build reusable scene-reference and persistent-change handling.
- Build and visually validate the target character system, beginning with a character sheet and then a full-turn proof.
- Establish shared lighting and material conventions.
- Connect camera, audio, render and QA to one timeline.
- Replace temporary frame-sheet artifacts with a durable, documented location for generated output.
- Run actual typechecks, builds, still renders, motion previews and final playback in the appropriate Remotion project.

## Validation limits

This is a source/documentation audit based on repository contents and branch trees. It is not a local install, typecheck, browser run or render. No new Remotion render or complete end-to-end test is claimed.
