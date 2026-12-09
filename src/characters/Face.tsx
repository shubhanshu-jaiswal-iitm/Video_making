import React from "react";
import { Mood } from "./types";
export type FaceCfg = { x1: number; x2: number; ey: number; mx: number; my: number };
const D = "#0d0f18";
export const Face: React.FC<{ cfg: FaceCfg; mood: Mood; blink: number; mouthOpen: number }> = ({ cfg: c, mood, blink, mouthOpen }) => {
  const worried = mood === "worried";
  const big = mood === "surprised" ? 11 : 9;
  const ry = Math.max(1.5, big * blink);
  const st = { stroke: D, strokeWidth: 3.5, fill: "none", strokeLinecap: "round" as const };
  let mouth: React.ReactNode;
  if (mouthOpen > 0.05) mouth = <ellipse cx={c.mx} cy={c.my + 2} rx={9} ry={2 + mouthOpen * 11} fill={D} />;
  else if (worried) mouth = <path d={`M${c.mx - 9} ${c.my + 6} Q${c.mx} ${c.my - 4} ${c.mx + 9} ${c.my + 6}`} {...st} />;
  else if (mood === "surprised") mouth = <ellipse cx={c.mx} cy={c.my + 3} rx={6} ry={8} fill={D} />;
  else if (mood === "thinking") mouth = <line x1={c.mx - 8} y1={c.my + 2} x2={c.mx + 10} y2={c.my} {...st} />;
  else if (mood === "excited") mouth = <path d={`M${c.mx - 12} ${c.my - 2} Q${c.mx} ${c.my + 18} ${c.mx + 12} ${c.my - 2} Z`} fill={D} />;
  else mouth = <path d={`M${c.mx - 10} ${c.my} Q${c.mx} ${c.my + 12} ${c.mx + 10} ${c.my}`} {...st} />;
  return (
    <g>
      {[c.x1, c.x2].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={c.ey} rx={big} ry={ry} fill="#fff" />
          {blink > 0.4 && <circle cx={x} cy={c.ey + (worried ? 2 : 0)} r={4.5} fill={D} />}
        </g>
      ))}
      {worried && (
        <>
          <line x1={c.x1 - 9} y1={c.ey - 12} x2={c.x1 + 8} y2={c.ey - 19} {...st} strokeWidth={3} />
          <line x1={c.x2 - 8} y1={c.ey - 19} x2={c.x2 + 9} y2={c.ey - 12} {...st} strokeWidth={3} />
          <path d={`M${c.x2 + 20} ${c.ey - 8} q6 9 0 13 q-6 -4 0 -13`} fill="#38bdf8" />
        </>
      )}
      {mouth}
    </g>
  );
};
