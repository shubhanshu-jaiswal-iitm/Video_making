import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";

export type SceneCardProps = {
  title: string;
  sub: string;
};

export const SceneCard: React.FC<SceneCardProps> = ({ title, sub }) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const translateY = interpolate(progress, [0, 1], [32, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: theme.spacing.lg,
        right: theme.spacing.lg,
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.lg,
        opacity: progress,
        transform: `translateY(${translateY}px)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: theme.fonts.heading,
          fontSize: theme.fontSizes["3xl"],
          fontWeight: 800,
          lineHeight: 1.1,
          color: theme.colors.textPrimary,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: theme.fonts.main,
          fontSize: theme.fontSizes.lg,
          fontWeight: 500,
          lineHeight: 1.3,
          color: theme.colors.textSecondary,
          marginTop: theme.spacing.sm,
        }}
      >
        {sub}
      </div>
    </div>
  );
};
