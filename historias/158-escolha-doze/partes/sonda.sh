# sh partes/sonda.sh a b : AUDIT só de a a b (sem caso de teste): por plano, os TIPOS de erro distintos com a contagem e o 1º tempo
cd "/Users/meu-box/Desktop/vídeos/motor"; perl -e 'alarm 900; exec @ARGV' node ferramentas/audit-teste.mjs historias/158-escolha-doze nenhum $1 $2 2>&1 | python3 /Users/meu-box/.cache/videos-biblia-chat/v161/ferr/resumo.py /dev/stdin
