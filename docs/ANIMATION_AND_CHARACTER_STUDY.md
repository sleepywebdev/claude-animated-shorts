# Animation, Camera and Character Construction Research

**Purpose:** retain technical findings from the earlier multi-video study without carrying forward its style prescription. This is a technique reference, not an art-direction bible. It does not require the project to resemble the studied channel.

**Source scope:** 20 short videos, 32,337 frames at 30 fps; 539 labelled frames in the depth study; 96 character-analysis frames, 38 head-contour fits and 15 full-body crops. The written source bundle included eight reports, 20 contact sheets, 38 extracted frames, scripts, data, crops and prototype recipes. Camera measurements were made with sub-pixel frame-to-frame fits. Some legacy-project comparisons were computed from source code or existing stills, not newly rendered and visually validated.

## 1. Retained and excluded material

Retained: camera measurement and movement, timing and pacing, walks and foot contact, blinks, mouth timing, expression changes, anticipation and impact, turn stability, character drawing/generation methods, multi-view construction, and depth-of-field/focus reasoning.

Excluded: creator-specific palettes, grading, lighting appearance, outline styling, texture recipes, sky/terrain/water appearance, facial-feature styling, exact proportions promoted as a house style, and instructions to imitate the studied channel. Source characters, props, shots and images are not production assets. The old `STYLE_BIBLE.md` is not a controlling guide.

Use observations as evidence, not universal rules. Adapt technique to the story, approved character design, audience and shot. Do not copy a reference character, prop, composition or shot.

## 2. Camera motion research

### 2.1 Method

The source study tracked frames against the previous frame with a robust tiled sub-pixel similarity fit estimating translation, zoom and roll; outlier tiles and caption areas were excluded. The integrated path was lightly smoothed. Speed combined translation with zoom converted to equivalent movement at the frame-corner radius. Classes were hold <0.3 px/frame, drift 0.3–2 px/frame, move ≥2 px/frame. Attack/release ran from 10% of peak to peak and back. Reference sample: 20 shorts, 32,337 frames. Legacy camera values were computed from source functions, not a new render.

### 2.2 Observed results

| Measure | Reference sample | Legacy bridge camera |
|---|---:|---:|
| Hold / drift / move frames | 10% / 24% / 65% | 22% / 22% / 55% |
| Median speed | 3.6 px/f (1.3–12.9 by video) | 2.9 px/f |
| p90 speed | 16.9 px/f (9.7–29.4) | 28.1 px/f |
| Moves per 10 s | 6.0 (2.9–8) | 2.2 |
| Move peak speed | 13.7 px/f median; p25 5.9, p75 24.6, p90 36 | 115 px/f median on large keys; 79–488 |
| Attack / release | 10 f median each (p25 6, p75 18–19) | 3 f / 6 f |
| Quiet-frame zoom | active in 70%; 83% of active frames push in | active in 55%; 63% push in |
| Quiet push rate | 0.14%/f median; p75 0.34%, p90 0.70% | 0.06%/f median |
| Push-in runs | 336 vs 180 pull-outs; median 35 f, +22% | mostly linear drift |
| Roll | 3.2 per 10 s; median 3.6° over 18 f | 3 per 10 s; ~2.5° over 9 f |
| Hand-held float | no meaningful float; high-frequency residual 0.08 px median | tiny computed float |
| Impact response | alternating offsets, ~3 px at 720p, gone in 6–8 f | sine shake up to 15 f |
| Whip pans | 0.45/min; five clear examples in 18 min; 45–93 px/f over 7–25 f | no deliberate blurred whip; some unblurred rapid reframes |

An earlier report incorrectly described the camera as mainly ease-out bursts. The later sub-pixel method found that integer phase correlation had missed slow movement; measured moves were more symmetric ease-in/ease-out.

### 2.3 Practical camera principles

- For a continuous move, use an eased curve. Smootherstep is one option: `u*u*u*(u*(u*6-15)+10)`, with `u` clamped to 0–1.
- For smootherstep, peak speed is approximately `1.875 × distance / duration`. Choose duration from the required distance and acceptable peak speed, not by guesswork.
- Small reframes can be glides. Large position/scale changes may need a separately planned transition; do not compress a huge move into a few frames.
- During a hold, a subtle push toward the subject can maintain visual life. Study examples: 0.15–0.35% subject growth per frame; emphasis pushes around 0.6%/f for ~35 f. These are starting examples, not fixed settings.
- Stop or change the push deliberately at an impact. Avoid unrelated camera movement over every action.
- Roll can be eased over a meaningful duration when the story benefits.
- Do not add hand-held float by default; it was not supported as a general behaviour in the sample.
- A whip is a special transition, not a normal reframe. If used, apply directional blur driven by actual screen-space camera velocity.
- Choose glide, cut, dissolve or physical camera route from scene geography and story; the studied channel's preferences are not binding.

### 2.4 Impact response

Measured impacts used a brief alternating offset rather than a long sine wobble: sign changes on consecutive frames, duration about 6–8 frames, small roll response, camera push stops at contact, and impact aligns with the action/narration cue. Define pulses by frame, strength and duration; sum only active pulses and remove residual shake after the event.

### 2.5 Camera acceptance

Inspect camera position/look target per frame; translation, zoom and roll separately; speed and acceleration; easing and duration; subject framing, parallax, occlusion and horizon; and motion blur during intentional whips. Test that the camera path is supported by the chosen 2D/3D/hybrid representation. A still image cannot approve camera movement.

## 3. Character animation research

### 3.1 Method and confidence

The source used 30 fps contact sheets, template tracking compensated for camera movement, frame-difference hold detection, eye-region dark-pixel counts for blinks and mouth-area comparison against voice RMS. There were few clean walkers, so gait/arm-swing conclusions are less certain than camera statistics. Arm swing could not be measured reliably.

### 3.2 Timing and pose changes

- Moving characters in the sample changed pose on every frame ("on ones"); static characters stayed genuinely still.
- Clean walk cycles took about 9–12 frames per step (2.5–3.3 steps/s).
- Legacy tourist poses were held for 1.7–3.2 frames, producing stepped movement.
- Expression/action changes often landed 0–3 frames before the spoken word; about 2 frames early is a useful test point, then tune to the performance.
- Background extras need not move continuously; hold them until a story cue.
- No line boil, squash/stretch or smears appeared in the sampled acting. These remain optional tools, not prohibitions or requirements.

### 3.3 Walks and foot contact

Observed walkers showed body bob of roughly 3–7% of height, lowest at foot contact; torso lean changing from about 1° at passing to 5–7° near contact in one measured walk; 9–12 frames per step; a planted stance foot; and noticeable side-view stride/knee lift in the high-stepping example.

Legacy formulas showed front march bob ~1.7%, stroll bob ~1%, side-view foot slide estimated at 13–60%, tourists at 0.8–1.5 steps/s, and constant rather than cyclical side lean.

Implementation:
1. Define gait phase from time and cadence.
2. Derive pelvis bob, torso lean, thigh swing, knee bend, foot lift and arm movement from that phase.
3. Match stride length to root travel speed.
4. Lock the stance foot in world space during contact; move it only during swing.
5. Test side-on at final camera distance. The old slide estimates came from simplified leg formulas, not full contact simulation.

The source proposed either ~2.6 steps/s with audio retimed or keeping 2 steps/s with a longer stride and adjusted framing. The choice depends on music and performance.

### 3.4 Blinks and facial acting

Observed blinks commonly lasted 3–4 frames: half-open, closed, closed/near-closed, half-open. Intervals ranged 0.5–2.3 s, often 0.5–1.5 s. Some blinks concealed expression changes. Legacy blinks were less frequent and only open/shut.

Represent eyelid closure as a continuous or stepped open-to-closed parameter; include an in-between state when useful; coordinate blinks with gaze, brows, head movement and speech. Vary timing by character and context rather than imposing a fixed timer.

### 3.5 Mouth and speech

The source compared mouth-region area with voice RMS. One clear speaker showed correlation ~0.47, with mouth motion leading the voice envelope by 0–1 frame. Use a timed set of closed, narrow, open, teeth-visible and tongue-visible shapes; use phoneme/viseme cues where visible speech matters. Do not pulse mouths randomly with volume or animate every visible character during off-screen narration. The sample is too small to define a universal lip-sync model.

### 3.6 Anticipation, contact and follow-through

Examples used a short crouch/lower before a jump, held wind-up before a strike, one-frame contact on the key beat, a brief 4–5 frame impact burst/ring and a short settle. Distinguish anticipation, held anticipation, contact and aftermath. Do not automatically add overshoot: some actions stopped at contact. Follow-through depends on mass, joint flexibility and performance.

### 3.7 Turns, idles and crowds

A small turn sample showed front/back changes over roughly 1–4 frames. The legacy billboard switched front/side art abruptly when a camera threshold was crossed, including mid-glide. Plan and test view changes rather than letting a threshold cause a pop. Options include real 3D volume, articulated rig, layered projection or controlled interpolation.

Characters in holds were largely still except for motivated acting (one example: head loll with a clear move, hold and return). Background crowds could remain still while the camera or hero action supplies motion. Secondary motion is valid when motivated; avoid unexplained perpetual loops.

## 4. Character drawing and generation methods

These are reusable construction techniques, not a prescribed appearance.

### 4.1 Parametric contours

The source fitted head contours with a superellipse-like model. A reusable contour generator may expose horizontal/vertical radii, separate upper/lower exponents, taper, facing-side asymmetry, rotation and low-amplitude seeded variation. Generate points from signed powers of sine/cosine, then apply taper, asymmetry, rotation and deterministic noise. Seed per character so the same identity regenerates consistently; never randomise the contour independently every frame. This is one possible technique, not a requirement for every design.

### 4.2 Layering, clipping and attachment

The source drawing system separated body parts and used explicit draw order. General approach:
1. rear limbs/accessories;
2. torso/body volume;
3. clothing panels, straps and markings clipped or attached to the body;
4. head and attached headwear;
5. foreground limbs, held props and facial details in correct occlusion order.

Garments and straps should follow the body rather than float as flat overlays. Use clipping, surface coordinates, skinned geometry or stable attachment points. Give props explicit grip/contact points.

### 4.3 Multi-view construction and invisible-cylinder analogy

Think of an invisible rounded underlying body volume with clothing, seams, straps, hair, hats and accessories attached around it. As the character turns, the same outfit is revealed from side and rear; it is not replaced by a mirrored front drawing. The proxy is never visible in the final image.

It need not be a literal cylinder. It can be a rounded mesh, parametric surface, skinned geometry, layered 2D shapes attached to a 3D proxy, or a hybrid. Choose the simplest method that supports the required views and actions.

Before detailed construction, create a character sheet for each important character:
- consistent full-body front, side, rear and three-quarter views;
- matching neutral pose and proportions across views;
- face/head close-up;
- clothing layers and garment boundaries;
- hair, headwear, footwear and accessories;
- props and their attachment/grip locations;
- expressions and story-specific action poses.

Use supplied frames as evidence. Mark hidden/unseen details as interpretations for review. A sheet is a design deliverable, not proof of a functioning rig.

### 4.4 Facial controls

The source used a named expression table. A more flexible system can expose eye openness/blink, gaze, brow height/angle, mouth width/opening/shape, jaw opening, head tilt and optional side asymmetry. Named expressions can be presets over these parameters and blended when performance requires it. Keep controls in head space so they remain stable during turns.

### 4.5 Drawing is not rigging

The legacy bridge/card system draws Canvas2D characters on camera-facing planes. It is not a general articulated character system. A target proof should demonstrate a continuous full turn, stable clothing/accessory attachment, planted walk, reach/grip at a real prop contact point, required sit/crouch/fall actions, expression changes/blending and coherent scene lighting. A sheet or isolated drawing does not prove these behaviours.

## 5. Depth-of-field research retained

The source depth study labelled 539 frames sampled about every two seconds. It measured edge spread with fitted edge profiles and sampled subject/background/foreground boxes, masking caption areas.

| Shot type | DOF active | Background sigma at 720p when active (median, IQR) | Approx. blur-disc radius at 1080p |
|---|---:|---:|---:|
| Close-up | 42% | 4.2 (2.8–4.4) | 12.5 px |
| Medium | 21% | 4.0 (1.9–4.9) | 12 px |
| Full | 18% | 2.7 (2.0–3.4) | 8 px |
| Wide | 24% | 1.9 (1.4–2.5) | 5.7 px |
| Inserts | 46% | 2.8 | 8.3 px |

Across non-transition frames, above-head median blur was 0.57 sigma (IQR 0.38–1.07); about 27% had background sigma above 1.0. DOF was selective, not permanently on. Subjects generally remained sharp while selected backgrounds or near foreground objects softened.

A thin-lens-like relationship fitted better than constant blur: blur grows with distance from the focus plane and saturates. Near foreground objects can blur too. No convincing focus pulls within shots were found; some whole-frame blur pulses were transition effects.

Legacy implementation caution: the existing postprocessing DOF capped bokeh radius too low to show separation. Raising it risked sparse sampling and dark halos. The source proposed a thin-lens gather pass but did not validate it in an integrated render. Treat that as a proposal, not a tested fix.

## 6. Limitations and validation

- Camera measurements are stronger than gait conclusions; the clean-walker sample was small.
- Arm swing was not reliably measurable.
- Some foot-slide values were inferred from simplified leg formulas, not 3D contact.
- Turn examples were few and do not establish one universal turn speed.
- Some legacy comparisons were computed from source formulas rather than rendered output.
- The DOF implementation proposal was not integrated/rendered.
- Appearance recipes from the original reports are intentionally not carried forward.

For any adopted technique, test one representative character/shot in the actual host project; render a short range; inspect at playback speed and frame-by-frame for contact, attachment, silhouette and occlusion; record measured outcomes; and obtain approval before applying a materially different direction broadly.

## 7. Original study inventory

The old bundle contained 20 contact sheets, 38 extracted stills, eight written reports (`CONTEXT.md`, `characters.md`, `depth.md`, `grade.md`, `lighting.md`, `motion.md`, `outlines.md`, `textures.md`), `STYLE_BIBLE.md`, plus scripts, CSV/JSON measurements, crops, side-by-sides and prototype recipes. This cleaned document draws primarily from motion, characters and the DOF portion of depth. Grade, palette, lighting appearance, outline style, texture appearance and creator-specific look recommendations were reviewed but excluded.
