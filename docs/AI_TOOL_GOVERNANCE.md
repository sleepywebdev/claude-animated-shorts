# AI Tool Governance — Scene and Asset Production Workflow

**Status:** Approved governance standard for the documented target workflow.  
**Scope:** Tool selection, agent responsibilities, asset sourcing, procedural construction, visual generation, reference research, verification and user approval.  
**Relationship to the pipeline:** This document governs *how* the stages in [Production Master Guide](PRODUCTION_MASTER_GUIDE.md) are carried out. It does not replace or reorder those stages.

## 1. Governing principle

**Tools serve the production requirements; production requirements do not bend to suit the tools.**

The AI must first understand the object, shot, visual target, interaction and quality requirement. Only then may it choose a construction or assistance tool. It must not choose a convenient tool first and force the scene into whatever that tool can produce.

The approved scene representation and the actual project renderer are the source of truth for each shot. A reference image, generated image, asset-library preview, modelling-tool viewport or code description is not proof that the integrated final output works. A scene may be image-based, layered 2D, 3D or hybrid.

## 2. Mandatory decision order

For each asset, effect, character feature or scene task, the agent must:

1. Read the shot specification and identify what the audience must see.
2. Identify the object's real or intended form, dimensions, components, materials, motion and contact requirements.
3. Check available references and record uncertainty.
4. Decide what must be genuine geometry, what can be material/texture detail, and what must be animated or stateful.
5. Compare viable construction methods: bespoke Three.js geometry, procedural generation, authored/imported model, modified premade asset, texture/decal, shader, simulation or a hybrid.
6. Select the method most likely to satisfy the visual, technical, continuity, performance and licensing requirements.
7. Build a small proof when the choice carries significant uncertainty.
8. Render and inspect the result in the actual project renderer.
9. Report limitations honestly and request user approval when a decision changes the approved direction.

Do not skip directly from a written description to a finished-looking claim.

## 3. The actual project renderer is the source of truth

Use the project's actual render/composition pipeline for final output. In this repository, Remotion remains the composition/render host where already used. Three.js is the runtime source of truth for 3D assets and systems, but it is not mandatory for every scene or background. Image references, layered 2D compositions and hybrid scenes are valid when they meet the shot requirements.

- A 3D asset must instantiate, animate, light and render through the project's Three.js runtime.
- An image/reference plate or layered 2D scene must be reusable, editable where required, and reproducibly composited through the project pipeline.
- A hybrid scene must define which elements belong to the 2D/reference and 3D layers and how depth, occlusion, lighting and camera movement are reconciled.
- Imported assets must be checked for scale, orientation, origin, transforms, normals, UVs, material compatibility, animation/rig compatibility and dependencies.
- Any conversion or preprocessing step must be reproducible and documented.
- Materials must obey the project's colour-management, tone-mapping and lighting conventions.
- Geometry must work from the actual camera paths, not only in an external modelling viewport.
- Interactive 3D components must expose meaningful transforms, pivots, contact points or state interfaces to the runtime. 2D/reference-based changes must expose stable target regions/layers, timing and resulting visual states.
- The project must not depend on a modeller being open or on undocumented manual steps to reproduce the final render.
- Reuse approved scene references and unchanged background regions; do not regenerate the whole background for every frame when only a local change is needed.

Blender or another DCC application may be used as an authoring or inspection tool if useful, but it is not a substitute for integration into the actual project pipeline. The invisible-cylinder character analogy does not imply Blender use.

## 4. Construction methods: choose per object

There is no universal modelling method. Choose the method that achieves the target most convincingly.

| Method | Appropriate when | Reject or reconsider when |
|---|---|---|
| Bespoke Three.js geometry | Silhouette, topology, pivots or procedural variation need precise control | The geometry becomes unmaintainable or a better authored source clearly exists |
| Procedural modelling | Many related forms, terrain, vegetation, repeated components or runtime variation are needed | Randomness produces generic, repetitive or uncontrolled results |
| Authored/imported model | A complex hero asset is better built in a dedicated modelling tool | It cannot be integrated, modified, licensed or reproduced reliably |
| Modified premade model | A strong base exists and can be brought up to the art direction | Its topology, proportions or style impose unacceptable compromises |
| Texture/decal | Surface colour, markings, labels, grain or fine non-silhouette detail is needed | The feature needs real thickness, parallax, a changing silhouette or physical interaction |
| Shader/material effect | Surface response, procedural variation or lighting response is required | It fakes a physical change that the camera can clearly see |
| Physics/constraints | Contact, collision, momentum or coupled movement matters | A full simulation adds instability without improving the visible result |
| Authored/procedural animation | Timing and shape need deterministic artistic control | It violates contact, continuity or physical consequences |
| Hybrid | Different parts of the problem need different strengths | The integration becomes harder to validate than a simpler coherent approach |

The agent must explain the chosen method for hero assets and technically unusual interactions. It need not write an essay for routine, low-risk implementation details.

## 5. Procedural modelling standard

Procedural does not mean primitive, generic or low-detail. It means the geometry is generated by rules or code.

For every procedural asset:

- Define the intended silhouette and proportions before generating geometry.
- Identify major components and which must be separate meshes.
- Use controlled parameters with meaningful names and documented units.
- Use deterministic seeds when randomness is involved, so renders are reproducible.
- Constrain random variation by the object's design; do not randomise structural features arbitrarily.
- Build sufficient topology for the closest planned camera and expected deformation.
- Use correct normals, thickness, bevels and UVs where needed.
- Avoid coincident surfaces, z-fighting, disconnected components and obvious intersections.
- Provide named pivots/anchors for moving parts and interactions.
- Support a preview or debug mode that exposes component boundaries and key dimensions.
- Validate at multiple angles and under the approved lighting presets.

A primitive may be used as a component when it is genuinely the correct shape (for example, a cylindrical axle). It must not stand in for a complete complex object merely because it is fast.

## 6. Asset-library and premade-model policy

Asset search is optional and subordinate to the modelling stages. The agent must not spend disproportionate effort searching libraries when a bespoke model is the clearer route.

Before accepting an external model, assess:

1. **Silhouette and proportions:** recognisable and correct from all required views.
2. **Construction:** required components exist; openings, thickness and moving parts are not merely painted on when they must be physical.
3. **Geometry quality:** topology, normals, intersections, density and deformation suitability.
4. **Materials:** style, texture resolution, UV quality, roughness/metalness and compatibility with the project's lighting.
5. **Rigging and pivots:** useful origins, hierarchy, joints and animation compatibility where required.
6. **Scale and orientation:** can be converted without breaking scene coordinates or interactions.
7. **Performance:** reasonable draw calls, geometry size, texture memory and loading cost.
8. **Editability:** the project can make required changes without destructive workarounds.
9. **Licence and provenance:** source, creator, licence version, attribution and redistribution restrictions are recorded.
10. **Visual fit:** matches the approved art direction and does not look like an unrelated asset pasted into the scene.

A failed criterion must be recorded with a decision: modify, replace, build from scratch, or ask the user. “Free”, “popular”, “high polygon count” and “looks good in the thumbnail” are not quality criteria.

Do not download or commit an asset until its licence and source are understood. Do not redistribute reference media or third-party assets merely because they are publicly viewable.

## 7. Reference research and uncertainty

Research is a means of understanding the design, not a substitute for judgement.

For an unfamiliar, historical, mechanical or story-critical object:

- Identify the intended type, variant, era and context.
- Prefer multiple views from credible sources.
- Separate verified features from assumptions.
- Record which details are essential at the planned camera distance.
- Note uncertain dimensions or hidden construction rather than inventing precision.
- Ask the user for a reference when multiple plausible designs would materially change the visual result.

A single image can establish a front silhouette but cannot prove the rear, underside or internal construction. Do not claim unseen details are historically accurate.

If web research is used, record source URLs and access dates in the asset/reference register. Verify licence and reuse permission separately; a research page is not automatically an asset licence.

## 8. Image-generation and visual-assistance tools

Generated images may be useful for concept exploration, moodboards, colour studies, decals or texture sources where permitted. They are not automatically usable final assets.

A single generated/reference image is insufficient on its own when the shot requires:
- large viewpoint changes or a camera orbit beyond the reference's supported perspective;
- visible thickness, changing silhouette or parallax that the plate cannot provide;
- occlusion by or between independently moving components;
- deformation, collision or physical contact that must be represented accurately;
- cast shadows that must respond dynamically to changing scene lighting;
- persistent local changes that cannot be retained consistently by an image edit or layer.

These requirements do not automatically mandate a complete 3D world. Extend the reference, separate layers, add selected 3D elements, use compositing or choose a hybrid. Use full 3D only where it materially solves the shot requirement.

If a generated image is used as a texture or decal, check perspective distortion, seams, resolution, style consistency, transparency, licence/terms and whether it remains plausible across all required views. Do not bake lighting or shadows into a texture when the object must respond to changing lighting.

Never present a generated concept image as a render of the actual Three.js implementation. Label concept art, reference, viewport capture and final runtime render distinctly.

## 9. Character-specific governance

The character system has two coordinated responsibilities:

- the articulated rig defines 3D motion, joint positions, balance, contact and interaction;
- the rendered character preserves the approved stylised 2D identity and design.

The invisible-cylinder wrapping idea is a visual/construction requirement for coherent turns, especially clothing and accessories. It is not a mandate to use a literal visible cylinder, a particular DCC tool or one specific deformation algorithm.

The implementation agent may evaluate cylindrical parameterisation, skinned geometry, projected 2D drawing, view-dependent deformation or a hybrid. It must compare them against full turns, front/profile/back views, crouching, reaching and seated poses. It must show the user a proof before committing to a materially different interpretation.

Prioritise stable silhouette, proportions, colour regions, garment boundaries, hats, hair and accessories. Clothing wrinkles are secondary unless the user later changes that priority.

## 10. Agent roles and review independence

When multiple agents or tools are available, assign explicit responsibilities rather than asking several agents to make overlapping uncontrolled changes.

Suggested roles:

- **Production/lead agent:** owns the shot requirements, coordinates dependencies and reports decisions to the user.
- **Implementation agent:** changes code and builds the Three.js systems.
- **Visual reviewer:** inspects actual renders/playbacks against references and acceptance criteria.
- **Technical reviewer:** checks architecture, correctness, performance, reproducibility and tests.
- **User:** approves creative direction and material trade-offs; the user is the final visual authority.

One agent may perform multiple roles when necessary, but it must still produce the corresponding evidence. A self-review is not independent verification. A second agent's opinion is useful evidence, not user approval.

The agent must not claim that another agent was consulted unless that consultation actually occurred. If the user is working in VS Code with a separate coding/visual agent, prepare an explicit hand-off rather than pretending to control that agent.

## 11. Proof-of-concept policy

Before building a large system around an uncertain method, construct the smallest representative test that can prove or disprove it.

Examples:
- one hero object turntable to validate procedural geometry and materials;
- one character full-turn sheet to validate clothing/accessory wrapping;
- one foot-plant/reach test to validate rig and IK;
- one small terrain patch to validate digging and persistent dirt displacement;
- one headlight scene to validate lighting interaction;
- one camera path through a doorway to validate collision-free continuous movement.

A proof must exercise the actual runtime path. A standalone mockup that cannot be integrated is only a concept test.

Define success criteria before building the proof. Show the result to the user when it establishes a visual direction or resolves a significant design choice. If it fails, report why and revise the method rather than hiding the failure.

## 12. User consultation and approval triggers

Ask the user before proceeding when:
- two or more plausible interpretations would produce materially different designs;
- a reference is missing for a story-critical or visually distinctive object;
- a proposed tool or method changes the approved appearance or workflow;
- an asset has unclear licensing or redistribution conditions;
- a performance shortcut would be visible in a planned shot;
- the proposed solution cannot meet a stated non-negotiable requirement;
- a transition, camera exception or visual compromise needs permission;
- the agent wants to replace an approved asset, character design, material style or architecture.

Do not ask the user to approve every routine implementation detail. Make low-risk reversible decisions within the approved direction, document them, and show the results at the agreed gates. Ask one clear question at a time and explain why the answer matters.

If the agent believes a better option exists, it must state:
1. the current approved approach;
2. the proposed alternative;
3. the visual/technical benefit;
4. the trade-offs and risks;
5. whether the change is reversible;
6. what evidence can be shown before deciding.

Do not silently switch.

## 13. Render and verification evidence

Evidence must be clearly labelled:

- **Concept/reference:** external or generated inspiration; not the project output.
- **Model preview/turntable:** asset inspection; may not include final scene integration.
- **Project runtime render:** output produced by the actual project pipeline (including image/2D composition, Three.js elements or a hybrid).
- **Playblast:** timed preview of the actual animation/camera path; may be lower quality.
- **Final render:** approved export settings and complete audio/video output.

For every significant asset or system, retain enough evidence to reproduce the review:
- source revision/commit;
- asset identifier and version;
- render settings and lighting preset;
- camera/view and frame/timecode;
- deterministic random seed where applicable;
- known defects and limitations;
- approval status.

A screenshot of source code, a successful typecheck or a model-library thumbnail is not visual evidence. Code passing tests does not prove that the render looks right; a good still does not prove that animation or interaction works.

## 14. Performance and quality trade-offs

Visual quality is the priority, but the project must remain renderable and maintainable. Optimisation must preserve the approved appearance at the actual output resolution and camera path.

Use camera distance, screen-space size, motion, duration and story importance to decide where detail is needed. Do not simplify a hero object merely because it is expensive. Prefer measured optimisations such as instancing repeated geometry, texture atlases, level of detail, batching, culling and caching where they do not create visible defects.

Before reducing quality, identify the bottleneck with profiling or measured render timings. State the expected visual impact and ask the user if the compromise is noticeable or changes the approved result. Do not remove required world interaction, camera motion, shadows or model components as an undocumented performance shortcut.

## 15. Repository and implementation discipline

- Preserve the existing bridge/card pipeline unless the user explicitly approves a change.
- Implement the articulated workflow as a separate mode or isolated architecture until compatibility is proven.
- Keep third-party asset provenance and licences with the asset.
- Keep private/copyrighted references out of public commits unless redistribution is authorised.
- Avoid adding a dependency solely because it is fashionable; explain its purpose, maintenance status and integration cost.
- Pin or record relevant tool/library versions for reproducible builds.
- Keep generated outputs, caches and large temporary files out of source control unless explicitly required.
- Do not commit credentials, private URLs, local paths containing personal information or unlicensed media.
- Document manual authoring steps and any external tools needed to reproduce the output.

## 16. Definition of done for tool use

Tool selection and use are complete only when:
- the method was chosen from the shot/object requirements, not convenience;
- any external asset has passed the acceptance checklist and has provenance/licence records;
- generated imagery is correctly classified as concept, texture or other permitted use;
- the final result works in the actual project renderer; any 3D elements work in the Three.js runtime;
- geometry, materials, pivots, animation and interactions satisfy their relevant specialist standards;
- actual render/playback evidence has been inspected;
- material trade-offs and unresolved limitations are disclosed;
- required user approvals are recorded.

**Remember:** tools are helpers. The production pipeline, approved visual target and rendered result are the standard.
