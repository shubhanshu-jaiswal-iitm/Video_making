import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { getCharacter } from "../characters";
import { Mood } from "../characters/types";

export type CharacterProps = {
  id: string;
  mood?: Mood;
  mouthOpen?: number;
  scale?: number;
};

export const Character: React.FC<CharacterProps> = ({
  id,
  mood = "happy",
  mouthOpen = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const phase = t % 3.4;
  const blink = phase > 3.2 ? Math.abs(phase - 3.3) / 0.1 : 1;

  let dx = 0;
  let dy = 0;
  if (mood === "happy") {
    dy = -Math.abs(Math.sin(t * 3)) * 5;
  } else if (mood === "excited") {
    dy = -Math.abs(Math.sin(t * 3)) * 10;
  } else if (mood === "worried") {
    dx = Math.sin(t * 28) * 1.3;
  }

  const def = getCharacter(id);
  const Body = def.Body;

  return (
    <svg
      viewBox={`0 0 ${def.w} ${def.h}`}
      width={def.w * scale}
      height={def.h * scale}
      style={{ overflow: "visible" }}
    >
      <g transform={`translate(${dx}, ${dy})`}>
        <Body mood={mood} blink={blink} mouthOpen={mouthOpen} />
      </g>
    </svg>
  );
};
