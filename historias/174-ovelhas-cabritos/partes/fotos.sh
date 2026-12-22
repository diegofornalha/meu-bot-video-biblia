# sh historias/174-ovelhas-cabritos/partes/fotos.sh <saida_dir> t1 t2 ...  → fotos + folha (5 colunas)  [saída só no scratch do v178]
cd "/Users/meu-box/Desktop/vídeos/motor"; O=$1; shift; case "$O" in /Users/meu-box/.cache/videos-biblia-chat/v178/*) ;; *) echo "saida fora do scratchpad"; exit 1;; esac; rm -rf "$O"; mkdir -p "$O"
perl -e 'alarm 900; exec @ARGV' node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/174-ovelhas-cabritos "$@" --size 1080x1920 --out "$O" 2>&1 | grep -iv "ms$" | head -20
python3 historias/174-ovelhas-cabritos/partes/sheet.py "$O" "$O/folha.jpg" 5 270
