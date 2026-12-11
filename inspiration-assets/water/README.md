# Water — Inspiration Asset 001

**Status:** Adjustable water appearance study; not an approved final art direction.  
**Purpose:** A reusable water surface that can be adapted to the requirements of an individual short.

## Look

The current direction is muted natural grey-green water that is slightly transparent, with a strong, mirror-like reflection of the surrounding sky and objects. Reflections should dominate the surface appearance, while subtle wave movement gently distorts them so it still reads as water rather than a perfectly flat mirror. Keep the muted grey-green body colour visible beneath the reflections.

Keep this look adjustable for the scene. A lake, river, ocean, puddle or stylised body of water may need different colour, transparency, wave scale and reflection strength. References should inspire the result, not lock every scene to one appearance.

## Construction

- A subdivided plane is displaced by a small number of smooth, deterministic waves.
- The surface uses a muted grey-green colour gradient, with darker colour toward the distance/depth.
- The material is slightly transparent and uses the scene's dynamic environment map for visible reflections.
- The preview retains the original lighting presets and their shared sun direction, visible sun and renderer-generated shadows.
- Clicking/tapping the surface adds a simple expanding ripple.

The implementation stays intentionally straightforward. It does not add layered normal maps, extra wave systems or a full fluid simulation.

## Run online

1. Open this folder in StackBlitz:
   https://stackblitz.com/fork/github/sleepywebdev/claude-animated-shorts/tree/codex/production-skill/inspiration-assets/water?startScript=dev
2. Wait for dependencies to install and the Vite preview to start. If it does not start automatically, run:
   npm run dev -- --host 0.0.0.0

## Run locally

From this directory:

    npm install
    npm run dev

For a production build:

    npm run build
    npm run preview

## Review checklist

- [ ] Water reads as muted grey-green rather than bright blue.
- [ ] The surface is slightly transparent and has visible reflections.
- [ ] Reflections are strong and mirror-like, gently distorted by the waves.
- [ ] Wave motion stays smooth and restrained.
- [ ] The look can be adjusted to suit the actual scene.

## Limitations

- This is a finite surface with authored waves, not a fluid simulation.
- Refraction, underwater caustics, foam, buoyancy and wakes are not implemented.
- This is a standalone Vite preview and is not integrated into the short-rendering pipeline.
