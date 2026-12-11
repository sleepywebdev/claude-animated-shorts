# Water — Inspiration Asset 001

**Status:** Simple water appearance study; not an approved final art direction.  
**Purpose:** A reusable water surface that can be adapted to the requirements of an individual short.

## Look

This version deliberately returns to the earlier, simpler water surface. The colour is now a muted natural grey-green rather than bright blue/turquoise. It is opaque, with only a restrained hint of reflection. It should read as a solid-looking stylised water surface, not a mirror or a transparent glass sheet.

Keep this look adjustable for the scene. If the story needs a blue ocean, muddy river, reflective lake, stylised water or another treatment, adapt the colour and surface response to that shot rather than forcing one appearance everywhere.

## Construction

- A subdivided plane is displaced by a small number of smooth, deterministic waves.
- The surface uses a muted grey-green colour gradient, with darker colour toward the distance/depth.
- The material remains opaque. It has moderate roughness and a low reflection contribution, so highlights are subtle rather than glossy.
- The preview retains the original lighting presets and their shared sun direction, visible sun and renderer-generated shadows.
- Clicking/tapping the surface adds a simple expanding ripple.

This is intentionally a straightforward asset. It does not add layered normal maps, extra wave systems or complex reflection treatment.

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
- [ ] Surface remains opaque-looking.
- [ ] Reflections and highlights are subtle, not mirror-like.
- [ ] Wave motion stays smooth and restrained.
- [ ] The look can be adjusted to suit the actual scene.

## Limitations

- This is a finite surface with authored waves, not a fluid simulation.
- Refraction, underwater caustics, foam, buoyancy and wakes are not implemented.
- This is a standalone Vite preview and is not integrated into the short-rendering pipeline.
