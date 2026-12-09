import React from "react";
import { CharProps, CharacterDef } from "./types";
import { Face, FaceCfg } from "./Face";

const cfg: FaceCfg = { x1: 58, x2: 92, ey: 88, mx: 75, my: 110 };

const Body: React.FC<CharProps> = ({ mood, blink, mouthOpen }) => (
  <g>
    <circle cx={75} cy={86} r={60} fill="#f5b83d" stroke="#d98e04" strokeWidth={5} />
    <circle cx={75} cy={86} r={50} fill="none" stroke="#fde68a" strokeWidth={3} />
    <text x={75} y={62} textAnchor="middle" fontSize={26} fontWeight={500} fill="#b45309">
      ₹
    </text>
    <path d="M126 26 v14 M119 33 h14" stroke="#38bdf8" strokeWidth={3} strokeLinecap="round" />
    <Face cfg={cfg} mood={mood} blink={blink} mouthOpen={mouthOpen} />
  </g>
);

export const coin: CharacterDef = { id: "coin", name: "Rupee coin", w: 150, h: 170, Body };
