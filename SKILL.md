# Skill entry point

This repository's canonical agent skill is now the Codex-native skill:

- `.agents/skills/animated-shorts-production/SKILL.md`

Codex should discover that skill from the repository's `.agents/skills/` directory. Read it before planning or changing an animated-short project.

This root file is retained as a compatibility pointer for tools that expect a top-level `SKILL.md`. It intentionally does not repeat the former Claude-specific workflow. The preserved bridge/card implementation remains available in `templates/bridge/`, `templates/audio/` and `templates/scripts/`; use those only for that separate legacy style.

The controlling production requirements are in `docs/PRODUCTION_MASTER_GUIDE.md` and the linked specialist documents. The new articulated-character production pipeline is documented but is not yet implemented end to end. Inspect the current workspace and `docs/IMPLEMENTATION_STATUS_AUDIT.md` before claiming otherwise.
