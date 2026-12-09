import React from "react";
import { CharProps, CharacterDef } from "./types";
import { Face, FaceCfg } from "./Face";

const cfg: FaceCfg = { x1: 55, x2: 95, ey: 72, mx: 75, my: 116 };

const Body: React.FC<CharProps> = ({ mood, blink, mouthOpen }) => (
  <g>
    <circle cx={34} cy={46} r={17} fill="#ef4444" />
    <circle cx={34} cy={46} r={8} fill="#fca5a5" />
    <circle cx={116} cy={46} r={17} fill="#ef4444" />
    <circle cx={116} cy={46} r={8} fill="#fca5a5" />
    <rect x={45} y={124} width={60} height={38} rx={14} fill="#b91c1c" />
    <polyline
      points="56,136 68,146 76,140 94,154"
      stroke="#fff"
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <ellipse cx={75} cy={82} rx={50} ry={46} fill="#ef4444" />
    <ellipse cx={75} cy={104} rx={27} ry={18} fill="#fecaca" />
    <ellipse cx={75} cy={96} rx={8} ry={5.5} fill="#0d0f18" />
    <Face cfg={cfg} mood={mood} blink={blink} mouthOpen={mouthOpen} />
  </g>
);

export const bear: CharacterDef = { id: "bear", name: "Bear", w: 150, h: 170, Body };
