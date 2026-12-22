# sh historias/181-joao-prepara-caminho/partes/fotos.sh <saida_dir> t1 t2 ...  → fotos + folha (7 colunas)  [saída só no scratch do v184]
cd "/Users/meu-box/Desktop/vídeos/motor"; O=$1; shift; case "$O" in /Users/meu-box/.cache/videos-biblia-chat/v184/*) ;; *) echo "saida fora do scratch"; exit 1;; esac; rm -rf "$O"; mkdir -p "$O"
perl -e 'alarm 1500; exec @ARGV' node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/181-joao-prepara-caminho "$@" --size 1080x1920 --out "$O" 2>&1 | grep -iv "ms$" | head -20
python3 historias/181-joao-prepara-caminho/partes/sheet.py "$O" "$O/folha.jpg" 7 220
