#!/bin/sh
# One command: 14-07 记忆的换页 (Chalkboard, MiniMax narration, bilingual subtitles).
#   sh build.sh   fonts (if missing) → voice (if missing) → speech check → events → score/foley/mix
#                  → picture (30 fps) → master → readcheck → .srt → poster
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-/Users/lirichen/lemo-opuscar}
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the lemo-opuscar library folder"; exit 1; }
PY="$LIB/.venv/bin/python"
NAME=14-07-memory-board
FPS=30
WORKERS=${WORKERS:-2}
cd "$LIB"

# fonts (OFL)
for f in EMSDelight EMSCasualHand; do [ -f "$HERE/fonts/$f.svg" ] || curl -sfL -o "$HERE/fonts/$f.svg" "https://gitlab.com/oskay/svg-fonts/-/raw/master/fonts/EMS/$f.svg"; done
[ -f "$HERE/fonts/LXGWWenKai-Regular.ttf" ] || curl -sfL -o "$HERE/fonts/LXGWWenKai-Regular.ttf" https://github.com/lxgw/LxgwWenKai/releases/download/v1.530/LXGWWenKai-Regular.ttf

# voice: MiniMax TTS through the local connector; every line passes the speech-to-text check
[ -f "$HERE/voice/out/v08.wav" ] || python3 "$HERE/tools/voice.py"
"$PY" core/tts/asr_check.py "$HERE/voice/lines.json" "$HERE/voice/out" --lang zh

# events from the page, then the score, the chalk and the mix
node core/render/events.mjs "$HERE"
"$PY" "$HERE/mix.py"

# picture and master
node core/render/video.mjs "$HERE" --fps $FPS --workers "$WORKERS" --out "$HERE/out/video.mp4"
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/$NAME.mp4" $FPS 1

# reading time, subtitles, poster
node core/render/readcheck.mjs "$HERE" > "$HERE/out/readcheck.txt"
node "$HERE/tools/srt.mjs" "$HERE" "$HERE/$NAME.srt"
node core/render/still.mjs "$HERE" 50 --prefix poster_ --out "$HERE/out"
cp "$HERE/out/poster_50.jpg" "$HERE/poster.jpg"
echo "done: $HERE/$NAME.mp4"