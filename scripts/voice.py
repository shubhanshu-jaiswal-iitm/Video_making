import argparse
import asyncio
import json
import shutil
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
SCRIPT_PATH = ROOT / "voice" / "script.txt"
AUDIO_PATH = ROOT / "voice" / "vo.mp3"
WORDS_PATH = ROOT / "voice" / "words.json"
PUBLIC_VOICE_DIR = ROOT / "public" / "voice"


async def generate_voice(text: str, voice: str) -> list[dict]:
    communicate = edge_tts.Communicate(text, voice, boundary="WordBoundary")
    words: list[dict] = []

    with open(AUDIO_PATH, "wb") as audio_file:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio_file.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_ms = round(chunk["offset"] / 10_000, 2)
                end_ms = round((chunk["offset"] + chunk["duration"]) / 10_000, 2)
                words.append(
                    {
                        "word": chunk["text"],
                        "start_ms": start_ms,
                        "end_ms": end_ms,
                    }
                )

    with open(WORDS_PATH, "w", encoding="utf-8") as words_file:
        json.dump(words, words_file, ensure_ascii=False, indent=2)

    PUBLIC_VOICE_DIR.mkdir(parents=True, exist_ok=True)
    shutil.copy2(AUDIO_PATH, PUBLIC_VOICE_DIR / "vo.mp3")
    shutil.copy2(WORDS_PATH, PUBLIC_VOICE_DIR / "words.json")

    return words


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate voice-over and word timestamps.")
    parser.add_argument(
        "voice",
        nargs="?",
        default="en-IN-NeerjaNeural",
        help="Edge TTS voice name (default: en-IN-NeerjaNeural)",
    )
    args = parser.parse_args()

    text = SCRIPT_PATH.read_text(encoding="utf-8").strip()
    words = asyncio.run(generate_voice(text, args.voice))

    total_duration_s = round(words[-1]["end_ms"] / 1000, 2) if words else 0.0
    print(f"Total duration: {total_duration_s}s")
    print(f"Word count: {len(words)}")


if __name__ == "__main__":
    main()
