# Scene and Shot Planning Standard

## Purpose
Lock story, staging, continuity and camera intent before detailed production. The plan is the contract used by modelling, animation, lighting, audio and QA.

## Scene versus shot
A **scene** is a continuous story/location/time unit. A **shot** is one camera composition over a defined frame range. One scene can contain multiple shots while sharing the same environment, characters and physical state.

## Required shot record
Each shot must include:
- IDs, frame range, duration and adjacent shot IDs;
- narration/audio passage and story purpose;
- location, time, weather and environment state;
- character roster, initial/final root transforms, facing, pose and gaze;
- action beats with exact timing;
- expression/emotion beats and transition timing;
- prop roster, initial/final transforms and state;
- hand/foot contact targets and interaction constraints;
- foreground, subject, background and screen-space composition;
- camera start/end transforms, target, lens/FOV, path, easing and focus;
- transition in/out and continuity requirements;
- lighting preset, key direction, practical lights and atmosphere;
- VFX, particles and actual world-state changes;
- SFX cue IDs and exact action alignment;
- asset dependencies, reference IDs and approval status;
- shot-specific acceptance tests.

## Timeline and beat mapping
Use a single canonical timeline. Convert narration timestamps to frames using the locked frame rate; avoid separately rounded timing values in different systems. Every action, camera move, facial beat, prop state change and sound cue references the same frame/time domain.

An action is decomposed into anticipation, execution, contact/impact, follow-through and settle where applicable. Do not compress these phases into one generic animation if the action needs readable weight or cause/effect.

## Storyboard and camera intent
Storyboard every shot with a readable composition and a short description of the camera move. Camera movement must be planned before modelling and tested in greybox. The camera must always move, even subtly, unless the user explicitly approves a static exception. The plan must not prescribe hard cuts or abrupt camera jumps by default.

## Continuity ledger
Maintain a per-scene ledger for:
- character positions, facing, pose and costume state;
- prop transforms, open/closed/broken/held states;
- terrain marks, damage, spills and debris;
- lighting/time/weather;
- camera direction and screen direction;
- object/character hand-offs between shots.

If a shot changes a state, the next shot inherits it. Explicitly document intentional resets.

## Shot plan validation
Before greybox approval, confirm:
1. every narration beat has a visual treatment;
2. every action has enough screen time to read;
3. the camera can physically reach each planned composition without an unapproved cut;
4. contact points and object clearances are feasible;
5. all shared assets and dependencies are identified;
6. shot transitions preserve spatial and temporal continuity;
7. all ambiguous visual references are resolved with the user.

## Example shot record (illustrative schema)
```yaml
shot_id: S03_SH02
scene_id: S03
frames: [420, 575]
narration: "The saw bites into the roadside barrier."
location_state: roadside_day
characters:
  - id: worker_A
    action_beats:
      - frames: [420, 450]
        action: raise_saw
      - frames: [451, 520]
        action: make_contact_and_cut
props:
  - id: saw_A
    state_before: held_idle
    state_after: held_running
  - id: barrier_A
    state_before: intact
    state_after: cut_groove_visible
camera:
  movement: slow_dolly_in_with_small_lateral_arc
  easing: smooth_cubic
  transition_out: continuous_follow
world_changes:
  - barrier_surface_cut
  - sawdust_accumulates_below_cut
audio:
  - cue: saw_start
    frame: 448
  - cue: saw_contact
    frame: 456
```
This schema is illustrative; adapt field names to the codebase, but preserve the information.
