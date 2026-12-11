# Production Master Guide — Articulated 2D Characters in Reusable Scenes

**Status:** Approved production direction; documentation only.  
**Runtime direction:** Remotion remains the render/composition host where the project already uses it. Use Three.js for 3D scene elements and rigs when a shot benefits from them; image references, layered 2D scenes and hybrid compositions are equally valid scene representations.  
**Audience:** the coding/production agent implementing the pipeline in the user's VS Code workspace.

This guide is the controlling production standard for the new target workflow. Read it before implementation, then read the specialist documents linked below. The existing bridge/card workflow is a separate, valid pipeline; do not silently replace it. The new workflow should be introduced as a distinct mode/skill or clearly isolated architecture so existing shorts remain reproducible.

**Operating requirement:** throughout planning and production, follow [Progress Reporting and Dry-Run Protocol](PROGRESS_REPORTING_AND_DRY_RUN.md). Give meaningful progress updates, ask one consequential question at a time when necessary, and complete a desk-based dry run before substantial implementation.

## 1. Non-negotiable production rules

1. **Camera is always alive.** Every shot has deliberate camera motion, even if extremely subtle: a slow push, drift, pan, tilt, orbit, crane, tracking move or controlled reframing. A static camera is permitted only if the user explicitly approves an exception.
2. **No hard cuts or jerks by default.** Camera movement and transitions use continuous, eased curves. No instantaneous position, rotation, focal-length or FOV jumps. When a story needs a location change, plan a continuous camera route or a smooth transition; if neither is appropriate, ask the user before using a cut or dissolve.
3. **Interactions create persistent visible changes.** If a character digs, cuts, spills, crashes, opens, breaks or moves something, the scene's visible state must change and remain changed in later frames/shots. This may be achieved through local image/reference edits, layers, compositing, geometry or simulation. Particles alone are not a substitute for a hole, dirt pile, groove, spill, dent, broken component or moved object.
4. **Do not silently choose a materially different approach.** If a better technical or visual approach is identified, explain the trade-off and ask the user before changing the approved direction.
5. **No placeholder-quality final assets.** Greybox primitives are for blocking only. Final assets must have intentional silhouette, proportions, geometry, materials, details and correct interaction points. A tank must read as a tank, not a rounded box; a tree must read as a designed tree, not a cylinder with a green sphere unless that is the intentionally approved style.
6. **Visual quality outranks convenience.** Use procedural geometry, authored geometry, modified premade models or a combination—whichever achieves the best result. Free/easy assets are not automatically acceptable. A premade asset must be exceptional in style match, geometry, material quality, scale and licensing.
7. **Plan every scene and shot before production.** Every shot must have a written visual and technical specification before detailed modelling or animation begins.
8. **Preserve continuity.** Reuse approved scene references and assets. Do not recreate unchanged backgrounds frame by frame. Character, prop, layout, lighting and interaction changes must remain consistent across shots unless the script explicitly changes them.
9. **Show the user actual results.** Do not treat a plan, code diff or technical explanation as visual approval. Present representative rendered frames, turntables, motion previews or playblasts at the approval gates.
10. **Do not hide uncertainty.** If a reference is missing, a model cannot be identified confidently, a visual target is ambiguous, or a task cannot be completed to the required quality, state that clearly and ask for what is needed.

## 2. The creative process

Use this simple five-step process for **every planned scene and shot**. Plan the whole short before detailed production begins.

1. **Plan every scene and shot.** Decide what the audience should see, what happens in each shot, how the shots connect, and what the camera needs to reveal. References guide the look; they are not templates to copy exactly.
2. **Block out the scene.** Use plain grey, untextured shapes to work out the layout, scale, staging and camera views. Keep this rough. Do not spend time decorating it.
3. **Create the actual models and shapes.** Replace the rough shapes with the forms the scene needs. Important objects must have recognisable, properly shaped forms. A car or aircraft that needs to read in 3D should be an actual model, not a flat image or a texture standing in for its shape.
4. **Add materials, textures and detail.** Give each surface an intentional appearance that suits the real-world material and the visual references. A flat colour or arbitrary gloss is not a finished material. Review the result so, for example, water looks reflective and fluid rather than like a solid coloured surface.
5. **Add lighting and finish the camera movement.** Light the scene coherently, then refine creative camera angles and smooth movement. Avoid sudden jerks and hard cuts by default.

Keep continuity between shots: reuse scene elements that are already right, and make changes caused by actions remain visible in later shots.

This is the creative process the AI should understand. It is not a requirement to use a specific application, rendering technique or complicated system. Choose the simplest method that delivers the intended result. The technical sections below are reference material for the parts that need them; they are not extra stages and their full checklists do not apply to every scene or asset. Keep explanations to the user clear and free of unnecessary jargon.

## 3. Supporting production guidance

The sections below explain particular requirements in more detail. Consult the relevant parts when needed; do not treat every technical detail as mandatory for every shot.

## 3. Stage 0 — Brief and reference lock

Before building, establish:
- intended audience, platform, aspect ratio, resolution, frame rate and target duration;
- script, narration text/audio, pronunciation, timing and story beats;
- visual style and explicit style exclusions;
- character identities, proportions, costume, accessories and approved views;
- a character reference sheet for each recurring/important character, showing consistent front, side, rear and three-quarter views, face/headwear, outfit, footwear, accessories and story-relevant props; mark details not supported by references as interpretations for review;
- scene locations, time of day, weather and environmental conditions;
- required props, physical actions, interactions and consequences;
- camera rules and transition permissions;
- music/SFX expectations and rights constraints;
- hardware/render-time constraints, if any;
- user approval points and who is authorised to approve code/visual changes.

Maintain a reference register. Each reference entry records its source, exact URL or file, what it is being used to establish (silhouette, material, motion, camera, lighting, etc.), any licence restrictions, and whether it is authoritative or merely inspirational. Do not infer missing views from a single image and present the inference as fact.

## 4. Stage 1 — Scene and shot planning

Break the narration into a sequence of scenes, then into individual shots. A scene is a continuous story/location unit; a shot is one camera composition and time range. Do not use one vague scene description to stand in for a shot plan.

Every shot record must specify:
- stable shot ID and scene ID;
- start/end time and frame range;
- narration/audio cue that motivates it;
- location and time/weather state;
- characters present and their initial/final transforms;
- character action, pose beats, expression beats and gaze targets;
- props and their initial/final physical state;
- interaction/contact points and expected world changes;
- composition, subject priority, foreground/midground/background;
- camera start/end transforms, lens/FOV, target, movement path and easing;
- intended transition in and out;
- lighting preset plus local practical lights;
- required VFX and environmental response;
- sound-effect cues tied to exact action beats;
- continuity dependencies from preceding/following shots;
- acceptance checks and user approval status.

Create a shot dependency map. Shared assets and environment sections should be built once and reused. If a later shot requires a new view, extend the shared asset rather than creating a visually inconsistent duplicate.

Plan camera movement at the storyboard stage: identify what the camera reveals, follows, conceals, emphasises or transitions between. In blockout, use temporary camera paths to verify the composition and spatial feasibility.

## 5. Stage 2 — Greybox/blockout

Use plain grey, untextured geometry. Boxes, rectangular prisms, low-detail cylinders and simple proxies are correct at this stage. The purpose is to establish coordinates, scale, layout, camera visibility, timing and physical feasibility—not final appearance.

For each scene:
- establish a consistent world unit scale and coordinate convention;
- define ground height, road/terrain slope, origin and major axes;
- block character root positions, facing directions and travel paths;
- block prop dimensions and interaction locations;
- block environmental boundaries and occluders;
- establish camera positions, target points, lens/FOV and movement paths;
- test whether every required action can occur without collisions or impossible reach;
- check foreground/midground/background separation and screen-space readability;- preserve the blockout transforms as the coordinate foundation for final assets.

Render every planned shot from its intended camera. A blockout is not approved because the scene looks plausible in a free-fly viewport; it must work from the actual camera angles and throughout the camera movement.

**Exit gate:** all planned shots are readable, scale is coherent, actions are physically possible, camera routes are feasible, and the user has approved the greybox/playblast. Do not begin detailed asset production while major staging is still changing.

## 6. Stages 3–4 — Model to final quality

Use a deliberate geometry hierarchy:

- **Primary:** silhouette, overall proportions, large masses and major planes.
- **Secondary:** structural components, openings, panels, limbs, wheels, branches, supports and separate moving parts.
- **Tertiary:** handles, seams, bolts, trim, rivets, stitching, grooves, edge bevels and other details visible at the final camera distance.
- **Surface detail:** material variation, decals, wear, dirt, scratches, grain, cracks, moss, foliage variation and fine texture.

For every recurring or visually important character, prepare and review a character reference sheet before detailed construction. The sheet is the visual source for consistent proportions, clothing, face, headwear and accessories across views; see [Character Construction Standard](CHARACTER_CONSTRUCTION.md).

Model from multiple views. Validate front, side, rear, three-quarter, top where relevant, and every shot camera. Do not optimise only for a single screenshot if the object rotates or is seen from multiple angles.

Separate components that need independent movement or physical response. A car needs wheels, doors, windows, mirrors, lights, seats, dashboard and steering controls as meaningful components. A tree needs a considered trunk, branch structure, canopy silhouette and foliage distribution. A saw needs a recognisable body, handle, blade and moving teeth/blade detail. The exact component list depends on the shot and reference, but the final result must look intentional.

Use bevels, thickness, correct normals, clean topology and controlled silhouettes. Avoid paper-thin surfaces unless the art direction calls for them. Avoid visible intersections, floating details, z-fighting, stretched UVs and geometry that collapses at oblique angles.

Asset sourcing is a production choice, not a mandatory step. Search for an existing model only when it can genuinely meet the target. Evaluate visual style, geometry, topology, UVs, materials, scale, rigging, polygon budget, file format, Three.js compatibility and licence. Modify it if needed. If no asset meets the bar, build it. Do not accept a mediocre model because it is free or quick.

## 7. Stage 5 — Materials and textures

Every visible surface must have an intentional material. Avoid default grey, flat single-colour surfaces, arbitrary gloss, obvious texture repetition, stretched maps and inconsistent roughness.

Use a consistent material system (for example, Three.js MeshStandardMaterial/MeshPhysicalMaterial or a controlled custom shader). Define colour-space handling, texture colour spaces, normal conventions, roughness/metalness ranges and tone mapping centrally.

Choose the surface method that best fits each asset:
- procedural textures for repeatable dirt, stone, grass, wood grain and noise;
- hand-authored texture maps for distinctive hero props;
- decals for signs, labels, road markings and local damage;
- vertex colours for broad organic variation;
- layered materials for painted metal, worn edges, glass, fabric and skin;
- geometry detail where silhouette or parallax matters.

Check materials under neutral lighting before tuning the scene lighting. Lighting must not be used to conceal poor materials. Conversely, do not bake a particular lighting preset into the base texture. The same asset must remain plausible under daylight, sunset and night.

## 8. Stage 6 — Environment and terrain

Establish the scene as a coherent reusable visual foundation, not a collection of disconnected props. The scene may be an image/reference plate, layered 2D composition, 3D environment or hybrid. Ground, road, fields, horizon, trees, signs, buildings, barriers and background elements must share scale, perspective, lighting and style. Reuse the approved background/reference across frames and shots; do not rebuild unchanged regions each time. Choose a representation that supports the planned camera movement. See [Scene Continuity and Reference Workflow](SCENE_CONTINUITY_AND_REFERENCE_WORKFLOW.md).

Ground/terrain needs shape and surface variation. Roads need edges, shoulders, markings, cracks, grooves, debris and contact with roadside terrain where the camera can see them. Vegetation should have varied silhouettes, branching, foliage density, scale and placement; avoid obvious repeated copies. Distant elements may use cheaper representations only if the camera cannot reveal the simplification.

Every object visible in a shot must be deliberately designed, even if some details are omitted at distance. The modelling budget is determined by camera distance, movement, duration and story importance—not by whether an object is technically background.

## 9. Stage 7 — Physical interaction and world state

Actions must create a persistent visible change in the scene, not merely spawn a temporary visual effect. The scene does not have to be a fully simulated 3D world: modify only the affected region/layer/reference or geometry as appropriate.

Examples:
- digging: the ground appearance changes to show a hole/depression and displaced dirt accumulates as a visible pile; this may be a local reference edit, layered patch, deformed terrain or geometry;
- cutting: a groove or cut appears in the surface; cut material separates or is removed; debris/sparks support but do not replace the cut;
- impact: the struck object changes position, bends, dents, breaks or deforms according to the action;
- spill: liquid has a source, direction, spread, surface contact and persistent final state;
- vehicle motion: wheels rotate, suspension responds, tyres contact the ground and the vehicle leaves appropriate tracks when required;
- door opening: door rotates around a real hinge pivot and respects clearance;
- pickup: the hand reaches a target, establishes contact/grip, then the prop follows the hand until released.

Use the simplest implementation that produces a convincing, coherent result. Full rigid-body simulation is not mandatory for every object. A hybrid of physics, constraints, authored animation and deterministic procedural deformation is acceptable, provided the result is genuinely stateful and not a cosmetic cheat.

Persist the visible result across frames and shot boundaries. A damaged barrier cannot be intact in the next camera angle unless repaired or reset by the story. Reconstruct any requested frame from the approved scene reference plus all applicable visual changes up to that frame, so rendering out of order gives the same result. Use local edits, masks, layers, compositing, cached states, geometry or simulation as appropriate; full simulation is optional. See [Scene Continuity and Reference Workflow](SCENE_CONTINUITY_AND_REFERENCE_WORKFLOW.md).

## 10. Stage 8 — Lighting

Separate materials from lighting. A lighting preset changes lights, environment illumination, atmosphere, exposure and shadow conditions; it must not permanently rewrite an object's base texture or material colour.

The lighting rig should support:
- global environment/ambient contribution;
- directional sun/moon key light;
- fill and bounce contribution;
- local practical lights (headlights, lamps, fires, signs);
- cast and contact shadows;
- atmospheric haze/fog when appropriate;
- reflections/highlights for glass and metal;
- consistent character lighting and ground contact.

Required baseline presets: daylight, overcast, warm late afternoon/sunset, night, moonlit night and storm/dark weather where the story needs them. Night headlights must visibly illuminate nearby objects and surfaces; they should not be decorative emissive blobs only.

Characters must share the scene's light direction and intensity. White faces should remain readable, with controlled cel shading and highlights, but should not ignore scene lighting. Test the same model and shot under all relevant presets.

## 11. Stage 9 — Character construction and animation

The target character system combines a 3D articulated motion rig with a stable stylised 2D appearance. The rig is the source of truth for joint locations and motion; the rendered illustration preserves the approved character design.

Minimum rig: pelvis/root, spine, chest, neck, head, shoulders, upper/lower arms, wrists/hands, hips, upper/lower legs, ankles/feet. Add finger/toe/jaw/accessory anchors only when a shot needs them. Support forward kinematics for authored motion and inverse kinematics for foot planting and hand/prop contact.

The character's appearance must rotate coherently. The user's cylinder analogy is a useful mental model: imagine an invisible cylinder or rounded volume with the clothing/accessory design wrapped around it; rotating that invisible form reveals the appropriate side. The cylinder itself is never visible. The implementation may use a cylindrical parameterisation, a skinned surface, view-dependent 2D projection/deformation or a hybrid, but the result must preserve silhouette, proportions, colour regions, hats and accessories through turns. The analogy is a design requirement, not a mandate to literally model a visible cylinder or to use Blender.

Do not prioritise realistic fabric wrinkles over the stated requirements. First solve silhouette, body proportions, clothing colour blocks, garment boundaries, hats, hair and accessories. Add wrinkles only where they materially improve the shot.

Facial features are adjustable parameters, not only a finite sprite list. Support brow height/angle, eyelid openness, eye shape/gaze, pupils, mouth width/opening/curve/asymmetry, jaw and head tilt. Blend emotional dimensions. Animate expression transitions smoothly; stagger brow/mouth/eye changes where appropriate and use blinks to hide discrete shape changes.

Character animation must include believable weight, balance, anticipation, follow-through and contact. Feet should not slide during a planted phase. Hands must reach the actual prop contact points. Limbs must not stretch, pop or pass through the body/props. Validate turns, profile, three-quarter, back view, sitting, reaching, crouching and object handling.

## 12. Stage 10 — Camera choreography

The camera is a storytelling instrument and remains in motion throughout the shot. Choose a movement that has purpose: reveal, follow, emphasise, transition, establish scale or direct attention.
Use smooth interpolation (e.g. cubic Bézier, Catmull–Rom or carefully controlled spline paths) with eased velocity and acceleration. Avoid linear constant-speed motion when it feels mechanical. Ensure camera target/orientation is also interpolated smoothly. Lens/FOV changes must be deliberate and eased.

Every shot must specify:
- start/end transform and target;
- path/control points;
- lens/FOV and focus target;
- movement intent and timing;
- easing curve;
- safe framing margins;
- transition compatibility with adjacent shots.

Hard cuts are prohibited by default. If a continuous camera route is impossible or would harm clarity, propose the alternative and obtain explicit approval. Do not disguise a hard cut as a one-frame dissolve.

## 13. Stage 11 — Rendering, finishing and audio

Use deterministic, reproducible render settings. Lock frame rate, resolution, colour space, tone mapping, antialiasing, shadow quality, output codec and audio sample rate. Record the exact settings used for final output.

Inspect representative frames at native output resolution. Check aliasing, outline stability, texture shimmer, shadow acne, z-fighting, clipping, depth-of-field focus, motion blur and temporal flicker. Do not judge quality only from a scaled-down preview.

Audio should be organised into separate voice, music and SFX stems. Tie SFX cues to the frame/timecode of the visible action. Use user-provided or properly licensed recorded effects when following the recorded-SFX workflow. Keep provenance records for each asset. Duck music under narration and ensure SFX do not mask speech. Preserve headroom and check the complete mix on speakers/headphones.

## 14. Stage 12 — QA and user approval

Review every shot in context, not only isolated hero frames. Required checks:
- wide, medium and close views where applicable;
- all intended camera angles and full camera paths;
- character identity and proportions across frames;
- rig joint motion, foot planting and hand contact;
- prop and terrain state before/during/after interaction;
- material consistency under each lighting preset;
- shadows and reflections;
- continuity across shot boundaries;
- narration synchronisation and SFX timing;
- render stability, frame rate and export integrity.

Use contact sheets for visual scanning, but also play the actual video. Contact sheets cannot reveal temporal judder, foot sliding, camera acceleration defects or audio timing errors.

Approval gates:
1. brief/reference lock;
2. shot plan and storyboard;
3. greybox and camera feasibility;
4. hero character design and turn test;
5. hero prop/environment models;
6. interaction proof;
7. lighting/look development;
8. animation and camera playblast;
9. full draft;
10. final render.

At each gate, show actual output and list known defects. Do not mark a stage complete merely because code compiles. If a major visual change is proposed, ask first.

## 15. Implementation hand-off rules for the VS Code agent

Before writing code:
1. Read this guide and all relevant specialist documents.
2. Inspect the current branch, package versions, architecture and existing render workflow.
3. Identify which existing systems can be reused and which must remain isolated.
4. Produce a concise implementation plan, dependency map and risk list.
5. Identify any decision that changes the approved visual or technical direction.
6. Ask the user before proceeding on unresolved decisions.

When code or visual generation is required while the user is working in VS Code, the agent must explicitly document the hand-off: what code/visual task is needed, which files or systems it affects, what evidence the other agent should return, and which decisions require user confirmation. Do not invent completed implementation or claim an untested visual result.

Implement in small vertical slices. Each slice must include code, a runnable test/render, evidence (screenshots or video), and a clear pass/fail report. Do not build the entire pipeline before validating the character, camera, lighting and interaction foundations.

## 16. Definition of done

A production is not complete until:
- every planned shot exists and matches the approved shot plan;
- the character is recognisable and stable through all required views and actions;
- world objects are detailed enough for their camera distance and story importance;
- all required interactions create persistent, visible scene changes;
- character and environment lighting agree;
- camera motion is continuous and smooth under the approved transition policy;
- audio cues align with visible events and licensing is documented;
- the complete video has been watched and checked at full quality;
- user approval is recorded;
- the project can be rerendered from documented settings and source assets.

## Tool governance

Before selecting modelling, asset, image-generation, simulation or agent tools, follow the [AI Tool Governance standard](AI_TOOL_GOVERNANCE.md). It establishes that the Three.js runtime is the source of truth, tool choice follows the production requirement, external assets are optional and must pass quality/licensing checks, and actual rendered evidence is required. This standard governs the execution of every production stage; it does not replace the pipeline.

## Specialist documents

- [Scene and shot planning](SCENE_AND_SHOT_PLANNING.md)
- [Scene continuity and reference workflow](SCENE_CONTINUITY_AND_REFERENCE_WORKFLOW.md)
- [Production ledger template](PRODUCTION_LEDGER_TEMPLATE.md)
- [Greybox and blockout](GREYBOX_AND_BLOCKOUT.md)
- [Three.js modelling standard](THREEJS_MODELLING_STANDARD.md)
- [Materials and textures](MATERIALS_AND_TEXTURES.md)
- [Environment and terrain](ENVIRONMENT_AND_TERRAIN.md)
- [Physics and world interaction](PHYSICS_AND_WORLD_INTERACTION.md)
- [Lighting and presets](LIGHTING_AND_PRESETS.md)
- [Character construction](CHARACTER_CONSTRUCTION.md)
- [Animation and character interaction](ANIMATION_AND_CHARACTER_INTERACTION.md)
- [Animation, camera and character construction research](ANIMATION_AND_CHARACTER_STUDY.md) — technique findings only; no borrowed visual-style mandate
- [Cinematography and camera](CINEMATOGRAPHY_AND_CAMERA.md)
- [Rendering and post-processing](RENDERING_AND_POST_PROCESSING.md)
- [Quality assurance](QUALITY_ASSURANCE.md)
- [Asset selection and creation](ASSET_SELECTION_AND_CREATION.md)
- [User approval protocol](USER_APPROVAL_PROTOCOL.md)
- [Progress reporting and dry-run protocol](PROGRESS_REPORTING_AND_DRY_RUN.md)
- [Implementation hand-off](IMPLEMENTATION_HANDOFF.md)
- [AI tool governance](AI_TOOL_GOVERNANCE.md)
- [Existing repository audit](REFERENCE_ANIMATION_AUDIT_AND_UPGRADE_SPEC.md)