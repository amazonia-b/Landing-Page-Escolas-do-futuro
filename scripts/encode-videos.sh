#!/bin/sh
# Reels verticais: 540x960, H.264, faststart. Filme institucional: 1280x720.
set -e
F="/c/Users/matheus.zapella/Downloads/Landing-Page-Escolas-do-futuro/node_modules/ffmpeg-static/ffmpeg.exe"; R="C:/Users/matheus.zapella/AppData/Local/Temp/claude/s/912826553815/scratchpad/raw/video"; O="/c/Users/matheus.zapella/Downloads/Landing-Page-Escolas-do-futuro/public/media/video"
for n in geral oficina1 quadra externa; do
  "$F" -v error -y -i "$R/$n.mov" -vf "scale=540:-2" -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k "$O/reel-$n.mp4"
  "$F" -v error -y -ss 1 -i "$R/$n.mov" -frames:v 1 -vf "scale=540:-2" -q:v 4 "$O/reel-$n.jpg"
done
"$F" -v error -y -i "$R/hero.mov" -vf "scale=1280:-2,fps=30" -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k "$O/filme-institucional.mp4"
"$F" -v error -y -ss 188 -i "$R/hero.mov" -frames:v 1 -vf "scale=1280:-2" -q:v 3 "$O/filme-institucional.jpg"
echo finished > "$O/.done"
