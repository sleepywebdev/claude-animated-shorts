# Reference Animation Audit and Upgrade Specification

**Prepared:** 11 December 2026  
**Audited branch:** main  
**Reference basis:** user-provided transcript describing the “Rick Clips”-style production method  
**Purpose:** document the target system, audit the existing repository against it, identify verified defects, and provide a staged implementation hand-off.

> **Scope:** this change is documentation only. Do not alter executable TypeScript, Python, Remotion, audio, workflow, or visual-asset files under this specification without first conferring with the user. Code and visual implementation are intended to be handled by the user's chosen agent in VS Code after the user approves the scope.

---

## 1. Executive summary

The current claude-animated-shorts repository is a specialised pipeline for **procedurally drawn 2D character cards placed inside a detailed 3D toon environment**. It is not yet the system described in the transcript.

The transcript describes a more ambitious hybrid animation architecture:

- a real 3D articulated skeleton drives the character's body motion;
- inverse kinematics keeps feet planted and hands attached to real objects;
- the visible character is constructed as a coherent 2D drawing from the current 3D pose;
- facial expression is continuously adjustable and can blend emotions;
- clothing, hair and accessories follow body/head rotation and receive the scene's light and shadows;
- story props are actual scene objects with geometry, states and interaction points;
- the world is a detailed 3D environment that reacts to cuts, impacts, spills and other actions;
- lighting is shared between the world and characters across day, sunset and night;
- camera moves are designed against the narration;
- sound effects are recordings or properly licensed sources placed against visible events;
- optional camera and music tools let the creator revise the finished result.

The existing repository already has valuable foundations: a Three.js/Remotion world, procedural Canvas2D character drawing, a scene-lit character-card shader, hand-authored camera choreography, depth-of-field, Python audio synthesis/mixing, still rendering, contact sheets and QA. Those foundations should be reused where they fit.

**Recommended architecture decision:** preserve the current bridge/card pipeline as a stable, separate style. Build the transcript's target as a new mode or skill (working name: **articulated 2D characters in a 3D world**). Do not replace the current character renderer in place; it is tuned to the existing bridge short and replacing it risks regressions.

The requested frame sheets for the target videos have **not** been generated because the matching source videos were not present in the current conversation attachments, the relevant Library folder, or the audited GitHub branches. Do not substitute unrelated videos or create invented reference sheets. The exact video files or direct links are required.

## 2. Audit scope and repository structure

### 2.1 Default branch

The audited main branch is primarily a **Claude skill and reusable template repository**, rather than a complete standalone Remotion application. Its main contents are:

| Path | Current purpose |
|---|---|
| README.md | Repository overview, installation and contents |
| SKILL.md | The current production workflow and style rules |
| `references/` legacy style-study bundle | Removed from this branch because it was unrelated to the newly approved production direction. Do not treat the old study reports or extracted frames as current project requirements. |
| templates/bridge/ | Bridge-specific Three.js world, story, camera, characters and post-processing |
| templates/audio/ | Procedural sound effects, music synthesis, timing and mixing |
| templates/scripts/ | Still rendering, bridge shot parsing, image comparison and output QA |
| .github/workflows/ | Project-specific frame-sheet workflows |

The default branch does not contain the full Remotion host application. The branches zombie-bunker-experiment and emu-war-production contain full project trees, including package configuration, source compositions and root-level rendering scripts.

### 2.2 Media availability

The current conversation has no attached video files. A Library search did not identify the road/tree/saw/car reference videos described by the transcript. The two project branches checked also contain no matching source MP4s.

The Library does contain older videos belonging to other projects, but there is no reliable basis for treating them as the intended references. They are not used as substitutes.

### 2.3 Legacy reference material removed

The previous style-study reports, extracted JPEG frames and contact sheets were removed from this branch. They were not the user's newly supplied tutorial/example-video references and should not be used as authoritative visual targets for the new production direction.

The current scripts still create output-QA contact sheets and render selected stills from Remotion compositions. Neither action automatically extracts and analyses frames from an arbitrary supplied reference MP4.

## 3. Transcript requirements as engineering requirements

### 3.1 Articulated character body

The target requires a 3D body rig underneath the 2D visual style.

The minimum rig hierarchy should include:

- pelvis/root, spine, chest, neck and head;
- left and right shoulder, upper arm, elbow, wrist and hand;
- left and right hip, knee, ankle and foot;
- optional toes, fingers, jaw and accessory anchors when required by a shot.

The rig must support forward kinematics for ordinary motion and inverse kinematics for contact tasks.

Required actions include standing, walking, turning, crouching, kneeling, sitting, falling, getting up, jumping, reaching and picking something up. The character should be able to sit in a vehicle with bent knees and hands placed on a steering wheel.

The foot-planting system must lock a stance foot to a world-space position while the body moves over it. Knees and elbows must bend naturally and remain within sensible joint limits. The system must not solve impossible reaches by stretching limbs.

A handful of authored 2D poses is not a substitute for this rig. A limited proof of concept is acceptable initially, provided the architecture can grow into a general rig and pose system.

### 3.2 2D character drawing from the 3D pose

The 3D skeleton is the source of truth for body movement. The final appearance remains a clean 2D illustration.

For each rendered pose, derive stable drawing landmarks from the rig and construct the visible body from 2D shapes: head, torso, upper/lower limbs, hands, feet, face, clothing and accessories.

The drawing must preserve character identity across frames. Avoid uncontrolled changes in head shape, body proportions, outline style, costume details or texture. Redrawing should not mean randomly regenerating the character every frame.

Caching is allowed for performance when the full drawing state is equivalent or close enough that it cannot be seen stepping. The rendered character still needs to respond to the current rig pose, expression and lighting.

### 3.3 Facial expression and emotion

Reference faces may guide the design, but the target must not be restricted to a small list of finished facial sprites.

Use adjustable parameters such as:

- inner and outer eyebrow height and angle;
- eyelid openness, eye shape and gaze direction;
- pupil position;
- mouth width, opening, curvature and asymmetry;
- jaw position;
- head tilt and secondary motion.

These parameters should blend. For example, the character should be able to look slightly surprised and slightly worried at once, without requiring a pre-drawn “surprised-worried” pose.

Expression changes must be animated rather than hard-swapped. A suitable transition can start with eyebrow motion, let the mouth follow slightly later, hide a major eye-shape change inside a blink, and add a small head bounce. Timings should be authored against the narration or action beat and remain editable.

Do not automatically infer a final emotional performance from narration text without human review.

### 3.4 Skin, clothing, hair and accessories

The described face is bright white with restrained directional cel shading and a small highlight. The shade and highlight must track the scene light and the character's orientation.

Clothing must read as wrapped around a body instead of a flat image pasted onto the front. Garment details should change with body yaw:

- stripes, buttons, ties and pockets move with the underlying surface;
- details compress toward the far silhouette edge;
- folds appear where fabric bends or bunches;
- garments receive compatible key light, fill light, shadow and occlusion;
- shadows from trees, roofs or other scene objects also affect clothing;
- hats and hair follow head position and rotation;
- accessories have their own material response and attachment points.

The first prototype can use a controlled 2D projection/deformation system or a skinned garment surface. Simply mirroring the front of a shirt is not enough.

### 3.5 Physical interaction with props

Important props must be real scene objects with transforms, geometry, material properties, interaction points and relevant collision/contact behaviour.

The character's hands should reach those actual interaction points. A prop drawn beside a hand is not a completed interaction.

Required examples from the transcript include:

- hands gripping a saw or steering wheel at defined contact points;
- a car with a readable interior and correctly placed seats, dashboard, pedals and door panels;
- a steering wheel and vehicle controls positioned for the seated character;
- wheels that rotate with vehicle motion;
- doors that open independently;
- a saw blade that rotates;
- a guardrail that bends or deforms after impact;
- coffee that spills with a coherent liquid or particle effect;
- road grooves, sparks and dust where the saw cuts.

Build a reusable hand-target and grip-constraint system, rather than writing a one-off hand pose for each prop.

### 3.6 3D environment and reactive objects

The target world should be a coherent 3D environment assembled from code and story assets. The bridge template proves that the repository can construct 3D geometry and custom materials, but the new mode needs reusable environment and prop systems.

The first road-scene prototype should contain:

- a long road with cracks, stones and surface variation;
- roadside fields and a visible horizon;
- a tree and road sign;
- a vehicle with wheels, glass, doors and interior;
- a guardrail or barrier;
- a saw and coffee container;
- surface marks, sparks, dust and spill effects.

Objects should be built from independently controllable parts. Story actions should change the objects' states in a visible and temporally coherent way.

### 3.7 Shared lighting and shadows

The transcript expects the world and character to respond to the same lighting model.

Minimum lighting states:

1. Daylight.
2. Warm late afternoon or sunset.
3. Night with headlights and local practical lights.

The implementation must support a directional key light, fill, environmental occlusion/shadows, character ground shadows, soft cloud shadows where useful, highlights on metal/glass/hard surfaces, and local vehicle lights.

The character's face should remain clean and readable at night. This needs deliberate exposure/value handling, not simply making the character ignore all scene lighting.

The character's painted 2D shading, card/material shader, world lighting and cast shadows must agree on light direction and intensity.

### 3.8 Camera and narration

Camera choreography should be authored against the voice and story timeline. Each narration beat should identify the subject, action, composition, camera movement and transition.

The transcript's examples include smooth push-ins and pull-backs, road-level shots, overhead/high-angle views, views through a car window, driver point-of-view and close-ups of the relevant object/action.

The camera should move only when the story benefits from a reveal, reframe or closer look. All moves should be eased and free of unintended jumps.

### 3.9 Sound design

The transcript describes real recorded sound effects placed at the exact moment of the corresponding screen action. That differs from the current repository's procedural synthesis method.

For the target mode:

- use recordings supplied by the user or from libraries whose reuse rights are clear;
- store the source URL, creator, licence, attribution requirements and restrictions for every downloaded sound;
- do not scrape arbitrary audio or assume publicly accessible audio is licensed for reuse;
- tie cue events to the timeline and rendered frame/timecode;
- keep the voice clear above music and effects;
- retain separate voice, music and SFX stems;
- use original or properly licensed background music.

A background-music picker is a later optional tool, not an existing feature of the repository.

### 3.10 Optional production tools

The transcript mentions two tools:

**Camera editor:** loads the shot plan, previews the relevant render, allows camera positions/angles/moves to be revised, saves updated shot data and can re-render selected frames.

**Music picker:** auditions eligible music against the rendered video, permits timing/level changes, compares tracks and exports the chosen mix.

Neither tool currently exists in the audited repository. Treat them as separate later deliverables. Do not advertise them as implemented until they are built and tested.

## 4. Repository audit: current implementation versus target

| Area | Verified current implementation | Gap against the transcript |
|---|---|---|
| Character drawing | toon.ts uses a Canvas2D Pen API to draw procedural 2D figures. | Drawings are not driven by a persistent full 3D character rig. |
| Character placement | cast.ts maps CanvasTextures onto plane meshes; Actor is a character card/billboard. | A plane card does not provide full 3D body volume or unrestricted turning. |
| Pose variety | Front/side drawing functions include march, stroll, stand, sit, fall, swing and push modes. Some side-view limb calculations use a two-bone leg solver. | These are bounded authored drawing modes, not general full-body 3D FK/IK. |
| Expression | toon.ts defines fourteen named expressions in a fixed FACE lookup. | No general continuous/blended emotion parameter model. |
| Expression timing | cast.ts includes deterministic blinks and expression-swap timing. | The changes are still driven by named expression states, not free blended performance. |
| Lighting | cardshade.ts adds a custom lit-card shader; toon.ts also paints directional gradients/crescents into the drawing. | The painted Canvas2D light direction is fixed and can disagree with the active per-shot world sun. |
| Character shadows | Cards receive lighting and can receive scene shadows; ground contact/tail shadows are drawn as separate cards. Actor meshes default to castShadow=false. | Not equivalent to a volumetric character whose full body/clothing casts and receives coherent shadows. |
| Clothing | Outfits, buttons, belts, sashes, hats and hair are procedurally drawn in 2D. | No general garment wrapping/deformation system for arbitrary body rotation and pose. |
| Props | The bridge scene contains 3D props; a limited set of held props is drawn/positioned by character code. | No general grip/IK/constraint system for arbitrary tools, steering wheels and vehicle interactions. |
| World | world.ts and build.ts create a detailed bridge/town/river/park Three.js scene. | Scene construction is bridge-specific; no reusable road/car/interior/guardrail system. |
| Lighting states | Story light type currently contains day and golden presets. | No complete night/headlight mode in this skill. |
| Camera | story.ts contains a detailed, hand-authored bridge camera timeline, DOF and impact kicks. | It is not a general narration-to-shot system. |
| Audio | Python scripts synthesise the bridge music and sound effects, mix them and write stems/cues. | The transcript's recorded/licensed SFX workflow is not implemented. |
| Editing UI | Command-line rendering and QA helpers exist. | No camera editor or background-music picker UI. |
| Frame sheets | Twenty style-study sheets exist; short_qa.py generates small output contact sheets. | No dedicated high-resolution reference-video extraction/annotation workflow for the newly supplied videos. |

### 4.1 Important nuance: the current characters are not static PNG pose sheets

The current character implementation is more capable than a pack of static images:

- toon.ts constructs character drawings procedurally with Canvas2D;
- front and side drawing functions compute limb and torso positions;
- the side-view code includes a limited two-bone leg calculation;
- outfits, hats, expressions and blink states affect the drawing;
- cast.ts caches CanvasTextures keyed by drawing parameters;
- cardshade.ts lights the resulting plane with a custom shader.

However, the final actor is still a plane/card, and the motion model is not a persistent 3D skeleton. This is the central distinction to preserve in every description of the repo.

## 5. Verified code-level defects and maintenance gaps

### 5.1 Character painted-light direction can disagree with the world sun

**Files:** templates/bridge/cast.ts, templates/bridge/toon.ts and templates/bridge/cardshade.ts.

cast.ts defines a fixed module-level SUN vector and the light2D() helper uses that constant to calculate the screen-space direction for the Canvas2D drawing. The camera information type also has an optional sun vector, and the world changes the actual Three.js directional light per shot.

The card shader in cardshade.ts uses the scene's directional-light data, but the pre-painted Canvas2D crescent and outline weighting are based on the fixed vector. Thus the shader's directional response can follow the world light while the drawn shading remains tied to a constant.

**Required correction:**

1. Establish one canonical current sun direction per active shot.
2. Pass it from the world/camera state into the character drawing options.
3. Use the same direction in the Canvas2D paint calculations and the card shader.
4. Remove the unused/duplicated light-discovery path, or use it deliberately as the shared source.
5. Add regression stills with light from screen-left, screen-right and backlight directions.
6. Confirm the face highlight, painted crescent, shader gradient and world shadows agree.

This correction should be made on an isolated branch and checked against the existing bridge look before merging.

### 5.2 Template still-render script has drifted from the project-branch implementation

**Template:** templates/scripts/bridge-stills.mjs  
**Newer project copies:** scripts/bridge-stills.mjs in zombie-bunker-experiment and emu-war-production.

The template copy hard-codes a Windows Chrome executable and always selects the BridgeShort composition. The newer root-level scripts accept a composition ID and use an optional CHROME_EXECUTABLE environment variable instead of assuming a particular machine path.

The two project workflows use those newer project copies and pass composition names such as BunkerSurvival and EmuWarOpening. The workflow/project branches therefore cannot be declared broken merely from the older template version.

**Required correction:** synchronise the maintained template helper with the portable root-level interface. Keep composition selection and browser configuration explicit, and add a smoke test for the documented invocation. Do not change the existing workflow branch/ref behaviour without checking the target project.

### 5.3 Output-QA contact sheets are too small for detailed reference study

short_qa.py creates 2-second contact sheets with 60 frames per page at 30 fps. Each cell is only 108×192 pixels. That can expose gross pacing/freeze/pop issues, but it is too small for close inspection of eye shape, small facial transitions, clothing folds, fingers, grip contact and directional shading.

**Required correction:** keep the existing compact QA sheet, but add a separate reference-analysis mode with fewer columns, larger cells, printed timestamps, high-resolution keyframes and denser sampling around important transitions.

### 5.4 Bridge shot extraction is not a general story parser

bridge_shots.py parses story.ts with regular expressions and assumes bridge-specific constants, frame ranges and output locations. That is acceptable for its original narrow purpose, but it should not be presented as a reusable parser for arbitrary stories.

**Required correction:** when a general project needs it, define a structured shot manifest (JSON or typed data) as the canonical source and have QA read that manifest instead of reverse-engineering TypeScript with regular expressions.

### 5.5 QA error handling should be hardened

short_qa.py calls ffprobe/ffmpeg and reshapes raw frame data. A missing executable, invalid input, decode failure or empty raw-frame output can produce an unclear downstream exception. Its frozen-span loop also should explicitly check a frozen run that continues through the final frame.

**Required correction:**

- validate input path and file type;
- check ffprobe/ffmpeg availability and return codes;
- verify the video stream exists and raw output length is divisible by frame size;
- handle zero decoded frames with an actionable error;
- check the final open frozen span;
- write a useful failure report rather than relying on a low-level reshape error.

### 5.6 Workflow dependency consistency

The Emu frame-sheet workflow explicitly installs ImageMagick before calling montage. The Bunker workflow also calls montage but does not explicitly install ImageMagick.

**Required correction:** explicitly install or otherwise reliably provision the montage dependency in every workflow that uses it. Keep dependency installation consistent. This is a reproducibility issue; it is not evidence that all current runs fail.

### 5.7 Third-party reference-media licensing is ambiguous

STYLE_BIBLE.md labels the study references “Private study only”, while reference frames and sheets are committed to a public repository under a root-level MIT licence. A repository-level MIT notice should not be assumed to grant rights to third-party video frames, music or other reference assets.

**Required correction:**

- create an asset provenance/licensing manifest;
- distinguish original work from third-party study material;
- verify permission and licence terms for every redistributed reference asset;
- if redistribution is not authorised, keep the source videos and extracted frames local/private and remove or isolate them from public releases;
- do not assume a public URL means a recording is free to reuse.

## 6. Proposed target architecture

The following is a design proposal, not a list of modules that already exist.

| Suggested module | Responsibility |
|---|---|
| rig.ts | Joint hierarchy, bind pose, transforms, joint limits, forward kinematics, inverse kinematics, foot planting and hand targets |
| motion.ts | Walk/turn/sit/kneel/fall/jump/action clips, state transitions and root motion |
| character-draw.ts | Stable 2D procedural drawing derived from the current rig pose |
| face.ts | Continuous emotion parameters, brows, eyes, mouth, gaze, blinks and transitions |
| wardrobe.ts | Clothing deformation, garment landmarks, folds, material shading and accessory anchors |
| interactions.ts | Prop interaction points, hand grips, contact constraints, object states and collision events |
| props/ | Reusable cars, steering wheels, doors, wheels, tools, saws, containers, signs and other story objects |
| world/ | Road, terrain, vegetation, structures, interiors, surface details, particles and reactive environment states |
| lighting.ts | Canonical key/fill/local-light and shadow data shared by world and character drawing |
| shots.ts | Narration timeline, shot definitions, camera target/easing, DOF, transitions and visual action cues |
| audio/ | Licensed SFX catalogue, event timeline, music selection, ducking, stems and final mix |

Names are suggestions. The implementing agent should map these responsibilities onto the host project's existing organisation and avoid creating duplicate abstractions.

### 6.1 Rig and contact solving

Implement the rig in world units, not Canvas2D pixel coordinates. Define local joint axes and parent-child transforms.

For feet:
1. Identify stance and swing phases.
2. Lock the stance foot to a world-space position.
3. Solve hip/knee/ankle against the planted target.
4. Release the foot at toe-off.
5. Place the next target from stride, root velocity and terrain height.
6. Support slopes and uneven surfaces.

For hands:
1. Define a target transform on the prop.
2. Solve shoulder, elbow and wrist toward that target.
3. Maintain a grip offset and hand orientation.
4. Apply contact/release timing from the action timeline.
5. Adjust the torso/root or re-plan the reach when the target exceeds natural arm range.

A character should not stretch its limbs to reach an impossible point.

### 6.2 Stable 2D drawing from the rig

Derive drawing landmarks from the projected rig joints. Use stable control points for the head, torso, upper/lower limbs, hands and feet.

Use deterministic identity parameters for each character. Keep stable proportions, outline weight, silhouette and clothing patterns. Define occlusion/render order for far limbs, torso, near limbs, head, clothing details and held props. Review the same poses from front, 3/4 and profile.

Cache only truly equivalent drawing states or quantise values finely enough that visible stepping does not occur.

### 6.3 Blendable facial model

Represent expression as a vector of adjustable face parameters. Presets may be used as starting points but should not be the only available states.

The transition system should support eyebrow-led emotional changes, slightly delayed mouth movement, blink-assisted eye changes and secondary head motion. Expression timing must be editable in the shot/word timeline.

### 6.4 Clothing and accessories

Start with a single character wearing a jacket, shirt, tie and hat. Validate a full turn, a crouch, a reach and a seated pose.

Tie/button/stripe/pocket landmarks must attach to the projected garment surface. They should compress and shift with yaw and bend without popping or incorrectly mirroring. Apply fold lines at plausible compression points, restrained highlights, shared scene shading and shadow occlusion.

Hair and hats must follow head translation, yaw, pitch and roll.

### 6.5 First prop-interaction prototype

Keep the initial interaction test small:
1. One table or work surface.
2. One tool with a defined grip transform.
3. One character reaching, gripping, moving and releasing the tool.
4. One visible world response, such as a cut mark or displaced object.

Only once hand contact is reliable should the same framework expand to a saw blade, steering wheel, vehicle door, coffee spill and deformable guardrail.

### 6.6 Lighting proof scene

Build one test scene and render the same character under:

- light from screen-left;
- light from screen-right;
- backlight;
- warm sunset;
- night with a headlight as a key light.

The painted 2D drawing, character shader and world shadows must agree. Inspect shadows crossing the face, torso, arms, clothing and accessories. Keep the face readable without detaching it from the scene lighting.

### 6.7 Narration-aligned shot data

Use a typed/structured shot table containing narration time/frame ranges, action events, character pose states, prop states, camera transform, look target, FOV/focal length, focus target, lighting preset and audio cue IDs.

Camera moves should serve the narration and reveal a meaningful object/action. Avoid adding motion solely for decoration.

## 7. Frame-sheet and reference-video analysis plan

### 7.1 Current blocker

The exact target MP4s are not currently available in the conversation or in the audited project branches. Therefore no genuine frame sheets for those videos can be generated yet.

**Do not create placeholder sheets, invent visual observations, or substitute unrelated videos.** Obtain the exact MP4s or direct video URLs first.

### 7.2 Outputs required for every supplied video

Create a local analysis folder containing:

- contact-sheets/: sequential sheets with visible timestamps on every frame cell;
- keyframes/: full-resolution stills for important shots and transitions;
- index.md: duration, resolution, frame rate, sampling method and scene/shot index;
- observations.md: character design, pose, face, clothes, accessories, object interaction, lighting, camera, environment and sound notes;
- measurements.csv: timestamp, shot type, camera movement, character action, expression, lighting state and significant effect.

### 7.3 Sampling requirements

Use one frame per second for a complete overview, then increase sampling density around:

- character turns and changes of view;
- facial-expression transitions and blinks;
- foot plants, crouches, kneels, sits and falls;
- hands contacting, gripping or releasing objects;
- clothing/accessory movement;
- impacts, spills, cuts, sparks and deformations;
- changes in lighting and camera position.

Include short consecutive frame sequences around important events. A single isolated still cannot prove how a movement works.

Use larger, readable cells (approximately 240–320 pixels wide as a starting point) and fewer columns than the current 10×6 QA layout. Keep full-resolution keyframes for detailed review.

### 7.4 Feature-specific sheets

In addition to each video's overview, make focused sheets for:

1. Character front/profile/3-quarter/full-turn consistency.
2. Face and emotion transition sequences.
3. Walk, turn, crouch, kneel, sit, reach and pick-up movements.
4. Hand contact with tools, wheels and other props.
5. Clothing, hair, hats and accessory behaviour during turns.
6. Daylight, sunset, night, headlight and cast-shadow behaviour.
7. Road-level, object close-up, overhead, window and driver-POV camera work.
8. Environment changes and physical effects.

For each sheet, annotate timestamps and distinguish what is directly visible from what is inferred.

### 7.5 Keep the three current sheet types distinct

- The former `references/sheets/` style-study collection has been removed; any new reference-video analysis must be generated from the exact user-approved source videos.
- short_qa.py creates compact contact sheets for checking a rendered output.
- The GitHub Actions workflows render selected stills from Remotion compositions and assemble those images.
- A new reference-video analysis tool must accept arbitrary input videos and extract their frames independently of the Remotion composition renderer.

### 7.6 Storage and rights

Keep private or copyrighted reference videos and extracted frames in a local ignored folder unless the user confirms they may be committed/shared. Do not place full source videos or large frame dumps in the public repository by default.

## 8. Prioritised implementation phases

### Phase 0 — Confirm inputs and preserve the baseline

- Obtain the exact reference videos.
- Identify which clip is the tutorial, which are example outputs and which are the visual targets.
- Confirm intended output format, duration and character direction.
- Record media provenance and reuse rights.
- Keep the bridge composition working and create a separate target-style branch/mode.

**Exit gate:** inputs and scope are confirmed; the existing bridge pipeline remains unchanged.

### Phase 1 — Analyse the references

- Generate the overview and feature-specific frame sheets.
- Write timestamped observations for character, rig, face, clothing, props, world, lighting, camera and audio.
- Separate measurable observations from assumptions.
- Translate the observations into a concise target style/technical brief.

**Exit gate:** every major technique in the transcript has a corresponding observation or an explicitly marked design decision.

### Phase 2 — Character rig proof

Build one neutral character and demonstrate:
- front, 3/4 and profile views;
- a complete turn;
- several walking steps with planted feet;
- crouch, kneel, sit and pick-up;
- a hand reaching and holding a simple prop.

**Exit gate:** no obvious foot sliding, limb popping, impossible bending or identity drift.

### Phase 3 — Face and wardrobe proof

Add:
- blended expression controls;
- eyebrow/eye/mouth transitions;
- blink-assisted eye changes;
- head tilt and secondary motion;
- clothing landmark deformation;
- hat/hair attachment;
- shared character lighting.

**Exit gate:** a turn/expression contact sheet shows no abrupt face or garment flip.

### Phase 4 — Prop and environment proof

Build the road test scene and one working physical interaction. Extend to vehicle interior, wheels, doors, saw, guardrail, road marks, dust/sparks and coffee spill only after the first interaction is stable.

**Exit gate:** the character contacts the correct prop location, and the environment responds at the correct frame.

### Phase 5 — Camera and lighting

Implement day, sunset and night/headlight states. Test road-level, object close-up, overhead, window and driver-POV shots.

**Exit gate:** no camera jump, incorrect focus or visible character/world lighting disagreement.

### Phase 6 — Audio

Create the rights-managed sound library and cue timeline. Build voice/music/SFX stems and the final mix. Review important sound events against the rendered action.

**Exit gate:** every visible event has the intended cue and every recording has a documented source/licence.

### Phase 7 — Optional editing tools

Only after the render and data models are stable, build the camera editor and music picker. Both tools should read and write the same shot/audio data the renderer uses.

**Exit gate:** the user can revise a camera move or select an eligible music track without manually editing source code.

### Phase 8 — Final quality review

For every finished render:
- review the complete contact sheets;
- inspect motion around turns, grips, foot plants, transitions and impacts;
- check black/white frames, freezes, pops, duration, resolution and audio loudness;
- confirm character/world lighting consistency;
- confirm sound licences and attributions;
- correct issues and re-render.

## 9. Acceptance criteria

Numerical tolerances should be calibrated after the reference videos are supplied. The following qualitative gates are mandatory.

| Test | Pass condition |
|---|---|
| Identity | Proportions, face, outfit and accessories stay consistent across views and frames. |
| Turning | Head, body and clothing landmarks rotate continuously without a sudden flip. |
| Foot planting | A stance foot stays fixed in world space and does not visibly slide. |
| Joint motion | Knees and elbows bend naturally through walking, crouching, kneeling, sitting and picking up. |
| Hand contact | Hands reach and maintain the correct prop transform without visible gaps or penetration. |
| Expression | Emotions blend; brow, eye and mouth changes are animated rather than hard-swapped. |
| Clothing | Patterns, buttons, tie, pockets, folds and highlights follow body orientation and pose. |
| Lighting | Painted character shading, card/material response and world use the same light direction and compatible exposure. |
| Shadows | Environmental shadows affect the character/clothing; character shadows agree with the active light. |
| World | Story objects have independently controllable geometry/state and react to visible actions. |
| Camera | Camera moves are intentional, eased and aligned to narration beats. |
| Sound | Important SFX align to action; voice remains intelligible; rights are documented. |
| QA | Full-duration sheets and a numerical QA report are reviewed; unexplained freezes, pops and missing frames are resolved. |
| Reuse | A new topic can use the pipeline without inheriting bridge-specific story assumptions. |

## 10. Concrete code/documentation changes to make after approval

These are hand-off tasks only. They have not been implemented in this documentation change.

1. Fix the character paint-light direction split between cast.ts and the active world sun. Add left/right/backlight regression renders.
2. Synchronise templates/scripts/bridge-stills.mjs with the newer portable root script used in the project branches. Keep composition ID and browser selection configurable.
3. Add a dedicated high-resolution reference-video frame-sheet tool. Keep it separate from output QA.
4. Harden short_qa.py for missing tools, bad input, decode failures, empty frame output and a frozen span that reaches the final frame.
5. Make ImageMagick/montage installation explicit in every workflow that uses it.
6. Resolve reference-media rights and provenance before redistributing third-party study images or sheets.
7. Build the articulated character system as a separate mode/skill with rig, IK, stable 2D drawing, blendable face, garment deformation, prop constraints and shared lighting.
8. Add the road/car test environment only after the rig and interaction proof passes.
9. Add camera editor and music picker only after their shared data models are stable.

### 10.1 Implementation hand-off rule

Before changing executable code or generating visual assets:

1. Show the user the proposed file-level changes and the tests/renders that will verify them.
2. Confer with the user about unresolved scope or design choices.
3. Coordinate with the coding/visual agent the user chooses in VS Code.
4. Work on an isolated branch and report exactly which files changed and which tests passed.
5. Do not merge to the default branch until the user approves the result.

This specification is not permission to silently replace the bridge style or begin broad code/visual generation.

## 11. Questions for the user

1. **Which exact videos should be analysed?** Please upload the MP4s or provide direct URLs. The intended road/tree/saw/car example is not present in the audited repository branches.
2. Should the existing bridge/card style remain available as a separate skill while the articulated style is added? Recommended: yes.
3. Is the target still vertical 9:16, approximately one minute, with a 1440×2560 final render, or should duration/resolution change?
4. Should SFX come only from user-supplied recordings or explicitly licensed libraries?
5. Should the target character use the transcript's bright white face with restrained cel shading, or retain the current bridge character's peach-toned skin design?

Until those questions are answered, preserve the current bridge renderer and treat the articulated system as a documented proposal.

## 12. Source files inspected

The audit was based on these repository files and paths:

- README.md — repository purpose, installation and current contents.
- SKILL.md — current pipeline, character, world, audio and rendering workflow.
- The legacy `references/` study bundle was present during the original audit and has since been removed from this branch.
- templates/bridge/toon.ts — Canvas2D procedural drawing, fixed expression enum and limited front/side pose modes.
- templates/bridge/cast.ts — CanvasTexture pool, billboard Actor, blink timing, character placement and Canvas2D light direction.
- templates/bridge/cardshade.ts — custom lit-card shader.
- templates/bridge/story.ts — bridge-specific story and camera timeline.
- templates/bridge/world.ts and templates/bridge/build.ts — current 3D scene, sun, shadows and objects.
- templates/audio/sfx_gen.py, music.py, sfx.py and mix.py — procedural sound/music generation and mixing.
- templates/scripts/short_qa.py, bridge-stills.mjs, bridge_shots.py and sbs_sheet.py — output QA, still rendering and comparison helpers.
- .github/workflows/render-bunker-frame-sheet.yml and render-emu-frame-sheet.yml — Remotion-composition still-sheet workflows.

This document separates verified repository behaviour from proposed future work. It does not claim that the transcript's target animation system or its editing tools have already been implemented.
