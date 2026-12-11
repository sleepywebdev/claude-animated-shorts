# Environment and Terrain Standard

## World coherence
Build locations as continuous environments with consistent scale, terrain, perspective, horizon, lighting and style. Avoid disconnected props floating on an empty plane unless the composition intentionally calls for it.

## Terrain and ground
Terrain must have the shape required by the story and camera. Roads need convincing edges, shoulders, slopes, surface variation, cracks, stones, markings and transitions into roadside terrain. Fields and paths need variation in height, colour, density and silhouette. Use geometry where terrain shape or interaction requires it; use textures/instancing where detail is distant and static.

## Vegetation
Trees need designed trunk and branch structure, varied canopy silhouette and foliage distribution. Grass and low vegetation need controlled clumping, height variation, colour variation and natural density. Avoid repeated identical meshes, obvious billboard edges and a generic green sphere on a stick. Distant vegetation may be cheaper only if camera movement cannot expose the simplification.

## Background and atmosphere
Plan horizon, distant terrain, buildings, clouds, haze and atmospheric depth in relation to the camera path. Avoid empty gaps that appear during camera movement. Ensure parallax and depth cues remain coherent.

## Persistent world state
Environment changes caused by action must persist: tracks, holes, dirt piles, grooves, broken branches, displaced debris, spills and damage. Maintain a state representation that can be rendered consistently from subsequent angles.

## Scene dressing
Every visible object should have a reason and correct scale. Do not clutter the frame with random props. Hero objects receive full detail; background objects receive enough detail to retain intentional silhouettes and material quality.

## Acceptance
Review from every shot camera and along each camera path. Check ground contact, horizon, repeated patterns, vegetation silhouettes, environment continuity, scale and persistent marks.
