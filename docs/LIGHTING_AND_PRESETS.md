# Lighting and Presets Standard

## Shared lighting model
Environment and characters must respond to the same scene lighting. Avoid a character shader or painted shading direction that visibly contradicts the sun, headlights or practical lights.

## Lighting rig
Support:
- global/environment illumination;
- directional sun or moon key light;
- fill/bounce contribution;
- local practical lights;
- cast shadows and contact shadows;
- ambient occlusion where appropriate;
- reflections/highlights on glass and metal;
- atmospheric fog/haze and cloud shadows where required;
- controlled exposure and tone mapping.

## Presets
Minimum reusable presets:
1. Daylight.
2. Overcast.
3. Warm late afternoon/sunset.
4. Night.
5. Moonlit night.
6. Storm/dark weather when required.

A preset is a lighting/environment configuration, not a material replacement. Switching presets must not rewrite base textures, albedo, roughness or object identity.

## Night and practical lights
Headlights must illuminate nearby geometry and ground, not merely glow. Local lights need plausible range, falloff, direction and shadow behaviour. Ensure important characters remain readable without making them appear self-lit independently of the world.

## Character integration
White face shading/highlights, clothing, accessories and cast shadows must track the same light direction. Test face readability and silhouette under all presets. Do not bake a fixed sun direction into a texture if the scene sun moves.

## Acceptance
Render identical camera/asset states under each required preset. Check colour continuity, shadow direction, highlight response, face readability, exposure, fog and practical-light contribution.
