# Animated Shorts Production

A repository of reusable animation templates, production standards and agent instructions for creating polished animated shorts. The canonical agent skill is **Codex-native**; the repository also preserves a separate legacy bridge/card workflow.

## Codex skill

Codex discovers repository skills from `.agents/skills/`. The production skill is:

`.agents/skills/animated-shorts-production/SKILL.md`

Open the repository in Codex and ask it to use the **animated-shorts-production** skill, for example:

> Use the animated-shorts-production skill. Create a polished animated short about [TOPIC]. Start by inspecting the workspace and auditing which production stages are implemented; follow the documented planning and approval process. Do not start building before the dry run and planning gates.

The skill follows a simple five-step creative process: plan every scene and shot, block out in plain grey shapes, create the actual models, add appropriate textures and surface detail, then light the scene and finish the camera movement. Technical standards are supporting references to use when relevant, not extra stages or mandatory jargon-heavy checklists. Codex must inspect the actual workspace, report implementation gaps honestly, show real visual evidence and preserve the existing bridge/card workflow.

## Important implementation status

The new production process is an approved **documented target**, not a complete implemented application. This repository contains the production documentation, reusable bridge/card templates and command-line helpers, plus a standalone water inspiration preview. It does not contain a complete Remotion host application or an integrated implementation of the new articulated-character workflow.

See [Implementation Status Audit](docs/IMPLEMENTATION_STATUS_AUDIT.md) for the checked capability-by-capability status. Codex must re-check the current workspace because an actual user's Remotion project may be in a different repository or local folder.

## Production documentation

The [Production Master Guide](docs/PRODUCTION_MASTER_GUIDE.md) controls the target workflow. It defines the production sequence from brief/reference lock and shot planning through blockout, modelling, materials, scene continuity, persistent interactions, lighting, character construction, camera choreography, rendering and QA.

Specialist standards:

- [AI tool governance](docs/AI_TOOL_GOVERNANCE.md)
- [Scene and shot planning](docs/SCENE_AND_SHOT_PLANNING.md)
- [Scene continuity and reference reuse](docs/SCENE_CONTINUITY_AND_REFERENCE_WORKFLOW.md)
- [Greybox and blockout](docs/GREYBOX_AND_BLOCKOUT.md)
- [Asset selection and creation](docs/ASSET_SELECTION_AND_CREATION.md)
- [Three.js modelling standard](docs/THREEJS_MODELLING_STANDARD.md)
- [Materials and textures](docs/MATERIALS_AND_TEXTURES.md)
- [Environment and terrain](docs/ENVIRONMENT_AND_TERRAIN.md)
- [Physics and world interaction](docs/PHYSICS_AND_WORLD_INTERACTION.md)
- [Lighting and presets](docs/LIGHTING_AND_PRESETS.md)
- [Character construction](docs/CHARACTER_CONSTRUCTION.md)
- [Animation and character interaction](docs/ANIMATION_AND_CHARACTER_INTERACTION.md)
- [Animation, camera and character construction research](docs/ANIMATION_AND_CHARACTER_STUDY.md) — cleaned technical study; no borrowed visual-style mandate
- [Cinematography and camera](docs/CINEMATOGRAPHY_AND_CAMERA.md)
- [Rendering and post-processing](docs/RENDERING_AND_POST_PROCESSING.md)
- [Quality assurance](docs/QUALITY_ASSURANCE.md)
- [User approval protocol](docs/USER_APPROVAL_PROTOCOL.md)
- [Progress reporting and dry-run protocol](docs/PROGRESS_REPORTING_AND_DRY_RUN.md)
- [Production ledger template](docs/PRODUCTION_LEDGER_TEMPLATE.md)
- [Implementation hand-off](docs/IMPLEMENTATION_HANDOFF.md)

## User-supplied storyboard references

The recovered WWI trenches storyboard set is catalogued in [User Reference Register](docs/USER_REFERENCE_REGISTER.md). It contains 13 distinct images across sheets 1, 2, 3, 6, 7, 8, 9 and 10, with alternate versions retained. The binary image pack is prepared separately and is not considered committed until its files are verified in the repository.

## Existing reusable material

| Path | Purpose |
|---|---|
| `templates/bridge/` | Existing bridge-specific Three.js world, Canvas2D character cards, camera/story and post-processing |
| `templates/audio/` | Procedural music, sound effects, timeline, DSP and mixing helpers |
| `templates/scripts/` | Bridge still rendering, shot parsing/merging, side-by-side sheets and output QA |
| `inspiration-assets/` | Optional, adaptable technical/visual studies; examples are not mandatory designs |

The legacy bridge/card pipeline is separate from the new articulated-character target. Do not silently replace or destabilise it.

## Inspiration assets

The [inspiration asset library](inspiration-assets/README.md) contains optional studies. Each study is a starting point that can be adapted, replaced or ignored when a scene requires something different. For objects such as cars, aircraft and tanks, use actual editable model geometry when their silhouette, components, camera angle or motion must read in 3D; textures provide surface detail, not missing shape.

The first [water study](inspiration-assets/water/README.md) is a standalone Three.js/Vite preview. It has not yet been integrated into the short-rendering pipeline.

## License

The repository code and documentation are MIT licensed (see [LICENSE](LICENSE)). External references, models, textures, fonts, audio and other third-party material retain their own rights and licences; verify those separately.
