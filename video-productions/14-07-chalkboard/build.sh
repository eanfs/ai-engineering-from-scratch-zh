#!/bin/sh
# One command: 14-07 记忆的换页 (Chalkboard, Mandarin narration by MiniMax, bilingual subtitles).
#   sh build.sh   fonts and chalk recordings (if missing) → voice (if missing) → speech check → subtitle subset
#                  → events → score/foley/mix → picture (30 fps) → master → readcheck → .srt → poster
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-/Users/lirichen/lemo-opuscar}
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the lemo-opuscar library folder"; exit 1; }
PY="$LIB/.venv/bin/python"
NAME=14-07-chalkboard
FPS=30
WORKERS=${WORKERS:-2}
cd "$LIB"

# fonts (OFL) and chalk recordings (CC0 / CC BY)
for f in EMSDelight EMSCasualHand; do [ -f "$HERE/fonts/$f.svg" ] || curl -sfL -o "$HERE/fonts/$f.svg" "https://gitlab.com/oskay/svg-fonts/-/raw/master/fonts/EMS/$f.svg"; done
[ -f "$HERE/fonts/LXGWWenKai-Regular.ttf" ] || curl -sfL -o "$HERE/fonts/LXGWWenKai-Regular.ttf" https://github.com/lxgw/LxgwWenKai/releases/download/v1.530/LXGWWenKai-Regular.ttf
C=https://upload.wikimedia.org/wikipedia/commons
mkdir -p "$HERE/foley/raw"
[ -f "$HERE/foley/raw/chalk-on-chalkboard.wav" ] || curl -sfL -o "$HERE/foley/raw/chalk-on-chalkboard.wav" "$C/8/81/264944_chalk-on-chalkboard.wav"
[ -f "$HERE/foley/raw/Chalkboard-writing.ogg" ] || curl -sfL -o "$HERE/foley/raw/Chalkboard-writing.ogg" "$C/3/36/Chalkboard-writing.ogg"
[ -f "$HERE/foley/raw/WWS_Chalk.ogg" ] || curl -sfL -o "$HERE/foley/raw/WWS_Chalk.ogg" "$C/2/20/WWS_Chalk.ogg"
[ -f "$HERE/foley/lib/index.json" ] || "$PY" -I "$HERE/tools/foley_lib.py" "$HERE/foley/lib" fat="$HERE/foley/raw/chalk-on-chalkboard.wav" tom="$HERE/foley/raw/Chalkboard-writing.ogg" wws="$HERE/foley/raw/WWS_Chalk.ogg"

# voice: MiniMax TTS through the local connector; every line passes the speech-to-text check
[ -f "$HERE/voice/out/v08.wav" ] || python3 "$HERE/tools/voice.py"
"$PY" core/tts/asr_check.py "$HERE/voice/lines.json" "$HERE/voice/out" --lang zh

# subtitle font subset from the strings in SUB
"$PY" "$HERE/tools/subset.py"

# events from the page, then the score, the chalk foley and the mix
node core/render/events.mjs "$HERE"
"$PY" "$HERE/mix.py"

# picture and master
node core/render/video.mjs "$HERE" --fps $FPS --workers "$WORKERS" --out "$HERE/out/video.mp4"
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/$NAME.mp4" $FPS 1

# reading time, subtitles, poster
node core/render/readcheck.mjs "$HERE" > "$HERE/out/readcheck.txt" || { grep '^BAD' "$HERE/out/readcheck.txt" || true; }
"$PY" "$HERE/tools/srt.py" "$HERE/$NAME.srt"
node core/render/still.mjs "$HERE" 50 --prefix poster_ --out "$HERE/out"
cp "$HERE/out/poster_50.jpg" "$HERE/poster.jpg"
echo "done: $HERE/$NAME.mp4"