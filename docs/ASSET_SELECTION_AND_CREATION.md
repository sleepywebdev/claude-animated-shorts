# Asset Selection and Creation Policy

## Purpose
Asset sourcing is an optional method inside modelling, not the production pipeline itself. Do not over-focus on finding assets at the expense of geometry, materials, interaction, lighting, animation and camera quality.

## Choose the best method
For each asset, decide between custom procedural geometry, custom authored geometry, premade model, or a hybrid. Choose based on visual quality, controllability, required motion, interaction, style match, delivery time and licence.

## Acceptance criteria for premade assets
Inspect:
- silhouette and proportions from all required angles;
- geometry density and topology;
- UVs, textures, normals and material quality;
- scale, origin and axis;
- separate moving components and pivots;
- rig/animation support where needed;
- Three.js import compatibility and texture paths;
- polygon/texture cost;
- licence, attribution and redistribution rights.

A model that is technically importable but visually mediocre is not acceptable. Do not choose a free asset simply because it saves time. Improve it or build a better one.

## Research and user consultation
For unfamiliar or historically specific objects, research reliable visual references. If the exact design is ambiguous, present a few relevant reference images/links and ask the user before committing to a design. Do not fabricate details and imply they are historically accurate.

## Provenance
Record source URL, author, licence, attribution, modifications and included dependencies for every external asset. No unknown-rights model, texture, sound or font may enter final output.

## Performance
Optimise after visual approval. Use LODs, instancing, texture atlases and geometry reuse where they do not compromise visible quality. Measure actual render cost; do not pre-emptively degrade hero assets.
