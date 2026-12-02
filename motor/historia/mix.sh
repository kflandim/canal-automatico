#!/bin/bash
# uso: mix.sh NN  -> out/chNN/final.mp4 (video.mp4 + voz + sfx)
set -e; cd "$(dirname "$0")"; N=$1; D=out/ch$N; V=../../audio/longo01-cap$N.mp3
L=$(ffmpeg -nostats -i $V -af ebur128=peak=true -f null - 2>&1 | grep -A12 "Summary" | grep "I:" | awk '{print $2}')
G=$(python3 -c "print(round(-16-($L),2))")
echo "voz $L LUFS -> ganho $G dB"
ffmpeg -y -loglevel error -i $D/video.mp4 -i $V -i $D/sfx.wav -filter_complex "[1:a]volume=${G}dB,apad[v];[2:a]volume=0.4[s];[v][s]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.9:level=disabled[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest $D/final.tmp.mp4
mv $D/final.tmp.mp4 $D/final.mp4; echo ok
