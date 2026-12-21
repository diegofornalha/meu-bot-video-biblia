R=/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/rev150/r1
cd $R; rm -rf seq; mkdir -p seq folhas
C=(0 2.68 4.11 7.80 8.66 10.45 11.50 13.30 14.96 16.40 18.30 20.70 22.85 27.25 29.95 31.70 33.00 34.30 35.75 36.95 40.35 41.40 43.55 46.95 48.50 50.80 53.20 55.35 56.70 58.55 59.45 61.75 66.17)
k=0; : > folhas/mapa_planos.txt
for ((i=0;i<32;i++)); do fa=$(python3 -c "print(round(${C[$i]}*30))"); fb=$(python3 -c "print(min(1984,round(${C[$((i+1))]}*30)-1))"); fm=$(( (fa+fb)/2 ));
 for f in $fa $fm $fb; do cp all/$(printf %04d $f).jpg seq/$(printf %04d $k).jpg; k=$((k+1)); done; echo "plano $i: $fa $fm $fb" >> folhas/mapa_planos.txt; done
ffmpeg -v error -y -framerate 1 -i seq/%04d.jpg -vf "scale=270:480,tile=3x4:padding=4" -q:v 3 folhas/planos_%02d.jpg
rm -rf seq2; mkdir seq2; k=0; for t in $(seq 0 3 66); do cp all/$(printf %04d $((t*30>1984?1984:t*30))).jpg seq2/$(printf %04d $k).jpg; k=$((k+1)); done
ffmpeg -v error -y -framerate 1 -i seq2/%04d.jpg -vf "scale=270:480,tile=6x4:padding=4" -q:v 3 folhas/cada3s_%02d.jpg
ls folhas
