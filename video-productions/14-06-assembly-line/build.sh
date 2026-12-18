#!/bin/sh
# One command: 14-06 工具调用流水线 (Assembly-Line Diagram, 72 s, Mandarin narration, Chinese subtitles burned in)
#   sh build.sh        fonts (if missing) → voice + ASR check → timeline + subtitles → events → picture →
#                      score/foley/mix → mux → readcheck → poster
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-/Users/lirichen/lemo-opuscar}
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the lemo-opuscar library folder"; exit 1; }
PY="$LIB/.venv/bin/python"
NAME=14-06-assembly-line
WORKERS=${WORKERS:-2}
cd "$LIB"

# fonts (OFL, subset to the characters used)
[ -f "$HERE/fonts/sanssc700.woff2" ] || sh "$HERE/tools/fonts.sh"

# voice: Microsoft edge-tts zh-CN-XiaoxiaoNeural, one file per line; every line passes the speech-to-text check
if [ ! -f "$HERE/voice/out/v12.wav" ]; then
  "$PY" core/tts/tts_zh.py "$HERE/voice/lines.json" "$HERE/voice/out" --voice zh-CN-XiaoxiaoNeural --rate "+3%"
fi
"$PY" core/tts/asr_check.py "$HERE/voice/lines.json" "$HERE/voice/out" --lang zh

# narration placement, subtitle cues and the .srt
"$PY" "$HERE/tools/timeline.py"

# picture, sound, master
node core/render/video.mjs "$HERE" --fps 24 --workers "$WORKERS" --out "$HERE/out/video.mp4"
"$PY" "$HERE/mix.py"
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/$NAME.mp4" 24 1

# reading time of the board text (subtitles are checked by their .srt)
node core/render/readcheck.mjs "$HERE" || true

# poster = the title frame
ffmpeg -hide_banner -loglevel error -y -ss 8 -i "$HERE/$NAME.mp4" -frames:v 1 -q:v 2 "$HERE/poster.jpg"
echo "done: $HERE/$NAME.mp4"