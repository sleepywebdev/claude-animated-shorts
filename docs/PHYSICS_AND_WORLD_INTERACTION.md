# Physics and World Interaction Standard

## Principle
The scene must respond to actions. An effect that looks energetic but leaves the world unchanged is not a completed interaction when the story implies physical change.

## Choose implementation by requirement
Use rigid-body physics for collisions and dynamic motion that benefit from simulation. Use kinematic animation for controlled story actions. Use constraints for grips, hinges and attachments. Use procedural mesh/terrain deformation for cuts, dents, holes and other local changes. Hybrid systems are encouraged when they are deterministic and visually convincing.

Do not simulate everything merely for technical purity. Equally, do not fake required consequences with particles alone.

## Reusable interaction primitives
Implement reusable, testable systems for:
- collision proxies and contact events;
- hand targets and grip/release constraints;
- foot planting and ground contact;
- hinges and articulated pivots;
- wheel/axle rotation;
- attachment points and parent-space transitions;
- deformable mesh regions;
- terrain editing and persistent surface marks;
- particle/debris emission linked to contact;
- object state snapshots across shots.

## Cause-and-effect requirements
Each interaction defines precondition, contact event, physical response, visual effects, final state and persistence.

Examples:
- Digging changes terrain geometry to create a depression and creates a displaced dirt pile. Dirt particles may accompany it but cannot replace the hole/pile.
- Cutting changes the target surface and leaves a groove, removed section or separated component. Sawdust and sparks are secondary evidence.
- Crashing changes the impacted object's transform or shape; a guardrail bends, a panel dents or a component breaks as appropriate.
- Spilling creates a persistent liquid area with a plausible source, direction and spread.
- Picking up an object requires reach, contact, grip and follow-through. The object then follows the hand until release.
- Opening a door rotates around a hinge with correct pivot and clearance.
- Driving links wheel rotation and vehicle movement; suspension/tyre contact should be addressed when visible.

## Determinism and continuity
Where possible, use deterministic simulation or bake/cache the result so renders are repeatable. Persist state between shots. Store a state snapshot at shot boundaries where simulation replay would otherwise be expensive or unstable.

## Validation
Test action from multiple camera angles and inspect before, contact, peak response and final settled state. Confirm there is no clipping, teleporting, unexplained reset, detached debris or effect that precedes its cause. Confirm next-shot continuity.
