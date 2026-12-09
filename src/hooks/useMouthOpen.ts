import {
  useWindowedAudioData,
  visualizeAudioWaveform,
} from "@remotion/media-utils";
import { useCurrentFrame, useVideoConfig } from "remotion";

const SMOOTH_FRAMES = 3;
const SILENCE_THRESHOLD = 0.05;
const GAIN = 3.5;

export const useMouthOpen = (audioSrc: string): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: audioSrc,
    frame,
    fps,
    windowInSeconds: 30,
  });

  if (!audioData) {
    return 0;
  }

  const minFrame = Math.ceil(dataOffsetInSeconds * fps);
  let total = 0;

  for (let i = 0; i < SMOOTH_FRAMES; i++) {
    const f = Math.max(minFrame, frame - i);
    const samples = visualizeAudioWaveform({
      fps,
      frame: f,
      audioData,
      numberOfSamples: 128,
      windowInSeconds: 0.05,
      dataOffsetInSeconds,
    });
    const rms = Math.sqrt(
      samples.reduce((sum, s) => sum + s * s, 0) / samples.length,
    );
    total += rms;
  }

  const smoothed = (total / SMOOTH_FRAMES) * GAIN;
  if (smoothed < SILENCE_THRESHOLD) {
    return 0;
  }

  return Math.min(1, smoothed);
};
