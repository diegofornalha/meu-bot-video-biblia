# uso: tira.sh saida.jpg COLSxROWS f1 f2 ...
R=/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/rev150/r1
out=$1; til=$2; shift 2; d=$(mktemp -d $R/tmpXXXX); k=0
for f in "$@"; do cp $R/all/$(printf %04d $f).jpg $d/$(printf %04d $k).jpg; k=$((k+1)); done
ffmpeg -v error -y -framerate 1 -i $d/%04d.jpg -vf "scale=270:480,tile=$til:padding=4" -q:v 3 $R/folhas/$out; rm -rf $d
