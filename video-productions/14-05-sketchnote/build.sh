#!/bin/sh
# One command: "14-05 Self-Refine 与 CRITIC" (Sketchnote, 94 s, Mandarin narration, Chinese subtitles burned in)
#   sh build.sh        fonts (if missing), voice + ASR check, timeline + subtitles, events, picture,
#                      pen foley + original score + mix, master, reading check, style frame and poster
# Fonts and voice files are not in git; the script fetches / regenerates them.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-/Users/lirichen/lemo-opuscar}
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the lemo-opuscar library folder"; exit 1; }
PY="$LIB/.venv/bin/python"
NAME=14-05-sketchnote
WORKERS=${WORKERS:-2}
cd "$LIB"

# the sample libraries the score plays, downloaded now if missing (tools/fetch.sh), not after a long render
"$PY" core/audio/sampler.py --need "$HERE/mix.py"

# fonts (OFL, not committed) and the glyph skeletons used to write letters stroke by stroke (glyphs.json is committed)
if [ ! -f "$HERE/fonts/Kalam-Bold.ttf" ] || [ ! -f "$HERE/fonts/PatrickHand-Regular.ttf" ] || [ ! -f "$HERE/fonts/ZCOOLKuaiLe-subset.ttf" ]; then
  sh "$HERE/tools/fonts.sh" "$HERE"
fi
[ -f "$HERE/glyphs.json" ] || "$PY" "$HERE/tools/skeleton.py"

# voice: Microsoft edge-tts zh-CN-XiaoxiaoNeural, one file per line, rate +5%; every line passes the speech-to-text check
if [ ! -f "$HERE/voice/out/v18.wav" ]; then
  "$PY" core/tts/tts_zh.py "$HERE/voice/lines.json" "$HERE/voice/out" --voice zh-CN-XiaoxiaoNeural --rate "+5%"
fi
"$PY" core/tts/asr_check.py "$HERE/voice/lines.json" "$HERE/voice/out" --lang zh

# narration starts, subtitle cues (timeline.json) and subtitles_zh.srt
"$PY" "$HERE/timeline.py"

# picture, events, sound, master
node core/render/events.mjs "$HERE"
node core/render/video.mjs "$HERE" --fps 24 --workers "$WORKERS" --out "$HERE/out/video.mp4"
"$PY" "$HERE/mix.py"
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/$NAME.mp4" 24 1

# reading time of the words on the page (the subtitle slip is timed by the .srt)
if node core/render/readcheck.mjs "$HERE" > "$HERE/out/readcheck.txt"; then echo "readcheck ok ($(grep -c '^OK' "$HERE/out/readcheck.txt") texts)"; else echo "readcheck: $(grep -c '^BAD' "$HERE/out/readcheck.txt") short holds, see out/readcheck.txt"; fi

# style frame: the finished CRITIC card at 55 s, drawn without the subtitle slip
node core/render/still.mjs "$HERE" 55.0 --q 'nosub=1' --out "$HERE/out/poster" > /dev/null
mkdir -p "$HERE/stills"
ffmpeg -v error -y -i "$HERE/out/poster/t_55.0.jpg" -q:v 3 "$HERE/stills/styleframe.jpg"
# poster: the film's frame at FRAME_SEC, saved by Pillow (quality 90, optimized)
FRAME_SEC=${FRAME_SEC:-55.2}
ffmpeg -v error -y -ss "$FRAME_SEC" -i "$HERE/$NAME.mp4" -frames:v 1 "$HERE/out/poster/frame.png"
"$PY" -c 'import sys; from PIL import Image; Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2], "JPEG", quality=90, optimize=True)' \
  "$HERE/out/poster/frame.png" "$HERE/poster.jpg"
echo "done: $HERE/$NAME.mp4"
