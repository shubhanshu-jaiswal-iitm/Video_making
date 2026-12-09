import React from "react";
import { CharProps, CharacterDef } from "./types";
import { Face, FaceCfg } from "./Face";

const cfg: FaceCfg = { x1: 58, x2: 92, ey: 80, mx: 75, my: 108 };

const Body: React.FC<CharProps> = ({ mood, blink, mouthOpen }) => (
  <g>
    <line x1={75} y1={8} x2={75} y2={44} stroke="#94a3b8" strokeWidth={4} strokeLinecap="round" />
    <line x1={75} y1={138} x2={75} y2={164} stroke="#94a3b8" strokeWidth={4} strokeLinecap="round" />
    <rect x={38} y={40} width={74} height={100} rx={14} fill="#22c55e" />
    <rect x={38} y={40} width={74} height={16} rx={8} fill="#4ade80" />
    <Face cfg={cfg} mood={mood} blink={blink} mouthOpen={mouthOpen} />
  </g>
);

export const candle: CharacterDef = { id: "candle", name: "Candle", w: 150, h: 170, Body };
