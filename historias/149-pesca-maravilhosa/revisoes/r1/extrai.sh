V="/Users/meu-box/Desktop/vídeos/video/v150/146_pesca-maravilhosa_cartoon.mp4"
C="0 2.68 4.11 7.80 8.66 10.45 11.50 13.30 14.96 16.40 18.30 20.70 22.85 27.25 29.95 31.70 33.00 34.30 35.75 36.95 40.35 41.40 43.55 46.95 48.50 50.80 53.20 55.35 56.70 58.55 59.45 61.75 66.17"
prev=""
for c in $C; do if [ -n "$prev" ]; then fa=$(python3 -c "print(round($prev*30))"); fb=$(python3 -c "print(min(1984,round($c*30)-1))"); fm=$(( (fa+fb)/2 )); echo $fa; echo $fm; echo $fb; fi; prev=$c; done > lista.txt
for t in $(seq 0 3 66); do echo $((t*30)); done >> lista.txt
sort -n -u lista.txt > l2.txt; wc -l < l2.txt
expr=$(awk '{printf "%seq(n\\,%d)", (NR>1?"+":""), $1}' l2.txt)
ffmpeg -v error -i "$V" -vf "select='$expr'" -fps_mode passthrough -frame_pts 1 f_%04d.png
ls f_* | wc -l
