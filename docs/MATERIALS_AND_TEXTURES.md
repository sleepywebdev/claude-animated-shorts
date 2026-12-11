# Materials and Textures Standard

## Core rule
Every visible surface needs an intentional, physically and artistically coherent material. Do not leave default grey, arbitrary gloss, flat placeholder colour or visibly stretched/repeating maps in final shots.

## Material architecture
Use a central material library with named, reusable definitions. Standardise:
- colour-space and texture encoding;
- roughness/metalness conventions;
- normal-map orientation;
- tone mapping and exposure assumptions;
- transparency/alpha handling;
- texture filtering and mipmap behaviour;
- material variants for wear, wetness, dust and damage.

Use Three.js standard/physical materials where suitable. Use custom shaders only when they solve a defined visual requirement and remain compatible with lighting, shadows and colour management.

## Surface authoring options
Choose per asset:
- procedural textures for scalable repeatable surface variation;
- hand-authored maps for distinctive hero assets;
- decals for labels, markings, cracks and localised wear;
- vertex colours for broad organic variation;
- layered maps/materials for painted metal, worn edges, glass, fabric, skin and vegetation;
- geometry for details that affect silhouette or cast meaningful shadows.

## Texture quality checks
Inspect UV seams, texel density, stretching, tiling, mipmaps, compression, normal direction and texture resolution at final camera distance. Add controlled variation to repeated surfaces. Avoid obvious identical tree/grass/stone clones; use shape and material variation, not random noise alone.

## Lighting independence
Base material properties must not be permanently altered by a lighting preset. A daylight-to-night switch changes illumination, atmosphere and exposure—not the object's underlying identity. Review materials under neutral light first, then under all target lighting states.

## Style consistency
Stylised does not mean flat or unfinished. Materials should support the intended cartoon/illustrated 3D look: clear value grouping, controlled roughness, deliberate highlights and readable colour regions. Do not pursue photorealism if it conflicts with the reference style.

## Acceptance
Every visible object has assigned materials; no accidental defaults remain. Texture repetition, seams, stretching and flicker have been checked at delivery resolution. Hero assets have close-up material review and all assets remain coherent under required lighting presets.
