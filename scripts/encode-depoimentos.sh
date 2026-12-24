#!/bin/sh
# Uso: sh scripts/encode-depoimentos.sh <pasta com d01.mp4..d12.mp4>
# Converte para MP4 web (720p, 30fps, faststart) + poster. Pula o que já existe.
SRC="$1"; OUT="public/media/depoimentos"
FF=$(node -e "console.log(require('ffmpeg-static'))")
mkdir -p "$OUT"
for i in 01 02 03 04 05 06 07 08 09 10 11 12; do
  [ -s "$OUT/d$i.mp4" ] && continue
  while [ ! -s "$SRC/d$i.mp4" ]; do sleep 10; done
  "$FF" -y -loglevel error -i "$SRC/d$i.mp4" -vf "scale='min(1280,iw)':-2,fps=30" -c:v libx264 -preset medium -crf 27 -maxrate 2200k -bufsize 4400k -pix_fmt yuv420p -c:a aac -b:a 96k -ac 2 -movflags +faststart "$OUT/d$i.mp4"
  "$FF" -y -loglevel error -ss 1 -i "$OUT/d$i.mp4" -frames:v 1 -vf "scale=960:-2" -q:v 4 "$OUT/d$i.jpg"
  echo "d$i ok"
done
echo ALLDONE
