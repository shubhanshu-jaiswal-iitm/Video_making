import { bull } from "./bull";
import { bear } from "./bear";
import { coin } from "./coin";
import { candle } from "./candle";
import { robot } from "./robot";

export const characters = [bull, bear, coin, candle, robot];

export const getCharacter = (id: string) => characters.find((c) => c.id === id) ?? characters[0];
