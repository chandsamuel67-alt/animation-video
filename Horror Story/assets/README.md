# Horror Story asset pipeline

- `characters/` contains one transparent PNG per reusable Raju pose.
- `backgrounds/` contains the full illustrated environment plates.
- `props/` is reserved for props that need independent animation. Static door, clock, and lamp artwork is currently embedded in the environment plates; the phone is embedded in Raju's phone pose.
- `effects/` contains illustrated compositing plates. Fog and contact shadows remain procedural PixiJS effects.
- `audio/` is reserved for recorded ambience, narration, and effects. The current soundscape is generated with Web Audio.

Runtime paths are listed in `asset-manifest.json`.
