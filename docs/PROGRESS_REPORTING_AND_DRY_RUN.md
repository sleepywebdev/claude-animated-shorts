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

### Gap A — Canonical shot data is not fully defined

The master guide specifies the information each shot needs and includes an illustrative YAML record. The hand-off requires a scene/shot schema, and the audit recommends a structured manifest. However, no document yet establishes the canonical machine-readable format, required fields, validation rules, ID conventions or which systems must read it.

**Why it matters:** the shot planner, renderer, camera tooling, animation, audio cues and QA could each create separate versions of timing and shot data. That would cause mismatched frames, camera paths and sound events.

**Needed before implementation:** define one canonical scene/shot manifest (JSON or typed equivalent), its required/optional fields, frame/time conventions, stable IDs, validation, versioning and ownership. Renderer, preview tools and QA should consume that same source rather than duplicating or reverse-engineering it.

### Gap B — Persistent world-state continuity needs an explicit evaluation model

The guide correctly requires damage, terrain changes, spills and moved objects to persist across shot boundaries. It does not yet specify how the state is represented and evaluated when shots overlap, render out of order, are re-rendered independently or need to begin from a reproducible checkpoint.

**Why it matters:** a shot rendered by itself could show an intact prop while the preceding shot leaves it damaged; rendering frames in a different order could produce different results.

**Needed before implementation:** define deterministic event/state ownership and time evaluation. Specify how initial state, timed events, resulting state, shot-entry state and checkpoints are derived; how a shot can be rendered independently; and how resets/alternate takes are isolated. A full simulation framework is not prescribed—the data contract is.

### Gap C — Stage completion and user approval are not represented separately in one shared ledger

The documents define approval gates and warn against false completion claims, but they do not establish one consistent stage/shot status record that distinguishes work completed, evidence ready, user approval, requested changes and final completion.

**Why it matters:** an agent could report a stage as “done” because code runs even though its visual evidence has not been reviewed, or mistake a technical pass for user approval.

**Needed before implementation:** use a shared progress/approval ledger with the statuses and separate approval field defined in this protocol. Each gate should link to its evidence and record the decision, date/revision and requested changes.

## 9. Dry-run boundary

A dry run is analysis, not implementation. Do not:
- edit executable code or production assets;
- create models, textures, generated images or audio;
- claim that a render, test or interaction has been completed;
- delete or replace existing systems;
- make unresolved creative/architectural choices on the user's behalf.

The output is a concise readiness report: steps that are sufficiently specified, genuine gaps, decisions that are actually blocking, and the recommended next smallest action.
