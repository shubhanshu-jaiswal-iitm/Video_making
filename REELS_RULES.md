# REELS_RULES

> **CRITICAL**: This file MUST be read at the start of every session before making any changes or additions to the project.

## Composition & Format Specifications
- **Dimensions**: Vertical format, exactly **1080x1920** (9:16 aspect ratio).
- **Framerate**: **30 fps**.
- **Duration**: Reels must be **under 60 seconds** (default: 30 seconds / 900 frames at 30fps).

## Visual & Layout Rules
- **No Overlapping**: Text must **never** overlap the character or captions. Maintain designated safe zones for each element.
- **Dynamic Pacing**: Something new appears every **2–3 seconds** (visual cues, transitions, b-roll, highlights, graphic pops) to sustain viewer retention.
- **Styling Source of Truth**: All colours, fonts, and sizes **must come from [src/theme.ts](file:///c:/Video_making/src/theme.ts)**. No ad-hoc hardcoded color codes in components.

## Audio & Timing Rules
- **Voice-over Synchronization**: Everything is timed to specific words in the voice-over.
- **Captions**: Accurately synchronized with Whisper timestamps and placed in clean, non-obstructive caption zones.

## Render & Output Rules
- **Output Directory**: The render command outputs to the `renders/` directory (e.g., `renders/reel.mp4`).
- **Render Command**: `npm run render`

Characters live in src/characters/. To add one: copy _template.tsx, register in index.ts. Select via reel.json.





## Adding a new character

Characters live in `src/characters/`. Each character is one file. Adding one never requires touching shared code.

### 1. Files to touch (only these)

| What | Where |
|---|---|
| New character file | `src/characters/<id>.tsx` (copy from `_template.tsx`) |
| Register it | `src/characters/index.ts` |
| Select it for a video | `reel.json` → `{ "character": "<id>" }` |

**Never edit** `Character.tsx`, `Face.tsx` or `types.ts` when adding a character. They are shared by all characters. The `Characters` preview composition reads the `characters` list, so the new character should appear there automatically.

### 2. Design rules

- **Canvas**: finance characters use viewBox 150x170 (`w: 150, h: 170`). Other sizes are allowed (robot is 270x230); set `w` and `h` to match. Keep the character's feet/bottom close to the bottom of the viewBox so it stands on the ground in the Reel.
- **Flat shapes only**: circle, ellipse, rect, path, polyline, line, text. No gradients, shadows, filters, images or custom fonts.
- **Colours**: use colours from `src/theme.ts` where possible. Finance colours: bull green `#22c55e`, bear red `#ef4444`, gold `#f5b83d`. The reel background is `#0d0f18`, so never make the main body a similar dark colour.
- **Face space**: the head needs a large flat mid or light area for two eyes and a mouth. Eyes about 30-45 units apart; mouth about 35-45 units below the eyes.
- **Drawing order (back to front)**: ears / horns / antenna, then body, then head, then small details (snout, nose, chest arrow), and `<Face />` always last.
- **Sweat drop**: in the `worried` mood a sweat drop appears about 20 units to the right of the right eye. Leave room for it inside the viewBox so it is not cut off.
- **Id**: lowercase, no spaces (`owl`, `piggy`, `goldbar`). This is the value used in `reel.json`.
- **Moods supported by Face**: `happy`, `worried`, `surprised`, `thinking`, `excited`. All must look fine on the new character.

### 3. Step by step

1. Copy `src/characters/_template.tsx` to `src/characters/<id>.tsx`.
2. Set `id`, `name`, `w`, `h`.
3. Replace the `// your shapes` comment with the character's shapes, in drawing order.
4. Define the face config and end the Body with `<Face />`:

```tsx
const cfg = { x1: 55, x2: 95, ey: 70, mx: 75, my: 114 };
// x1 = left eye x, x2 = right eye x, ey = eye y, mx = mouth x, my = mouth y
<Face cfg={cfg} mood={mood} blink={blink} mouthOpen={mouthOpen} />
```

5. Register it in `src/characters/index.ts`:

```ts
import { owl } from "./owl";
export const characters = [bull, bear, coin, candle, robot, owl];
```

6. Select it in `reel.json`:

```json
{ "character": "owl" }
```

7. Run `npm run lint`. It must pass.

### 4. Checklist before calling it done

- [ ] Appears in the `Characters` composition with its name
- [ ] Shows in the `Reel` composition at the bottom centre, not cut off (scale 2.5)
- [ ] Blinks, and the mouth opens when `mouthOpen` > 0
- [ ] `worried` and `surprised` moods look correct (sweat drop fully visible)
- [ ] No colour blends into the `#0d0f18` background
- [ ] `npm run lint` passes

### 5. Prompt format for the agent

When asking the agent to add a character, always give an explicit shape list so nothing is redesigned:

```
Read REELS_RULES.md. Create src/characters/<id>.tsx by copying _template.tsx, using EXACTLY the shapes and colours below, then register it in src/characters/index.ts. Edit nothing else. Run lint.

id: <id>, name: <Name>, w: 150, h: 170
Face cfg: {x1:.., x2:.., ey:.., mx:.., my:..}
Shapes in order:
- <shape 1 with exact numbers and fill>
- <shape 2 ...>
- <Face />
```