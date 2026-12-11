# Animation and Character Interaction Standard

## Motion quality
Character motion must communicate weight, balance, intention and contact. Avoid robotic linear interpolation, sudden pose swaps, foot sliding, limb stretching and unexplained popping.

## Motion phases
For readable actions, author anticipation, execution, contact/impact, follow-through and settle. Not every action needs all five phases, but the animator must choose deliberately.

## FK and IK
Use forward kinematics for authored joint motion. Use inverse kinematics for tasks such as planted feet, reaching, gripping, sitting and bracing. IK targets must be in the correct coordinate space and have reachable distances. Respect joint limits and avoid unnatural elbow/knee flips.

## Foot planting
During stance, lock the foot target in world space while the pelvis and body move. Release and reposition the foot during swing. Blend into/out of planted states smoothly. Validate on uneven ground if the shot requires it.

## Hand/prop contact
Props expose named contact targets. Hand motion approaches the target, establishes contact, maintains a grip/constraint while required, and releases cleanly. The prop follows the grip only during the held state. Contact should be visible and plausible from the shot camera.

## Expression performance
Use continuous parameters for brows, eyelids, gaze, pupils, mouth, jaw and head tilt. Blend emotional dimensions rather than selecting only one fixed face. Time changes against narration and action; do not automatically generate final emotional acting without review.

Expression transitions should be smooth and intentionally staggered. For example, brows can lead, mouth can follow, and a blink can conceal a discrete eye-shape transition. Small head/torso secondary motion may reinforce the change.

## Secondary motion
Use restrained follow-through for head, clothing, hair and accessories. Secondary motion must not undermine silhouette, attachment or identity. Do not add noisy movement without story purpose.

## Validation
Review motion at normal speed and frame-by-frame. Check planted feet, limb lengths, joint arcs, prop contact, collision, timing, weight shift, expression transitions and continuity.
