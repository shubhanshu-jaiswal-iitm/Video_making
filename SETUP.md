# Setup Guide

## Prerequisites

- **Node.js**: `^20.19.0 || ^22.13.0 || >=24` (see [package.json](file:///c:/Video_making/package.json))
- **Python**: `3.12+` (for `edge-tts` voice generation)
- **FFmpeg**: Bundled/managed by Remotion during rendering

## 1. Install Node.js Dependencies

```powershell
npm install
```

Key packages installed:
- `remotion` & `@remotion/cli` (`4.0.538`)
- `@remotion/media-utils` (`4.0.538`)
- `react` & `react-dom` (`19.2.3`)
- `eslint`, `typescript`, `prettier`

## 2. Set Up the Python Virtual Environment

Create and activate `.venv`, then install `edge-tts`:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install edge-tts
```

## 3. Generate Initial Voice-Over Assets

The `Reel` composition expects `public/voice/vo.mp3` and `public/voice/words.json`. Generate them from [voice/script.txt](file:///c:/Video_making/voice/script.txt):

```powershell
.venv\Scripts\python.exe scripts\voice.py
```

- Default voice: `en-IN-NeerjaNeural`
- Custom voice example: `.venv\Scripts\python.exe scripts\voice.py hi-IN-MadhurNeural`
- Outputs are saved to `voice/` and automatically copied to `public/voice/`.

## 4. Verify & Run

- **Lint & Typecheck**:
  ```powershell
  npm run lint
  ```
- **Start Remotion Studio** (includes both `Reel` and `Characters` preview compositions):
  ```powershell
  npm run dev
  ```
- **Render Video** (uses `--props=reel.json` and writes to `renders/reel.mp4`):
  ```powershell
  npm run render
  ```
