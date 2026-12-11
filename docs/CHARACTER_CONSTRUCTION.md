# Character Construction Standard

## Target design
The character is a stable stylised illustration whose movement is driven by an articulated 3D rig or another approved construction that preserves the same visual identity through the required views and actions. Do not confuse a 2D visual style with a flat character card. The character must turn and pose coherently while retaining the approved graphic design.

## Character reference sheet — required before detailed construction
Create a clear character sheet for every recurring or visually important character before detailed modelling or rigging. Use the user's supplied frames as the source of truth for visible design details; do not invent unseen costume details and present them as established facts.

The sheet should show, at minimum:
- full-body front, side, rear and three-quarter views;
- a consistent neutral standing pose and matching proportions across views;
- head/face close-up with the defining facial features, hair and headwear;
- clothing layers, colours, garment boundaries, footwear and distinctive accessories;
- important props and how they are held or attached;
- a small expression set and key action poses when the story requires them.

Keep the same character identity, scale, outfit, silhouette and accessory placement across every view. Use neutral, readable presentation so the sheet can be used as a construction reference. If a view cannot be established from the supplied material, mark it as an interpretation for review rather than silently treating it as confirmed.

The character sheet is a design/reference deliverable, not proof that a working rig exists. Obtain user review of the design before building a complex character system. Update the sheet when the approved design changes and preserve earlier approved versions.

## Rig foundation
Minimum hierarchy when an articulated rig is appropriate:
- root/pelvis;
- spine and chest;
- neck and head;
- left/right shoulder, upper arm, elbow, wrist and hand;
- left/right hip, upper leg, knee, lower leg, ankle and foot.

Add fingers, toes, jaw, facial controls and accessory anchors only when required. Keep joint names, rest pose, axis convention and bone lengths stable. Use FK for authored motion and IK for contacts/foot planting.

## Invisible-cylinder wrapping concept
The user's design analogy is an invisible cylinder or rounded body volume with the clothing/accessory design wrapped around it. Rotating the invisible form reveals different sides of the same outfit. The cylinder is only a conceptual construction guide and must never appear in the final render.

The implementation can use:
- cylindrical/parametric coordinates for torso or head surface regions;
- a skinned surface or mesh that follows the rig;
- view-dependent 2D projection/deformation;
- layered 2D shapes attached to a 3D proxy volume;
- a hybrid that gives the best stable result.

The output must show correct front, side, three-quarter and back views. Clothing colours, garment boundaries, silhouette, buttons/straps, hats, hair and accessories must travel with the character and compress naturally toward the far silhouette edge. Do not simply mirror the front artwork or leave the costume as a flat billboard.

## Priorities
First solve recognisable silhouette, proportions, colour blocks, clothing shape, hair, hats and accessories. Fabric wrinkles are secondary and should not distract from these requirements. Add folds only where they clarify bending or motion.

## Face and identity
Preserve head shape, facial spacing, eye style, outline weight and identity across frames. Facial features should be parameterised and capable of expression blending. White face shading and highlights respond to scene lighting while keeping the style readable.

## Character review set
For each character, produce:
- the approved character sheet;
- front, side, rear and three-quarter turntable;
- neutral pose and key action poses;
- walk cycle and planted-foot test;
- reach/grip test with a real prop;
- sit/crouch/fall test if required;
- day, sunset and night lighting renders.

## Acceptance
The reference sheet is internally consistent and user-reviewed. No visible cylinder/proxy. No costume sliding, popping or mirrored-front artefacts. Identity and proportions remain stable through turns. Accessories remain attached. The character receives and casts appropriate light/shadow and supports the approved actions.
