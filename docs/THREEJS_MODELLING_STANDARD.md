# Three.js Modelling Standard

## Quality principle
Final models must be designed assets, not dressed-up blockout proxies. Geometry must communicate the correct object through silhouette, proportions, component layout and material response before fine detail is considered.

## Modelling hierarchy
1. Primary silhouette and proportion.
2. Secondary structure and independently moving components.
3. Tertiary details visible at the intended camera distance.
4. Surface details such as wear, seams, grain, decals and dirt.

## Shape and topology
- Use intentional geometry and sufficient subdivisions for the silhouette; do not over-subdivide invisible surfaces.
- Use bevels or softened edges where the art style requires them.
- Keep normals consistent; avoid accidental shading seams and inverted faces.
- Give visible surfaces appropriate thickness.
- Avoid z-fighting, floating details, self-intersections and stretched geometry.
- Use UVs or procedural coordinates deliberately; inspect seams and distortion.
- Separate parts that animate, collide, deform or need different materials.
- Place pivots at real mechanical/physical locations: hinges, wheel axles, joints and tool grips.

## Multi-view review
Inspect front, side, rear, three-quarter, top where relevant, and all shot cameras. If an asset rotates, test a complete turn. If a character touches it, test the contact pose. If the camera approaches it, inspect at close range.

## Hero versus background detail
Detail is allocated according to screen size, duration, movement and narrative importance. A background object may use lower geometry density, but its visible silhouette and materials must still look intentional. Never simplify a hero prop to an unrecognisable primitive.

## Asset integration
Imported assets must be checked for scale, axis, origin, topology, UVs, normals, materials, texture paths, animation, licence and performance. Remove unnecessary scene baggage, but do not destructively simplify before preserving a source copy. Use a consistent material and colour-management pipeline.

## Modelling decision
Choose among custom procedural geometry, authored mesh, a premade asset or a hybrid based on visual result. The best method is the one that meets the approved target. A free asset is not inherently suitable. If the object is unfamiliar or the target shape is ambiguous, research it and ask the user for a reference rather than guessing.

## Acceptance
A model passes only when it:
- reads correctly from every required camera;
- has correct silhouette and proportions;
- has no obvious placeholder geometry;
- has appropriate component separation and pivots;
- has clean shading and no visible geometry defects;
- supports required interaction and material assignments;
- fits the project's style and performance budget.
