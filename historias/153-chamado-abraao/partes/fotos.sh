# sh historias/153-chamado-abraao/partes/fotos.sh <saida_dir> t1 t2 ...  → fotos + folha (5 colunas)
cd "/Users/meu-box/Desktop/vídeos/motor"; O=$1; shift; case "$O" in /private/tmp/claude-503/*/scratchpad/v154/*) ;; *) echo "saida fora do scratchpad"; exit 1;; esac; rm -rf $O; mkdir -p $O
node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/153-chamado-abraao "$@" --size 1080x1920 --out $O 2>&1 | grep -iv "ms$" | head -20
python3 historias/153-chamado-abraao/partes/sheet.py $O $O/folha.jpg 6 270
