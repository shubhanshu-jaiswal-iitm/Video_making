import React from "react";
import { CharProps, CharacterDef } from "./types";

const C = "#38bdf8";

const Body: React.FC<CharProps> = ({ mood, blink, mouthOpen }) => {
  const worried = mood === "worried";
  const surprised = mood === "surprised";
  const thinking = mood === "thinking";
  const arcEyes = mood === "happy" || mood === "excited";

  let mouth: React.ReactNode;
  if (mouthOpen > 0.05) {
    mouth = <ellipse cx={135} cy={382} rx={10} ry={2 + mouthOpen * 11} fill={C} />;
  } else if (mood === "excited") {
    mouth = <path d="M120 376 Q135 396 150 376 Z" fill={C} />;
  } else if (surprised) {
    mouth = <ellipse cx={135} cy={383} rx={7} ry={9} fill={C} />;
  } else if (thinking) {
    mouth = <line x1={125} y1={383} x2={147} y2={380} stroke={C} strokeWidth={4} strokeLinecap="round" />;
  } else if (worried) {
    mouth = <path d="M124 386 Q135 376 146 386" stroke={C} strokeWidth={4} strokeLinecap="round" fill="none" />;
  } else {
    mouth = <path d="M123 378 Q135 390 147 378" stroke={C} strokeWidth={4} strokeLinecap="round" fill="none" />;
  }

  return (
    <g transform="translate(0,-262)">
      <line x1={135} y1={288} x2={135} y2={312} stroke="#94a3b8" strokeWidth={3} />
      <circle cx={135} cy={282} r={8} fill="#ec4899" />
      <rect x={52} y={338} width={14} height={30} rx={6} fill={C} />
      <rect x={204} y={338} width={14} height={30} rx={6} fill={C} />
      <rect x={65} y={310} width={140} height={105} rx={30} fill="#6366f1" />
      <rect x={80} y={325} width={110} height={75} rx={20} fill="#171a26" />
      <rect x={92} y={415} width={86} height={50} rx={20} fill="#4f52d9" />
      <circle cx={135} cy={440} r={6} fill={C} />
      {[108, 162].map((x) => {
        if (arcEyes) {
          return (
            <path
              key={x}
              d={`M${x - 9} 358 Q${x} 344 ${x + 9} 358`}
              stroke={C}
              strokeWidth={4}
              strokeLinecap="round"
              fill="none"
            />
          );
        }
        const isRightThinking = thinking && x === 162;
        const rx = surprised ? 11 : isRightThinking ? 7 : 9;
        const baseRy = surprised ? 14 : isRightThinking ? 7 : 11;
        return <ellipse key={x} cx={x} cy={354} rx={rx} ry={Math.max(1.5, baseRy * blink)} fill={C} />;
      })}
      {mouth}
    </g>
  );
};

export const robot: CharacterDef = { id: "robot", name: "Robot", w: 270, h: 230, Body };
