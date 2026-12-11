# Claude Animated Shorts

The free Claude skill from the video **"How to Make Viral Animated Shorts Using Claude (Full Workflow)"**.

It makes 55-70 s vertical animated story shorts: 2D characters in a colourful 3D world, with ink outlines, a painted town, lens blur, gliding cameras, a march score and sound effects. Everything is rendered with three.js inside Remotion on your own PC, with no AI video generator.

Proven on **The Bridge That Fell for a Song**, a 67 s short about the 1831 Broughton bridge.

## What's inside
| Path | What it is |
|---|---|
| `SKILL.md` | The skill: the full pipeline, every rule, every fix, and the final look values |
| `templates/bridge/` | The full source of the bridge short: world, characters, ink, lens blur, grade, story/camera |
| `templates/audio/` | The synthesized sound: SFX, march music, the mix with ducking and loudness |
| `templates/scripts/` | Stills, side-by-side sheets, shot merge and frame-by-frame QA helpers |

## Inspiration asset library\n\nThe optional [inspiration asset library](inspiration-assets/README.md) contains adaptable technical and visual studies. Its examples are not mandatory designs; actual model geometry is used for objects whose shape, components or motion must read in 3D, while textures describe surface detail. The first water study is in [inspiration-assets/water](inspiration-assets/water/README.md).\n\n## Approved production direction

The [Production Master Guide](docs/PRODUCTION_MASTER_GUIDE.md) is the controlling standard for the new animated-shorts workflow, including articulated stylised 2D characters. It defines the full production sequence from reference lock and shot planning through greyboxing, detailed asset creation, materials, environment, visual interactions, lighting, character rigging/animation, continuous camera choreography, rendering and QA. A scene does not have to be a simulated 3D world: reusable image references, layered 2D scenes, 3D scenes and hybrid representations are all permitted. Unchanged backgrounds are reused rather than recreated frame by frame.

The master guide links to detailed specialist standards for every stage, including [scene continuity and reference reuse](docs/SCENE_CONTINUITY_AND_REFERENCE_WORKFLOW.md), the [production ledger template](docs/PRODUCTION_LEDGER_TEMPLATE.md), user approval, implementation hand-off, [AI tool governance](docs/AI_TOOL_GOVERNANCE.md) and the [progress reporting and dry-run protocol](docs/PROGRESS_REPORTING_AND_DRY_RUN.md). Tool governance makes the actual project renderer the source of truth, with Three.js authoritative for 3D elements, keeps premade assets optional, defines how procedural and external tools should be selected, and requires actual rendered evidence. These are approved production requirements, not claims that the new pipeline is already implemented.

The existing bridge/card workflow remains a separate pipeline and must not be replaced or destabilised as part of the new system. See the [reference animation audit and upgrade specification](docs/REFERENCE_ANIMATION_AUDIT_AND_UPGRADE_SPEC.md) for the verified repository audit, current gaps, architecture recommendation and implementation notes.

## Install
1. Copy this folder to `~/.claude/skills/cartoon-3d-short/` (clone it there, or download the ZIP).
2. You need [Remotion](https://www.remotion.dev/) with `@remotion/three`, plus Node, Python 3 and ffmpeg.
3. In Claude Code, say: *"Use the cartoon short skill and make a short about …"*.

Claude then follows `SKILL.md`: topic and facts, then script, then voice, then the shot plan in `story.ts`, then stills, then renders. Agents review rendered frames against the approved shot plan and production standards, and you get the final 2K render and sound mix.

## Notes
- Set `REMOTION_TMP` to a folder on a big drive. Every Remotion bundle copies `public/` (~1.3 GB) into the temp folder.
- Story, characters, voice and visual references should be project-specific and cleared for use.

## License
The code and docs are MIT (see `LICENSE`). The new production workflow requires project-specific, user-approved references; do not assume legacy study material is present.
