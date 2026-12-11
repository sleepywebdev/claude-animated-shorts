# Progress Reporting and Production Dry-Run Protocol

**Status:** Required operating procedure for agents following the Production Master Guide.  
**Purpose:** Keep the user informed, surface consequential uncertainty early, and prevent an agent from silently making creative or architectural decisions.

This document applies during planning, implementation, visual production, review and hand-off. It does not authorise implementation by itself.

## 1. Progress updates are mandatory

The lead agent must give the user useful progress updates throughout the task. Do not disappear into a long sequence of tool calls or delegated work and return only with a final result.

Send an update:

1. **At the start:** restate the requested outcome, scope, what will not be changed, and the first actions.
2. **After each meaningful milestone:** report what was actually inspected, decided, completed or ruled out.
3. **Before a user decision:** explain the decision, why it matters, viable options and the consequence of delaying it.
4. **When blocked:** state the exact blocker, what has been tried, what is needed, and which work can safely continue.
5. **At a stage/approval gate:** provide the required evidence and ask for the specific approval needed before crossing the gate.
6. **At completion or hand-off:** summarise completed work, uncompleted work, tests/evidence, known limitations, outstanding questions and the next action.

Do not send empty status messages such as “still working” or “making progress”. Every update must contain new, verifiable information.

## 2. Progress update format

Keep updates concise and proportional to the task. Use this structure when useful:

- **Current stage:** where the work is in the production pipeline.
- **Completed since last update:** concrete work and evidence.
- **Current focus:** the immediate task.
- **Risks/blockers:** only real issues; say “none identified” when appropriate.
- **User input:** the exact decision needed, or “none needed at this point”.
- **Next checkpoint:** what will be shown or verified next.

For a substantial task, maintain a simple stage ledger with these statuses:

- Not started
- In progress
- Blocked
- Ready for review
- Changes requested
- Approved
- Complete

“Complete” means the stage's technical work and required evidence exist. It does not mean the user has approved it. Record user approval separately. Never mark an item approved on the user's behalf.

## 3. Ask questions only when the answer matters

Ask the user when missing information could materially change one or more of:

- the story, visual identity, style or reference interpretation;
- an asset's identity, proportions, construction or historically important details;
- architecture, data ownership or an irreversible implementation choice;
- shot composition, camera path, transition or a stated non-negotiable;
- a physical interaction or its persistent world consequence;
- rights, licensing, privacy or whether material may be committed;
- a visible quality/performance compromise;
- the scope, deliverable or approval authority.

Do not ask about routine, low-risk, reversible details that can be decided within the approved direction. Make a sensible choice, record it as an assumption, and expose it at the next relevant review if it affects the result.

Before asking, check the current conversation, approved documents, reference register and previous decisions. Do not ask the user to repeat information already supplied or approved.

## 4. How to ask

Ask **one clear question at a time**. Include:

1. what is unclear;
2. why it affects the result;
3. the reasonable options, if there are genuinely distinct options;
4. the recommended default, if one is justified;
5. what work must pause pending the answer.

Avoid broad questions such as “What do you want?” or a long questionnaire. Do not ask a question whose answer will not change the next action.

If several unrelated questions exist, ask the one that blocks the earliest dependent work first. Keep the others in the decision log and ask them only when they become relevant.

## 5. Proceeding while uncertainty remains

Classify uncertainty before acting:

- **Blocking:** cannot safely or correctly proceed without the answer. Pause the dependent task and ask.
- **Material but deferrable:** record it, continue only with independent work, and ask before the decision becomes irreversible or affects a review gate.
- **Low-risk/reversible:** choose a sensible default, record the assumption, and continue.
- **Already decided:** follow the approved direction; do not reopen it without new evidence that makes it unworkable.

Never conceal an assumption as a user-approved decision. Never use “the AI thought it was better” as permission to change direction.

## 6. Approval gates and review requests

At each approval gate, provide:
- the stage and exact item being reviewed;
- the evidence type (concept, model preview, runtime render, playblast or final render);
- what the evidence demonstrates and what it does not demonstrate;
- known defects or limitations;
- the exact approval or change request needed.

Do not cross a gate that requires user approval until approval is received. If the user requests changes, record them and return the item to “Changes requested”; do not treat partial feedback as approval of unrelated decisions.

A written plan, code diff, successful typecheck or generated concept image is not a substitute for a required runtime render or playblast.

## 7. Dry-run before substantial implementation

Before a new production pipeline or major vertical slice is built, perform a desk-based dry run using one representative story beat or shot. Do not create project code, models, textures, generated assets or renders during this exercise.

Walk the task through the actual documented sequence:

1. Brief/reference lock: identify required inputs, rights and unresolved interpretation.
2. Scene/shot planning: determine whether the story beat can be represented in the shot record and timeline.
3. Greybox: determine whether scale, coordinates, camera route, clearances and contact points can be specified.
4. Modelling: identify the geometry and component requirements and how each will be reviewed.
5. Materials: identify surface requirements independently of lighting.
6. Environment: identify the shared environment and continuity dependencies.
7. Interaction: specify initial state, event, physical/world-state change and final state.
8. Lighting: specify the required presets and how the same assets are checked under each.
9. Character: specify rig, pose, expression, contact and visual-identity tests.
10. Camera: verify continuous movement, framing, easing and transition feasibility.
11. Rendering/audio: identify reproducible settings, stems, cue timing and rights records.
12. QA/approval: identify the evidence, acceptance criteria, defects and user gate.

At every step ask: “Could an implementing agent follow this instruction without inventing a consequential decision?” If yes, move on. If no, record the exact ambiguity, its impact and the smallest clarification or specification needed.

## 8. Dry-run findings: resolve only demonstrated gaps

The desk review of the current documentation found the following implementation-readiness gaps. These are specification gaps, not evidence that the proposed visual direction is wrong.

### Gap A — Canonical shot data

**Resolved in documentation:** [Scene and Shot Planning Standard](SCENE_AND_SHOT_PLANNING.md) now defines the canonical shot-manifest contract, IDs, frame/time convention, required fields, validation and ownership. The implementation should represent this contract in the project's native typed format (TypeScript types are the default recommendation for this Three.js/Remotion repository), with one authoritative record consumed by preview, rendering, camera, animation, audio and QA. A serialised JSON export may be used for inspection or interchange, but must not become a second editable source of truth.

The manifest is a data contract, not a demand that every scene be 3D. Each scene explicitly declares its representation: reusable image/reference plate, layered 2D composition, 3D scene, or hybrid. Shots refer to the same scene and shared assets rather than duplicating background descriptions.

### Gap B — Scene continuity and persistent visual changes

**Resolved in documentation:** [Scene Continuity and Reference Workflow](SCENE_CONTINUITY_AND_REFERENCE_WORKFLOW.md) defines how a scene reference is reused and how only affected regions, layers, objects or geometry are changed over time. It does not prescribe full 3D simulation.

The scene may be an image/reference plate, layered 2D artwork, 3D environment or hybrid. The production system must preserve stable visual anchors (layout, perspective, lighting, character/prop identity and unaffected background regions), record each meaningful change, and carry the resulting visual state into later frames and shots. A hole dug into a reference background, for example, remains visible later without regenerating the entire background.

For deterministic rendering, each change is associated with a stable scene/asset ID and a frame/time or event. A frame or shot rendered independently must reconstruct the correct appearance from the approved scene reference plus all applicable changes up to that time. This can be achieved with masks, layers, compositing, generated image edits, 2D deformation, 3D geometry, cached states or a hybrid. Choose the least complex approach that meets the visual requirement. Physics is optional unless the action needs it; visible cause-and-effect and continuity are mandatory.

### Gap C — Shared progress and approval ledger

**Resolved in documentation:** [Production Ledger Template](PRODUCTION_LEDGER_TEMPLATE.md) defines a single project-level record for stage/shot status, evidence, user decisions, revisions and requested changes. Technical completion, evidence readiness and user approval are separate fields. The template is the shared record agents must update; chat progress messages are summaries, not the source of truth.

The ledger records status, owner, evidence links, revision/commit, review date, user decision and follow-up. No stage is marked approved without explicit user approval.

## 9. Dry-run boundary

A dry run is analysis, not implementation. Do not:
- edit executable code or production assets;
- create models, textures, generated images or audio;
- claim that a render, test or interaction has been completed;
- delete or replace existing systems;
- make unresolved creative/architectural choices on the user's behalf.

The output is a concise readiness report: steps that are sufficiently specified, genuine gaps, decisions that are actually blocking, and the recommended next smallest action.
