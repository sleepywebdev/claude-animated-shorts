# Production Quality Assurance

## QA is visual and temporal
Compilation success is not visual QA. Contact sheets help inspect composition and consistency but cannot replace watching the actual video. Review at native resolution and normal playback speed.

## Required review dimensions
- composition and screen-space readability;
- model silhouette, proportions and detail;
- material quality, texture seams and repetition;
- lighting, shadows, reflections and exposure;
- character identity, pose, foot planting and contact;
- prop interactions and persistent world-state changes;
- camera motion, easing, focus and transitions;
- continuity across adjacent shots;
- narration timing, SFX alignment and music balance;
- export integrity and reproducibility.

## Review views
Inspect wide, medium and close shots where relevant; front/side/rear/three-quarter views for rotating assets; before/contact/after frames for interactions; all required lighting presets; and the full camera path.

## Defect severity
- **Blocker:** story action impossible/unreadable, wrong character/prop, broken continuity, missing shot, severe clipping, camera jump, failed export or unlicensed asset.
- **Major:** visible placeholder model, bad silhouette, foot sliding, hand not contacting prop, world interaction cosmetic-only, lighting mismatch, significant texture/shadow artefact.
- **Minor:** small detail, polish or timing issue that does not undermine the shot.

Do not approve a stage with blockers or unresolved major defects.

## Approval gates
1. brief and references;
2. shot plan/storyboard;
3. greybox;
4. character design and turntable;
5. hero assets;
6. physical interaction proof;
7. materials and lighting;
8. animation/camera playblast;
9. full draft;
10. final export.

At every gate, show rendered evidence and disclose known defects. Ask the user when a change alters the agreed visual or technical direction.
