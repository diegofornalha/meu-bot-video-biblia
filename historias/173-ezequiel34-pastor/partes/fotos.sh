# sh historias/146-ezequiel18-caminho/partes/fotos.sh <saida_dir NO SCRATCHPAD> t1 t2 ...  → fotos + folha (6 colunas)
cd "/Users/meu-box/Desktop/vídeos/motor"; O=$1; shift
case "$O" in /private/tmp/claude-503/*/scratchpad/v147/*) ;; *) echo "saída fora do scratchpad: $O"; exit 1;; esac
rm -rf "$O"; mkdir -p "$O"
node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/146-ezequiel18-caminho "$@" --size 1080x1920 --out "$O" 2>&1 | grep -iv "ms$" | head -20
python3 historias/146-ezequiel18-caminho/partes/sheet.py "$O" "$O/folha.jpg" 6 270
