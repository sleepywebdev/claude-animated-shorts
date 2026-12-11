# Physics and World Interaction Standard

## Principle
The scene must visibly respond to actions. An effect that looks energetic but leaves no required consequence in the later image/scene is not a completed interaction. This requirement is about visible cause-and-effect and continuity; it does **not** mean every project must use a full 3D simulation or even a fully 3D environment.

Follow [Scene Continuity and Reference Workflow](SCENE_CONTINUITY_AND_REFERENCE_WORKFLOW.md) for the authoritative rules on reusable scene references, local visual changes and deterministic reconstruction.

## Choose implementation by requirement
Choose the least complex approach that meets the shot's visual and motion requirements:
- rigid-body physics for collisions/dynamic motion that genuinely benefit from simulation;
- kinematic or authored animation for controlled story actions;
- constraints for grips, hinges and attachments;
- procedural mesh/terrain deformation for cuts, dents, holes and other local geometry changes;
- masks, layers, compositing or local image/reference edits for persistent changes to image-based or layered scenes;
- hybrid approaches when they improve quality or reliability.

Do not simulate everything merely for technical purity. Equally, do not fake required consequences with particles alone. A 3D interaction may be rendered into a reusable visual result; an image-based interaction may modify only the affected region. The technique is selected per shot and must preserve continuity.

## Reusable interaction capabilities
Where needed, build reusable, testable capabilities for:
- collision proxies and contact events;
- hand targets and grip/release constraints;
- foot planting and ground contact;
- hinges and articulated pivots;
- wheel/axle rotation;
- attachment points and parent-space transitions;
- deformable mesh regions;
- terrain editing and persistent surface marks;
- masks, editable regions and layer compositing;
- particle/debris emission linked to contact;
- scene-change records and reproducible visual-state checkpoints.

Not every project or shot requires every capability.

## Cause-and-effect requirements
Each meaningful interaction defines:
- precondition / initial visible state;
- acting character or source and intended contact point;
- action and contact timing;
- physical or visual response;
- resulting persistent visible state;
- any secondary effects;
- continuity requirements for later frames/shots.

Examples:
- **Digging:** change the ground appearance to show a depression and displaced dirt. This can be a local image edit, layered patch, deformed terrain or geometry. Dirt particles may accompany it but cannot replace the hole/pile.
- **Cutting:** change the target surface and retain a groove, removed section or separated component. Sawdust and sparks are secondary evidence.
- **Crashing:** change the impacted object's position or shape; a guardrail bends, a panel dents or a component breaks as appropriate.
- **Spilling:** create a persistent liquid area with a plausible source, direction and spread.
- **Picking up an object:** show reach, contact, grip and follow-through. The object then follows the hand until release.
- **Opening a door:** show rotation around a credible hinge/pivot with correct clearance. This may be authored or simulated.
- **Driving:** link wheel rotation and vehicle movement when visible; address suspension/tyre contact where the shot requires it.

## Determinism and continuity
The visible result at a given frame must not depend on which frames or shots happened to render first. Use the scene reference plus ordered visual-change records to reconstruct the correct state. Cache or bake expensive results where useful, but keep enough source information to reproduce them after an earlier shot changes.

Full simulation is optional. Deterministic visual reconstruction is mandatory whenever a change persists into later frames or shots.

## Validation
Test the action from the intended camera angles and inspect before, contact, peak response and final settled state. Confirm:
- the action visibly causes the result;
- the result persists in later frames/shots;
- unaffected scene regions remain stable;
- there is no clipping, teleporting, unexplained reset or detached debris;
- independently rendering a later frame reproduces the same state;
- the selected method is suitable for the scene representation and camera movement.
