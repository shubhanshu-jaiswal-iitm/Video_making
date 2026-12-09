import React from "react";
export type Mood = "happy" | "worried" | "surprised" | "thinking" | "excited";
export type CharProps = { mood: Mood; blink: number; mouthOpen: number };
export type CharacterDef = { id: string; name: string; w: number; h: number; Body: React.FC<CharProps> };
