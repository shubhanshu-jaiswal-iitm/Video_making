# Video Making — Automated Remotion Reels

A Remotion (`1080×1920`, `30fps`) pipeline for generating vertical finance/educational Reels with animated SVG characters, Edge TTS voice-overs, word-synced captions, audio-reactive lip-sync, and timed scene cards.

## Features

- **Animated SVG Characters** ([src/characters/](file:///c:/Video_making/src/characters/index.ts)): `bull`, `bear`, `coin`, `candle`, and `robot`, with automatic blinking, mood-based motion (`happy`, `worried`, `surprised`, `thinking`, `excited`), and audio-driven mouth movement.
- **Voice-Over & Word Timestamps** ([scripts/voice.py](file:///c:/Video_making/scripts/voice.py)): Generates `voice/vo.mp3` and word-level `{word, start_ms, end_ms}` timings (`voice/words.json`) from [voice/script.txt](file:///c:/Video_making/voice/script.txt) using `edge-tts` (default voice: `en-IN-NeerjaNeural`), and copies them to `public/voice/`.
- **Synced Captions** ([Captions.tsx](file:///c:/Video_making/src/components/Captions.tsx)): Displays 3–4 words at a time in the middle safe zone (`y: 850–1150`), highlighting the active word with a pop-in spring animation.
- **Audio-Reactive Lip-Sync** ([useMouthOpen.ts](file:///c:/Video_making/src/hooks/useMouthOpen.ts)): Analyses `public/voice/vo.mp3` per frame using `@remotion/media-utils` (`useWindowedAudioData` + `visualizeAudioWaveform`), smoothed over 3 frames with a silence threshold.
- **Scene Cards** ([scenes.json](file:///c:/Video_making/scenes.json) + [SceneCard.tsx](file:///c:/Video_making/src/components/SceneCard.tsx)): Displays upper-area title/subtitle cards (`y: 200–600`) and updates the character's `mood` based on `startWord` indices into `words.json`.
- **Auto Duration** ([Root.tsx](file:///c:/Video_making/src/Root.tsx)): `calculateMetadata` sets the `Reel` duration to the last word's `end_ms` + 1 second at `30fps`.

## Project Structure

```text
├── reel.json                  # Active character selection (e.g. { "character": "bull" })
├── scenes.json                # Scene definitions (startWord, mood, title, sub)
├── REELS_RULES.md             # Project layout, styling, and character rules
├── scripts/
│   └── voice.py               # Edge TTS generator -> voice/ & public/voice/
├── voice/
│   ├── script.txt             # Input voice-over script
│   ├── vo.mp3                 # Generated audio
│   └── words.json             # Generated word timestamps
├── public/voice/              # Served to Remotion via staticFile()
├── renders/                   # Rendered MP4 outputs (renders/reel.mp4)
└── src/
    ├── Root.tsx               # Reel & Characters compositions
    ├── Composition.tsx        # Main Reel composition
    ├── CharactersGrid.tsx     # Studio preview grid of all characters
    ├── theme.ts               # Centralized colours, fonts, spacing, sizes
    ├── characters/            # SVG character definitions + _template.tsx
    ├── components/            # Character.tsx, Captions.tsx, SceneCard.tsx
    └── hooks/                 # useMouthOpen.ts
```

## Quick Usage

1. Edit [voice/script.txt](file:///c:/Video_making/voice/script.txt) with your script.
2. Generate voice-over and word timings:
   ```powershell
   .venv\Scripts\python.exe scripts\voice.py
   ```
   Optionally pass a different Edge TTS voice:
   ```powershell
   .venv\Scripts\python.exe scripts\voice.py hi-IN-MadhurNeural
   ```
3. Update [scenes.json](file:///c:/Video_making/scenes.json) (using `startWord` indices from `public/voice/words.json`) and [reel.json](file:///c:/Video_making/reel.json) (`{ "character": "bull" }`).
4. Preview in Remotion Studio:
   ```powershell
   npm run dev
   ```
5. Lint & typecheck:
   ```powershell
   npm run lint
   ```
6. Render the final MP4 to `renders/reel.mp4`:
   ```powershell
   npm run render
   ```

See [SETUP.md](file:///c:/Video_making/SETUP.md) for installation instructions and [REELS_RULES.md](file:///c:/Video_making/REELS_RULES.md) for design and character guidelines.
