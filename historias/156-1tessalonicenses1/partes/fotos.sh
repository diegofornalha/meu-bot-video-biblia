# sh historias/156-1tessalonicenses1/partes/fotos.sh <saida_dir> t1 t2 ...  → fotos + folha (6 colunas)  [saída só no scratch do v159]
cd "$(dirname "$0")/../../.."; O=$1; shift; case "$O" in "$HOME"/.cache/videos-biblia-chat/v159/*) ;; *) echo "saida fora do scratch"; exit 1;; esac; rm -rf "$O"; mkdir -p "$O"
perl -e 'alarm 900; exec @ARGV' node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/156-1tessalonicenses1 "$@" --size 1080x1920 --out "$O" 2>&1 | grep -iv "ms$" | head -20
python3 historias/156-1tessalonicenses1/partes/sheet.py "$O" "$O/folha.jpg" ${COLS:-6} 270
