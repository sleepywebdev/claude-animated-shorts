# Scene Continuity and Reference Workflow

## Purpose
Preserve a coherent scene over time without requiring every project to build or simulate a complete 3D world. The scene is a reusable visual foundation. It may be an image/reference plate, layered 2D artwork, a 3D scene or a hybrid.

## Core rule
Establish the scene once and reuse it. Do not regenerate or rebuild an unchanged background for every frame. Each shot and frame should start from the approved scene reference and apply only the changes needed for that moment.

The goal is continuity of the visible result, not a specific rendering technology.

## Scene representation choices
Choose the simplest representation that meets the required visual quality and camera movement:
- **Image/reference plate:** reuse an approved background image; use local edits, masks, inpainting or compositing for changes. Suitable when perspective and camera range are limited.
- **Layered 2D scene:** separate background, midground, foreground, characters, props and changeable regions into reusable layers. Suitable for controlled parallax, camera pans/zooms and local edits.
- **3D scene:** use geometry, materials and lighting when depth, orbiting camera movement, occlusion or physical interaction requires it.
- **Hybrid:** combine plates/layers with selected 3D assets, projected elements or composited generated edits. This is a valid default when it preserves quality while avoiding unnecessary reconstruction.

Do not assume the entire environment must be 3D because some elements are 3D. Do not assume an image plate can support an unrestricted orbit or unseen camera angle. If the planned camera exceeds what the chosen representation can credibly show, extend the reference, add layers/geometry, use a hybrid, or ask the user before materially changing the visual approach.

## Scene reference record
Each scene must identify:
- stable scene ID and representation type;
- authoritative reference/background asset IDs and provenance;
- intended camera range and perspective constraints;
- reusable layers/elements and their stable IDs where applicable;
- visual anchors that must remain consistent (layout, horizon, architecture, vegetation, lighting, colour palette, scale);
- editable regions and protected/unaffected regions;
- entry state and any intentional reset or alternate-take branch.

## Visual change record
Every meaningful change must be recorded against a stable scene/asset ID and a frame/time or event. Record:
- target scene, asset, layer or region;
- when the change begins and whether it evolves over time;
- operation/result (e.g. hole appears, dirt pile accumulates, door opens, object moves, surface is damaged);
- source/causal action and contact point where relevant;
- final visible state;
- dependencies on earlier changes;
- whether the change is reversible, branch-specific or an intentional reset.

Examples:
- Digging: modify the ground region to show a depression and displaced dirt. Particles may supplement the change. The background outside the affected region remains visually consistent.
- Breaking a sign: replace or deform the affected sign region and retain the broken state in later frames.
- Moving a chair: preserve the chair's new position in subsequent frames; do not redraw it at its original position in the next shot.
- Spilling liquid: add and extend a persistent spill layer/region with a consistent source and spread.

## Deterministic reconstruction
A frame or shot must be reproducible even when rendered by itself or out of chronological render order.

For a requested frame:
1. Load the approved scene reference and its required reusable assets.
2. Determine the active shot and frame from the canonical manifest.
3. Apply all applicable visual changes/events up to that frame in the declared order.
4. Apply character/prop poses, camera movement, lighting/look and compositing for that frame.
5. Render the result without mutating the source reference or depending on a previous frame having been rendered first.

Use cached checkpoints or flattened intermediate results when useful, but they must be reproducible from the reference and change records. A cache is an optimisation, not the only record of the scene's state.

Alternate takes must branch from a known scene state and must not contaminate the approved take. A revision to an earlier action must invalidate/rebuild dependent later states.

## Protecting continuity
At each frame/shot boundary, check:
- background identity, layout, perspective and horizon;
- unaffected regions have not drifted or been regenerated inconsistently;
- changed regions retain their shape, location, scale and visual style;
- characters and props retain identity, proportions, costume and state;
- shadows, lighting direction and colour treatment remain coherent;
- camera movement stays within the representation's supported range;
- occlusion, contact and depth cues remain credible.

Use masks, layers, reference images, image-to-image edits, geometry, compositing, cached states or other tools as appropriate. Tool choice is an implementation decision based on the shot; no one technique is mandatory.

## Physical interaction versus simulation
A visible interaction must have a convincing cause and persistent visual consequence. It does not automatically require a full physics simulation.

Use full or partial simulation when dynamics, collision timing, deformation or secondary motion materially benefit from it. Use authored animation, compositing, local image edits, masks, layer transforms or procedural geometry when those produce a better controlled result. Particles alone do not satisfy an interaction whose consequence should remain visible.

## Camera and reference limitations
The approved camera rule still applies: camera motion is deliberate and smooth, even when subtle. However, camera freedom depends on the representation. A 2D plate may support a pan, zoom or modest parallax but not a convincing 180-degree orbit. Do not fake missing views by stretching or hallucinating inconsistent backgrounds. Identify the limitation during shot planning and propose a reference extension or hybrid solution. Ask the user before switching to a materially different visual direction.

## Acceptance tests
A continuity proof should demonstrate:
1. the same scene reference reused across multiple frames/shots;
2. a local change introduced during an action;
3. the change persists in a later frame/shot;
4. unaffected background regions remain stable;
5. a later frame can be rendered independently and matches the chronological result;
6. an alternate take/reset does not alter the approved take;
7. camera movement remains credible for the chosen scene representation.

The test may use image-based, layered 2D, 3D or hybrid implementation. It must show actual rendered evidence before user approval.
