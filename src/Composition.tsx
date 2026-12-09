import React, { useEffect, useMemo, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import scenesData from "../scenes.json";
import type { Mood } from "./characters/types";
import { Captions, WordTiming } from "./components/Captions";
import { Character } from "./components/Character";
import { SceneCard } from "./components/SceneCard";
import { useMouthOpen } from "./hooks/useMouthOpen";
import { theme } from "./theme";

export type ReelProps = {
  character: string;
};

type SceneDef = {
  startWord: number;
  mood: Mood;
  title: string;
  sub: string;
};

const scenes = scenesData as SceneDef[];
const VOICE_SRC = staticFile("voice/vo.mp3");

export const Reel: React.FC<ReelProps> = ({ character = "bull" }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const mouthOpen = useMouthOpen(VOICE_SRC);

  const [handle] = useState(() => delayRender("Loading scene timings"));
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

  const timedScenes = useMemo(() => {
    if (words.length === 0) {
      return [];
    }
    return scenes
      .map((scene, index) => {
        const word = words[scene.startWord];
        if (!word) {
          return null;
        }
        const startMs = word.start_ms;
        const startFrame = Math.round((startMs / 1000) * fps);
        const nextScene = scenes[index + 1];
        const nextWord = nextScene ? words[nextScene.startWord] : undefined;
        const nextStartMs = nextWord?.start_ms;
        const endFrame =
          nextStartMs !== undefined
            ? Math.round((nextStartMs / 1000) * fps)
            : durationInFrames;

        return {
          ...scene,
          startMs,
          nextStartMs,
          startFrame,
          duration: Math.max(1, endFrame - startFrame),
        };
      })
      .filter((s): s is NonNullable<typeof s> => s !== null);
  }, [words, fps, durationInFrames]);

  const currentMs = (frame / fps) * 1000;
  const activeScene = timedScenes.find(
    (s) =>
      currentMs >= s.startMs &&
      (s.nextStartMs === undefined || currentMs < s.nextStartMs),
  );
  const mood: Mood = activeScene?.mood ?? scenes[0]?.mood ?? "happy";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.background,
        fontFamily: theme.fonts.main,
      }}
    >
      <Audio src={VOICE_SRC} />
      {timedScenes.map((scene, index) => (
        <Sequence
          key={`${scene.startWord}-${index}`}
          from={scene.startFrame}
          durationInFrames={scene.duration}
          layout="none"
        >
          <SceneCard title={scene.title} sub={scene.sub} />
        </Sequence>
      ))}
      <Captions />
      <div
        style={{
          position: "absolute",
          bottom: theme.spacing.xl,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Character id={character} mood={mood} mouthOpen={mouthOpen} scale={2.5} />
      </div>
    </AbsoluteFill>
  );
};
