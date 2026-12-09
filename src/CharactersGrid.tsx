import React from "react";
import { AbsoluteFill } from "remotion";
import { characters } from "./characters";
import { Character } from "./components/Character";
import { theme } from "./theme";

export const Characters: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.background,
        fontFamily: theme.fonts.main,
        padding: theme.spacing.lg,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: theme.spacing.md,
          width: "100%",
        }}
      >
        {characters.map((c) => (
          <div
            key={c.id}
            style={{
              backgroundColor: theme.colors.cardBackground,
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.md,
              width: 440,
              height: 440,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Character id={c.id} scale={c.w > 200 ? 1.15 : 1.5} />
            </div>
            <div
              style={{
                color: theme.colors.textPrimary,
                fontSize: theme.fontSizes.base,
                fontWeight: 700,
                textAlign: "center",
              }}
            >
              {c.name}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
