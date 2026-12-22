# sh historias/175-anunciacao/partes/fotos.sh <saida_dir> t1 t2 ...  → fotos + folha (6 colunas)
#   (a saída SEMPRE numa pasta de trabalho: o rm só apaga a pasta pedida)
cd "/Users/meu-box/Desktop/vídeos/motor"; O=$1; shift; rm -rf "$O"; mkdir -p "$O"
perl -e 'alarm 600; exec @ARGV' node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/175-anunciacao "$@" --size 1080x1920 --out "$O" 2>&1 | grep -iv "ms$" | head -20
python3 historias/175-anunciacao/partes/sheet.py "$O" "$O/folha.jpg" 6 270
