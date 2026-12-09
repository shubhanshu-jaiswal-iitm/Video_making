/**
 * How to register a new character:
 * 1. Copy this file to `src/characters/<your-id>.tsx`.
 * 2. Update `id`, `name`, `w`, `h`, and `cfg` (eye and mouth coordinates for `<Face/>`).
 * 3. Add your SVG shapes inside `<g>` before `<Face/>`.
 * 4. Import and add your exported `CharacterDef` to `characters` in `src/characters/index.ts`.
 * 5. Select it via `reel.json` (`{ "character": "<your-id>" }`).
 */
import React from "react";
import { CharProps, CharacterDef } from "./types";
import { Face, FaceCfg } from "./Face";

const cfg: FaceCfg = { x1: 55, x2: 95, ey: 70, mx: 75, my: 114 };

const Body: React.FC<CharProps> = ({ mood, blink, mouthOpen }) => (
  <g>
    {/* // your shapes */}
    <Face cfg={cfg} mood={mood} blink={blink} mouthOpen={mouthOpen} />
  </g>
);

export const templateCharacter: CharacterDef = { id: "template", name: "Template", w: 150, h: 170, Body };
