import React from "react";
import { CharProps, CharacterDef } from "./types";
import { Face, FaceCfg } from "./Face";

const cfg: FaceCfg = { x1: 55, x2: 95, ey: 70, mx: 75, my: 114 };

const Body: React.FC<CharProps> = ({ mood, blink, mouthOpen }) => (
  <g>
    <path d="M38 54 Q16 44 18 18 Q40 28 54 48 Z" fill="#f3e8c8" />
    <path d="M112 54 Q134 44 132 18 Q110 28 96 48 Z" fill="#f3e8c8" />
    <ellipse cx={28} cy={72} rx={12} ry={8} fill="#16a34a" />
    <ellipse cx={122} cy={72} rx={12} ry={8} fill="#16a34a" />
    <rect x={45} y={124} width={60} height={38} rx={14} fill="#16a34a" />
    <polyline
      points="56,150 68,140 76,146 94,130"
      stroke="#fff"
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <ellipse cx={75} cy={80} rx={50} ry={46} fill="#22c55e" />
    <ellipse cx={75} cy={102} rx={28} ry={17} fill="#86efac" />
    <circle cx={66} cy={98} r={3} fill="#0d0f18" />
    <circle cx={84} cy={98} r={3} fill="#0d0f18" />
    <Face cfg={cfg} mood={mood} blink={blink} mouthOpen={mouthOpen} />
  </g>
);

export const bull: CharacterDef = { id: "bull", name: "Bull", w: 150, h: 170, Body };
