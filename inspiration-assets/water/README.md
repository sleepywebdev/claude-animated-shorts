# Water — Inspiration Asset 001

**Status:** Updated material/look-development study; still awaiting visual review and approval.  
**Purpose:** A reusable water surface that can be adapted to the needs of an individual short.

## Creative target

Water must read as water, not as a solid blue or turquoise sheet. The surface should visibly reflect its surroundings and light, with reflections broken and animated by the moving surface. The overall look should feel fluid and dimensional, with both broad wave movement and fine surface detail.

This is a starting point, not a fixed look. Change the shape, colour, wave scale, transparency, roughness, reflections, shoreline, foam and interaction when the scene calls for something different: calm lake, fast river, ocean swell, shallow stream, muddy water, frozen surface, stylised/cartoon water, rain, waterfall or underwater shot.

Use the user's reference photos as the visual guide when they are available to the production agent. Do not claim an exact match without comparing an actual render against those references. References are inspiration and may be adapted to the scene.

## How this version is built

The water is treated as a real surface first, then given its appearance:

- **Surface shape:** a subdivided plane carries deterministic, overlapping waves. Broad waves move the geometry itself, including a small amount of horizontal crest movement.
- **Fine surface texture:** two seamless, procedural normal maps add different scales and directions of small ripples. They move independently so the surface does not look like a static repeated pattern.
- **Reflective material:** a physically based water material uses a low, stable roughness, a clear reflective top layer and the live scene environment. The normal detail distorts reflections across the moving surface.
- **Environment reflections:** a dynamic cube-camera capture reflects the actual sky, visible sun and nearby scene elements. The water is hidden during capture to avoid recursive self-reflection.
- **Water colour:** subdued teal-to-deep-blue tint supports the reflected environment rather than overpowering it. It is a base surface colour, not a painted-on reflection.
- **Lighting separation:** lighting presets change the sky, sun, fill light and exposure. They do not secretly change the water's base roughness or texture to fake a different time of day.
- **Interaction:** clicking/tapping the surface adds a deterministic expanding ripple. This is a preview interaction; production interactions should be driven by the shot timeline and saved scene state.

## The five-step process applied

1. **Plan:** define what kind of water the shot needs and study the references for reflection, movement, colour and surface character.
2. **Block out:** use a plain surface and camera to establish the visible area, scale and viewpoint.
3. **Shape:** build the actual water surface and broad wave movement.
4. **Surface:** create the reflective material and layered fine texture; inspect whether reflections are clear, believable and appropriately distorted.
5. **Light and camera:** test the same material under the lighting looks and intended camera movement.

The technical choices above are only what this water study needs. They are not requirements for every scene or every kind of water.

## Lighting presets

The preview includes Daylight, Golden hour, Overcast and Night. Each preset changes the sun direction/colour/intensity, sky, fill and exposure. The water material remains the same, so its surface identity is not being rewritten to imitate lighting.

The sun direction controls the visible sun and directional light; the renderer calculates shadows from the scene. A later shared lighting system should own canonical preset definitions and pass the same light state to every object in a scene.

## Run online

1. Open this folder in StackBlitz:
   https://stackblitz.com/fork/github/sleepywebdev/claude-animated-shorts/tree/2b6ac4b9850826a39a7d033b2e0ae73a84cd7113/inspiration-assets/water?startScript=dev
2. Wait for dependencies to install and the Vite preview to start. If it does not start automatically, open the StackBlitz terminal and run:
   npm run dev -- --host 0.0.0.0
3. Compare the lighting presets, adjust wave intensity/speed, then click the water to create a ripple.

## Run locally

From this directory:

    npm install
    npm run dev

Vite prints a local URL (normally http://localhost:5173). For a production build:

    npm run build
    npm run preview

## Visual review checklist

- [ ] At a glance, the surface reads as water rather than a solid coloured plane.
- [ ] The sky, sun and nearby environment are clearly reflected on the water.
- [ ] Reflections bend and break naturally with the broad waves and fine ripples.
- [ ] Reflections remain visible at grazing angles and do not become a uniform opaque tint.
- [ ] Surface detail has more than one scale and does not look like obvious repeating stripes.
- [ ] The water remains believable in wide, medium and close views.
- [ ] The same material remains coherent under daylight, golden-hour, overcast and night lighting.
- [ ] The lighting presets do not alter the underlying water texture or roughness.
- [ ] The water does not shimmer, flicker or show recursive reflection artifacts.
- [ ] The render has been compared against the user's actual reference photos before visual approval.
- [ ] Actual project-renderer integration is verified before calling this production-ready.

## Known limitations

- This is a finite surface with authored waves, not a full fluid simulation.
- Physically accurate refraction, underwater caustics, volumetric absorption, shoreline wetting, breaking-wave foam, buoyancy and wake simulation are not implemented.
- The colour gradient is a visual depth cue, not measured water depth.
- Reflection capture is updated periodically for preview performance, not on every rendered frame.
- This is a standalone Vite preview. It has not been integrated into the Remotion/Three.js short-rendering pipeline.
- No final visual approval is claimed until the updated preview has been run and compared against the reference photos.
