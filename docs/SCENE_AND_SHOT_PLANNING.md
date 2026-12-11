# Scene and Shot Planning Standard

## Purpose
Lock story, staging, continuity and camera intent before detailed production. The plan is the contract used by modelling, image/reference preparation, compositing, animation, lighting, audio and QA.

## Scene versus shot
A **scene** is a continuous story/location/time unit. A **shot** is one camera composition over a defined frame range. One scene can contain multiple shots while sharing its scene reference, environment elements, characters, props and visual state.

A scene is **not required to be a fully simulated 3D world**. Its representation is chosen to suit the shot and may be:
- a reusable image/reference plate;
- a layered 2D composition;
- a 3D environment;
- a hybrid of image plates, 2D layers, 3D elements and compositing.

Do not rebuild an unchanged background for every frame or shot. Establish the scene reference once, reuse it, and modify only the elements/regions that need to change. A later camera angle may require extending or adapting the reference; do not silently create an inconsistent replacement.

## Canonical shot-manifest contract

The project must have one authoritative scene/shot manifest. For this Three.js/Remotion repository, the default implementation recommendation is a typed TypeScript data model in the new pipeline, because it can be consumed directly by the project tooling. A JSON export may be generated for inspection/interchange, but it is not a second editable source of truth. If repository inspection demonstrates a better native format, document the reason before changing this recommendation.

All systems must read the same manifest or a derived representation generated from it. Preview, camera, animation, scene/reference composition, audio timing, rendering and QA must not maintain independent copies of shot timing or IDs.

### IDs and versioning
- Use stable, unique, human-readable IDs: `scene_<slug>`, `shot_<scene-slug>_<sequence>`, `asset_<slug>`, `cue_<slug>`.
- IDs remain stable when descriptions or timings change. Do not use array positions as identity.
- Every manifest declares `schemaVersion`, `projectId`, `frameRate`, `resolution` and `aspectRatio`.
- Increment `schemaVersion` when the contract changes incompatibly; document migrations.
- A shot belongs to exactly one scene. Shared assets are referenced by ID, not copied into each shot.

### Time convention
- Integer frame numbers are authoritative for frame-accurate events.
- Use a zero-based, inclusive `startFrame` and exclusive `endFrame` convention: the shot renders frames `startFrame <= frame < endFrame`.
- Derive seconds from frame numbers and the project's locked frame rate; do not separately round and store competing timing values.
- Every action beat, camera key, visual change and audio cue uses this same frame domain.
- A timestamp supplied in seconds is converted once at manifest ingestion using the declared frame rate and a documented rounding rule.

### Required project and scene fields
The project record must identify:
- `schemaVersion`, `projectId`, `frameRate`, `width`, `height`, `aspectRatio`;
- ordered scene IDs and the active production revision.

Each scene record must identify:
- stable `sceneId`, title/story purpose and ordered shot IDs;
- scene representation: `imageReference`, `layered2D`, `threeD` or `hybrid`;
- reference/background asset IDs and source/provenance;
- location, time/weather/look state where relevant;
- shared character, prop and environment asset IDs;
- continuity entry state and any explicitly approved reset/branch.

### Required shot fields
Each shot record must include:
- stable `shotId`, `sceneId`, `startFrame`, `endFrame`;
- narration/audio passage and story purpose;
- scene-reference IDs and any allowed modifications/crops/reframes;
- characters present and their initial/final transforms or screen-space positions, facing, pose and gaze;
- action beats with exact frame ranges;
- expression/emotion beats and transition timing;
- props and their initial/final transforms and visual state;
- hand/foot contact targets and interaction constraints;
- foreground, subject, background and screen-space composition;
- camera start/end transforms, target, lens/FOV, path, easing and focus (or the equivalent 2D pan/zoom/reframe);
- transition in/out and continuity requirements;
- lighting/look preset and local practical lights;
- visual changes, masks/layers/geometry affected and resulting state;
- VFX and particle cues, which supplement rather than replace required visible changes;
- SFX cue IDs and exact action alignment;
- asset dependencies, reference IDs and approval status;
- shot-specific acceptance checks.

### Optional fields
Fields not relevant to the declared scene representation may be omitted. For example, a layered 2D shot need not invent 3D transforms, and a static image reference need not have geometry metadata. Use representation-specific typed variants rather than filling irrelevant fields with placeholders.

### Validation
Before a shot can enter greybox/blockout or visual production, validate:
1. all IDs are unique and every referenced scene, asset, shot and cue exists;
2. every shot belongs to a valid scene and frame ranges are positive and non-overlapping unless overlap is explicitly declared;
3. frame rate and output dimensions are declared once at project level;
4. every shot has a scene representation and a usable reference/source;
5. all action, camera, visual-change and audio events use valid frame numbers within the shot or explicitly declared cross-shot range;
6. required character/prop continuity entry and exit states are specified;
7. transitions and dependencies are resolvable;
8. approval state is represented without treating an unreviewed item as approved.

Validation errors block the dependent render; warnings are recorded and may proceed only when they do not change the approved result.

## Timeline and beat mapping
Use the single canonical timeline. Convert narration timestamps to frames using the locked frame rate; avoid separately rounded timing values in different systems. Every action, camera move, facial beat, prop state change, scene modification and sound cue references the same frame/time domain.

An action is decomposed into anticipation, execution, contact/impact, follow-through and settle where applicable. Do not compress these phases into one generic animation if the action needs readable weight or cause/effect.

## Storyboard and camera intent
Storyboard every shot with a readable composition and a short description of the camera move. Camera movement must be planned before detailed production and tested in the chosen scene representation. The camera must always move, even subtly, unless the user explicitly approves a static exception. The plan must not prescribe hard cuts or abrupt camera jumps by default.

## Continuity ledger
Maintain a per-scene continuity record for:
- character positions, facing, pose and costume state;
- prop transforms and open/closed/broken/held states;
- changed image regions, masks, layers, terrain marks, damage, spills and debris;
- scene reference identity, crop/reframe, perspective and lighting/look;
- camera direction and screen direction;
- object/character hand-offs between shots.

If a shot changes a state, later frames and shots inherit the change unless the script explicitly reverses or resets it. The continuity record describes the visible result, not a mandatory simulation technology.

## Example shot record (illustrative contract)
```yaml
schemaVersion: 1
projectId: sample_short
frameRate: 30
scene:
  sceneId: scene_grassy_field
  representation: imageReference
  referenceAssetId: asset_grassy_field_bg
shot:
  shotId: shot_grassy_field_002
  sceneId: scene_grassy_field
  startFrame: 240
  endFrame: 540
  referenceAssetIds: [asset_grassy_field_bg]
  characters:
    - id: character_main
      actionBeats:
        - frames: [240, 300]
          action: raise_shovel
        - frames: [301, 480]
          action: dig
  visualChanges:
    - id: change_hole_01
      target: asset_grassy_field_bg
      frames: [360, 480]
      operation: modify_ground_region
      resultState: hole_and_displaced_dirt_visible
  camera:
    movement: slow_dolly_and_reframe
    easing: smooth_cubic
  audio:
    - cueId: cue_shovel_contact
      frame: 365
```

This is an illustrative human-readable view of the contract, not a demand to use YAML at runtime.

## Shot plan validation
Before greybox or equivalent layout approval, confirm:
1. every narration beat has a visual treatment;
2. every action has enough screen time to read;
3. the camera can reach each planned composition without an unapproved cut;
4. contact points and object clearances are feasible for the chosen representation;
5. all shared scene references, assets and dependencies are identified;
6. shot transitions preserve spatial and temporal continuity;
7. all ambiguous visual references are resolved with the user.
