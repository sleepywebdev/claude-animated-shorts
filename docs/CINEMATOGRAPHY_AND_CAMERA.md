# Cinematography and Camera Standard

## Camera is always moving
Every shot contains purposeful movement, even if subtle. Examples include a slow dolly, drift, pan, tilt, orbit, crane, tracking move or gentle push/pull. A static shot requires explicit user approval.

## Smoothness
Use eased spline or curve interpolation for position and orientation. Control acceleration and deceleration; avoid sudden changes in velocity. Camera target movement must be smooth as well as camera position. Avoid abrupt FOV/lens changes, focus snaps and one-frame jumps.

## Story purpose
Each movement must reveal, follow, emphasise, establish scale, guide attention or transition. Do not move merely to satisfy the rule; movement should feel motivated and cinematic.

## Transition policy
No hard cuts or abrupt camera jumps by default. Prefer a continuous physical camera route between locations where feasible. If a physical route is not feasible or harms clarity, propose a smooth alternative and ask the user before using a dissolve or cut. Never silently decide.

## Shot specification
Record start/end transforms, look target, lens/FOV, focus distance, path/control points, easing, movement intent, start/end timing, framing margins and transition compatibility. Test full paths in greybox and again after final assets are installed.

## Camera review
Watch the entire shot at intended playback speed. Inspect horizon stability, subject tracking, parallax, occlusion, motion acceleration, focus, framing and transition continuity. A set of stills cannot approve a camera move.
