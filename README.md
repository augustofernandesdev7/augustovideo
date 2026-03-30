# augustovideo

> Professional Remotion video template. 6-scene structure, per-scene narration sync, PCM SFX, 16:9 + 9:16.

## Stack

- **Remotion 4** — React-based video rendering
- **msedge-tts** — Free Microsoft Edge TTS (no API key needed)
- **PCM WAV synthesis** — Zero-dependency SFX generation

## Quick start

```bash
npm install
npm run generate:sfx      # generates WAV sound effects + ambient music
npm run generate:narration # generates MP3 narration per scene
npm run start             # open Remotion Studio
```

## Render

```bash
npm run render      # 16:9 -> out/video-16x9.mp4
npm run render:916  # 9:16 -> out/video-9x16.mp4
npm run render:all  # both
```

## Customize

1. Edit `src/constants.ts` — set your brand color (`ACCENT`), font, background
2. Edit `scripts/generate-narration.js` — write your scripts per scene
3. Edit `src/scenes/Scene*.tsx` — replace placeholder copy and visuals (search for `// CUSTOMIZE:`)
4. Run `npm run setup` and `npm run render`

## Architecture

```
src/
├── constants.ts          — Brand tokens (color, font, BG)
├── Root.tsx              — Registers 16:9 + 9:16 compositions
├── Video.tsx             — Main 16:9 timeline (audio + scenes)
├── Video916.tsx          — Mobile 9:16 timeline
├── components/
│   ├── FloatingParticles — Ambient background particles
│   ├── ScanLine          — Horizontal scan sweep effect
│   ├── PulseRing         — Expanding glow ring
│   └── CircularProgress  — Animated SVG stat ring
├── scenes/               — 6 scenes (16:9)
└── scenes916/            — 6 scenes (9:16, larger fonts)
```

## Audio sync technique

Each scene has its own narration file. Audio starts 5 frames after the scene.
Visual elements are timed to appear as the narrator says the corresponding phrase:

| Scene | Narration | Duration |
|-------|-----------|----------|
| 1 Hook | Problem statement | ~9s |
| 2 Reveal | Solution reveal | ~4s |
| 3 Feature | Key feature | ~11s |
| 4 Pipeline | Process demo | ~5s |
| 5 Stats | Key metrics | ~8s |
| 6 CTA | Call to action | ~6s |

At 30fps, 130 WPM: 1 word ~= 14 frames.

## Claude AI skill

This repo ships with a Claude skill at `skill/SKILL.md`. Install it:

```bash
# Copy to your Claude skills directory
cp -r skill ~/.claude/skills/augustovideo
```

Then use `/augustovideo` in any Claude Code session to get expert guidance on creating Remotion videos.
