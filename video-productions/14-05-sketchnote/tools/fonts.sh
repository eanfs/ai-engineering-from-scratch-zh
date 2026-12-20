#!/bin/sh
# Fonts for 14-05 Sketchnote (all SIL OFL 1.1, licences copied next to them):
#   Kalam Bold, Patrick Hand        github.com/google/fonts (ofl/kalam, ofl/patrickhand)
#   ZCOOL KuaiLe (subset)           Google Fonts CSS2 API with &text= (only the characters the film uses)
# usage: sh tools/fonts.sh <project folder>
set -e
F="$1/fonts"; mkdir -p "$F"
G=https://github.com/google/fonts/raw/main/ofl
curl -sfL -o "$F/Kalam-Bold.ttf" "$G/kalam/Kalam-Bold.ttf"
curl -sfL -o "$F/OFL-kalam.txt" "$G/kalam/OFL.txt"
curl -sfL -o "$F/PatrickHand-Regular.ttf" "$G/patrickhand/PatrickHand-Regular.ttf"
curl -sfL -o "$F/OFL-patrickhand.txt" "$G/patrickhand/OFL.txt"
curl -sfL -o "$F/OFL-zcoolkuaile.txt" "$G/zcoolkuaile/OFL.txt"
# every character on the page and in the subtitles (a plain user agent gets a .ttf back)
CHARS=$(python3 -c "
import sys
s = open(sys.argv[1], encoding='utf-8').read()
ascii_ = ''.join(chr(c) for c in range(33, 127))
extra = ''.join(ch for ch in s if ord(ch) > 126 and not ch.isspace())
seen = dict.fromkeys(ascii_ + extra)
print(''.join(seen))
" "$1/tools/zk-strings.txt")
Q=$(python3 -c "import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1]))" "$CHARS")
URL=$(curl -sf "https://fonts.googleapis.com/css2?family=ZCOOL+KuaiLe&text=$Q" | grep -o 'https://[^)]*' | head -1)
curl -sfL -o "$F/ZCOOLKuaiLe-subset.ttf" "$URL"
echo "fonts ok"
