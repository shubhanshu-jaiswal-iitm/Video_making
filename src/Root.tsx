import { CalculateMetadataFunction, Composition, staticFile } from "remotion";
import { Reel, ReelProps } from "./Composition";
import { Characters } from "./CharactersGrid";
import type { WordTiming } from "./components/Captions";

const FPS = 30;

const calculateReelMetadata: CalculateMetadataFunction<ReelProps> = async () => {
  try {
    const res = await fetch(staticFile("voice/words.json"));
    if (res.ok) {
      const words: WordTiming[] = await res.json();
      if (words.length > 0) {
        const lastEndMs = words[words.length - 1].end_ms;
        return {
          durationInFrames: Math.ceil(((lastEndMs + 1000) / 1000) * FPS),
        };
      }
    }
  } catch {
    // Fallback to default duration if words.json is not available yet
  }

  return {
    durationInFrames: 30 * FPS,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Reel"
        component={Reel}
        durationInFrames={30 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ character: "bull" }}
        calculateMetadata={calculateReelMetadata}
      />
      <Composition
        id="Characters"
        component={Characters}
        durationInFrames={5 * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
