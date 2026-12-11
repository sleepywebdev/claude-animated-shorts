# Greybox and Blockout Standard

## Purpose
Establish a correct spatial foundation before detailed modelling. Greybox is a deliberate production stage, not a low-quality final style.

## Allowed blockout geometry
Use plain untextured grey cubes, rectangular prisms, simple cylinders, planes and low-detail proxies. No final textures, decorative detail or polish is needed. Label proxies with stable IDs so they can be replaced without losing transforms or references.

## Establish a coordinate contract
Document world units, up axis, forward axis, handedness, ground datum, scene origin and scale convention. Use the same convention across models, rigs, camera, physics and imported assets. Validate imported model scale and axis on entry.

## Block every relevant spatial relationship
Block:
- ground/road/terrain profile and boundaries;
- buildings, trees, guardrails and major environmental masses;
- character root positions, facing and travel paths;
- prop dimensions, pivots and interaction targets;
- collision/clearance envelopes;
- camera positions, targets, FOV and motion splines;
- foreground/midground/background depth layers.

## Camera-first validation
Render each shot from its intended camera and preview the entire planned camera path. A scene that works in a free viewport but fails in the actual shot is not approved. Check silhouette separation, screen-space scale, occlusion, safe margins, horizon placement, headroom and readability of the action.

## Physical feasibility
Before detailed work, test whether characters can reach, hold, sit in, pass through, lift or collide with the objects as scripted. Verify vehicle interior clearances, limb reach, foot placement, door swing clearance, wheel/ground contact and camera access.

## Preserve the blockout
Keep proxy IDs and transforms as a coordinate foundation. Final models should inherit or intentionally replace the proxy transform. Do not discard the only record of approved staging.

## Exit checklist
- [ ] Every planned shot has a greybox render.
- [ ] Every camera path has been previewed end-to-end.
- [ ] Scale and world coordinates are consistent.
- [ ] Character paths and prop clearances are feasible.
- [ ] Screen composition is readable throughout movement.
- [ ] Shared environment layout supports all shots.
- [ ] No unresolved staging decision will invalidate detailed modelling.
- [ ] User has reviewed and approved the blockout.
