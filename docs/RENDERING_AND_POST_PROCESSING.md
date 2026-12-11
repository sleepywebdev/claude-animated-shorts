# Rendering and Post-Processing Standard

## Reproducibility
Lock and document frame rate, resolution, aspect ratio, colour space, tone mapping, exposure, antialiasing, shadow settings, depth of field, motion blur, output codec, audio sample rate and render versions. Final output must be reproducible from source and recorded settings.

## Render stages
Use low-cost previews for iteration, then representative high-quality stills, shot renders and final full sequence. Do not use preview quality to judge final texture, aliasing or temporal stability.

## Temporal stability
Check outlines, texture shimmer, shadow acne, z-fighting, depth-of-field focus, transparency sorting, particles and geometry deformation across adjacent frames. A good still can still fail in motion.

## Finishing
Use post-processing to support the approved look, not hide poor geometry or materials. Grade consistently across shots. Avoid abrupt exposure/white-balance shifts unless motivated and approved.

## Audio
Maintain separate voice, music and SFX stems. Cue SFX against exact action frames/timecodes. Prefer recorded/licensed sounds when the target workflow calls for them. Record source, creator, licence, attribution and restrictions. Duck music under speech and preserve headroom. Review the complete mix, not only individual stems.

## Export checks
Verify frame count, duration, frame rate, resolution, codec, audio sync, audio channel layout and that the output file opens and plays from beginning to end. Preserve logs and render configuration for failures.
