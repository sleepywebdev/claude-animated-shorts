# Implementation Hand-off Protocol

## Audience
This document is for the coding/visual agent working in the user's VS Code environment.

## Progress reporting and consultation

Follow [Progress Reporting and Dry-Run Protocol](PROGRESS_REPORTING_AND_DRY_RUN.md) and maintain the [Production Ledger](PRODUCTION_LEDGER_TEMPLATE.md) throughout the hand-off and implementation. Use the [Scene Continuity and Reference Workflow](SCENE_CONTINUITY_AND_REFERENCE_WORKFLOW.md): a scene may be a reusable image reference, layered 2D composition, 3D environment or hybrid; do not assume a full 3D simulation or recreate unchanged backgrounds frame by frame. Give the user a useful starting update, report meaningful milestones and blockers, and provide evidence at review gates. Ask one clear question at a time only when the answer changes a consequential decision. Do not silently assume approval. Before substantial implementation, complete the documented desk-based dry run and report only genuine gaps.

## Before implementation
1. Read the Production Master Guide and the relevant specialist standards.
2. Inspect repository status, branch, project structure, package versions and current render commands.
3. Identify existing code that can be reused without breaking the bridge/card pipeline.
4. Write a scoped implementation plan with dependencies, affected files, tests, risks and expected visual evidence.
5. Identify every unresolved choice that changes architecture, visual direction, asset identity or camera/transition policy.
6. Ask the user before proceeding on unresolved consequential decisions.

## When another agent is needed
If code generation, asset creation, research or visual production should be delegated, explicitly write the task into the hand-off document or issue. Include:
- objective and reason;
- exact files/systems involved;
- required input references;
- constraints and non-negotiable rules;
- expected output format;
- tests/render evidence required;
- decisions that must be escalated to the user;
- acceptance criteria.

Do not imply the other agent has been consulted until it has actually been done. If the user is already in VS Code and expects to use another agent, make the hand-off actionable rather than attempting to execute code in the wrong environment.

## Incremental implementation
Build a small vertical slice that proves the architecture. Suggested order:
1. scene/shot schema and deterministic timeline;
2. greybox scene and continuously moving camera;
3. one hero character rig and stable 2D appearance through a turn;
4. foot planting and one real hand/prop interaction;
5. one detailed hero environment asset;
6. shared lighting and day/night test;
7. persistent world interaction;
8. shot rendering and QA;
9. extend to additional characters, props and scenes.

Do not build every subsystem in parallel before the foundation is proven.

## Evidence per increment
Each implementation increment must include:
- changed files and rationale;
- exact command(s) run;
- pass/fail test results;
- representative stills or video;
- known limitations and remaining defects;
- user decision required, if any.

## Preserve the existing pipeline
Do not replace or delete bridge/card code as part of the new system without a separate migration plan and explicit approval. The new architecture should be isolated until it proves itself. Keep changes reversible and commit in small coherent units.
