# Inspiration Asset Library

This library contains visual and technical starting points for the production workflow. It is **not a catalogue of mandatory designs**. An agent must adapt, replace, combine or ignore an example whenever the requirements of the specific scene call for a different solution. The shot brief and approved visual direction always take priority.

## Asset-by-asset design process

For each new category:

1. Define what the audience must recognise and what the shot needs the asset to do.
2. Research the real form and relevant variants; record uncertainties and useful references.
3. Decide which parts need geometry, which can be materials/textures, and which need animation or persistent state.
4. Establish proportions, silhouette, major components, materials, interaction points and camera requirements.
5. Build a small, inspectable proof in the actual target runtime.
6. Render useful angles and lighting conditions; review before calling the example approved.
7. Record controls, limitations, integration notes and scene-specific adaptation options.

Do not skip design and reference work merely because a procedural model is quick to write. Do not call an asset production-ready until it has been inspected in the target renderer.

## Geometry versus textures

For objects whose identity depends on their shape, build the **actual model geometry**. This includes cars, aircraft, tanks, ships, trains, buildings, machinery, trees and other objects whose silhouette, thickness, depth, separate components, occlusion, camera angle or movement matter.

Textures and materials should describe the surfaces of those models: paint, metal, glass, rubber, wood grain, dirt, labels, weathering and fine detail. A texture must not stand in for a wheel, wing, turret, engine, window recess, door thickness or other feature that needs to read as real geometry from the planned camera.

Use a texture, decal, image reference or 2D layer instead when that is genuinely sufficient for the shot. The decision is based on what the camera and action require, not a blanket rule that everything must be 3D.

For reusable models, expose meaningful parameters and component structure where useful: proportions, body variants, wheel/track size, wing configuration, colour/material choices, named pivots, attachment points and animation controls. Keep random variation seeded and constrained by the design.

## Current categories

| Category | Status | Notes |
|---|---|---|
| Water | First study in progress | Procedural surface geometry, deterministic waves, PBR response, shared sun/shadows, reflection study and ripple interaction. |
| Trees and vegetation | Not started | Actual branch/trunk/foliage structure where the camera requires it; procedural variation should remain intentional. |
| Grass | Not started | Individual blades or authored patches where close shots need them; broader fields may use efficient instancing or layered representations. |
| Roads and terrain | Not started | Surface geometry, road profile, markings, kerbs, damage and persistent tracks as required. |
| Cars and road vehicles | Not started | Actual model geometry with separate wheels, windows, lights and moving parts where visible. |
| Tanks and military vehicles | Not started | Actual hull, tracks, turret, barrel and other defining components as geometry. |
| Aircraft | Not started | Actual fuselage, wings, tail, engines, landing gear and control surfaces as required. |
| Natural environments | Not started | Rocks, cliffs, sand, snow, clouds, rivers, shorelines and terrain. |
| Buildings and structures | Not started | Actual forms, openings, rooflines, structural details and reusable modules. |
| Materials and textures | Not started | Surface libraries that remain responsive to shared lighting rather than baking in scene-specific shadows. |
| Lighting and effects | Not started | Shared physical light sources and adaptable presets; fire, smoke, rain, fog, dust, debris and related effects. |

## Adaptation rule

An inspiration asset demonstrates one viable approach. It does not lock the art style, proportions, complexity, material, scene representation or implementation method for future shorts. If a shot needs muddy floodwater rather than clear lake water, or a stylised low-poly aircraft rather than a detailed realistic aircraft, adapt the asset accordingly and preserve only the requirements that still apply.

## Water study

See [Water — Inspiration Asset 001](water/README.md) for the first interactive implementation and its online preview instructions. It is a standalone study and has not yet been integrated into the Remotion short-rendering pipeline.
