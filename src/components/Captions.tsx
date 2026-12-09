import React, { useEffect, useMemo, useState } from "react";
import {
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";

export type WordTiming = {
  word: string;
  start_ms: number;
  end_ms: number;
};

const WORDS_PER_GROUP = 4;

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [handle] = useState(() => delayRender("Loading captions"));
  const [words, setWords] = useState<WordTiming[]>([]);

  useEffect(() => {
    fetch(staticFile("voice/words.json"))
      .then((res) => res.json())
      .then((data: WordTiming[]) => {
        setWords(data);
        continueRender(handle);
      })
      .catch(() => {
        continueRender(handle);
      });
  }, [handle]);

  const groups = useMemo(() => {
    const result: WordTiming[][] = [];
    for (let i = 0; i < words.length; i += WORDS_PER_GROUP) {
      result.push(words.slice(i, i + WORDS_PER_GROUP));
    }
    return result;
  }, [words]);

  const currentMs = (frame / fps) * 1000;

  const activeGroup = useMemo(() => {
    for (let i = 0; i < groups.length; i++) {
      const group = groups[i];
      const groupStart = group[0].start_ms;
      const nextStart =
        i < groups.length - 1
          ? groups[i + 1][0].start_ms
          : group[group.length - 1].end_ms + 300;
      if (currentMs >= groupStart && currentMs < nextStart) {
        return group;
      }
    }
    return null;
  }, [groups, currentMs]);

  if (!activeGroup) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 850,
        height: 300,
        left: theme.spacing.lg,
        right: theme.spacing.lg,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        alignContent: "center",
        columnGap: theme.spacing.sm,
        rowGap: theme.spacing.xs,
        textAlign: "center",
      }}
    >
      {activeGroup.map((w, idx) => {
        const isSpoken = currentMs >= w.start_ms && currentMs <= w.end_ms;
        const hasStarted = currentMs >= w.start_ms;
        const wordStartFrame = (w.start_ms / 1000) * fps;
        const pop = hasStarted
          ? spring({
              frame: Math.max(0, frame - wordStartFrame),
              fps,
              config: { damping: 14, stiffness: 240, mass: 0.4 },
            })
          : 0;
        const scale = hasStarted
          ? interpolate(pop, [0, 1], [0.75, isSpoken ? 1.12 : 1])
          : 1;

        return (
          <span
            key={`${w.start_ms}-${idx}`}
            style={{
              display: "inline-block",
              fontFamily: theme.fonts.heading,
              fontSize: theme.fontSizes["2xl"],
              fontWeight: 800,
              lineHeight: 1.2,
              color: isSpoken ? theme.colors.secondary : theme.colors.textPrimary,
              WebkitTextStroke: `8px ${theme.colors.background}`,
              paintOrder: "stroke fill",
              transform: `scale(${scale})`,
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
