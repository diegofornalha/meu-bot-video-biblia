#!/bin/sh
# Fecha um vídeo APROVADO pelo revisor (fica no motor, para qualquer sessão alcançar; a skill só chama este), em duas etapas:
#   pronto.sh checar vNNN <pasta-da-historia> <scratch>
#       decode completo + folha de contato em <scratch>/sheet_vNNN.png (OLHE a folha) + stage só do código
#       + varredura de segredos no diff.
#   pronto.sh commit vNNN "<titulo curto>"
#       só passa se o REVISOR registrou APROVADO para o mp4 que está na pasta agora (ferramentas/veredito.mjs: o
#       mesmo md5); commit com autor genérico e o assunto "vNNN: <titulo> (aprovado na rodada K)", push, atualiza a
#       cópia do andamento (serie/andamento.json), abre o mp4.
#   pronto.sh andamento
#       só publica a cópia do andamento (o que o Estúdio mostra nas máquinas sem a pasta da série), se mudou.
#   pronto.sh postado vNNN "AAAA-MM-DD HH:MM" [programado|publicado]   |   pronto.sh postado vNNN removido
#       marca no serie/postados.json o que foi para o YouTube e publica o andamento (para vários: marque cada um com
#       node video-biblia/serie.mjs postado ... e rode pronto.sh andamento uma vez no fim).
#   pronto.sh etapa vNNN <planos|construindo|auditoria|render|conferencias|correcao|revisao|aprovado> "nota"
#       marca a etapa do vídeo em produção (o painel mostra a barra; outras sessões não pegam esse vN) e publica.
# Ex.: pronto.sh checar v135 134-mateus18-irmao "$SCRATCH"
#      pronto.sh commit v135 "Mateus 18,15-20"
set -e
M=$(cd "$(dirname "$0")/.." && pwd); V="${VIDEOS_DIR:-$(dirname "$M")}"
modo="$1"; v="$2"
case "$modo" in
checar)
  h="$3"; S="${4:-${TMPDIR:-.}}"
  [ -n "$v" ] && [ -n "$h" ] || { echo "uso: pronto.sh checar vNNN pasta [scratch]"; exit 2; }
  F=$(ls "$V/video/$v"/*.mp4 | head -1)
  ffmpeg -v error -i "$F" -f null - && echo "decode OK: $F"
  ffmpeg -v error -y -i "$F" -vf "fps=1/3,scale=216:384,tile=6x4" -frames:v 1 "$S/sheet_$v.png"
  echo "folha: $S/sheet_$v.png  (OLHE antes do commit)"
  cd "$M"
  # Atalho que sai da pasta do repositório (../../../…) trava a importação do módulo no app: lib e vendor vão por dentro.
  for a in "historias/$h/lib" "historias/$h/vendor"; do
    [ -L "$a" ] || continue
    case "$(readlink "$a")" in ../../video-biblia/*|../../lib|../../vendor) ;; *) ln -sfn "../../video-biblia/$(basename "$a")" "$a"; echo "atalho refeito por dentro do repositório: $a";; esac
  done
  git add "historias/$h"
  git diff --cached --name-only | grep -iE '\.(png|jpe?g|mp3|mp4|m4a|wav)$|\.env' | xargs -r git reset -q --
  n=$(git diff --cached | grep -icE '(api[_-]?key|secret|password|sk-[a-z0-9]{10,}|@[a-z0-9-]+\.(com|br))' || true)
  [ "$n" = "0" ] || { echo "PARADO: possível segredo no diff ($n linhas). Confira com git diff --cached e não faça commit."; exit 1; }
  git diff --cached --stat | tail -1
  ;;
commit)
  t="$3"; [ -n "$v" ] && [ -n "$t" ] || { echo "uso: pronto.sh commit vNNN \"titulo\""; exit 2; }
  cd "$M"
  [ -n "$(git diff --cached --name-only)" ] || { echo "nada em stage: rode 'checar' antes"; exit 1; }
  # O portão: vídeo aprovado é o vídeo do commit. A rodada sai do veredito registrado, não do texto de quem fecha.
  # (PRONTO_SEM_VEREDITO="motivo" pula o portão: é da pessoa no terminal, para história antiga; nunca de um agente.)
  if [ -n "${PRONTO_SEM_VEREDITO:-}" ]; then
    echo "aviso: commit sem veredito registrado ($PRONTO_SEM_VEREDITO)"
  else
    K=$(node "$M/ferramentas/veredito.mjs" --confere "$v") || { echo "PARADO: $K"; exit 1; }
    t="$(printf '%s' "$t" | sed -E 's/[ ,;:(-]*aprovad[oa] na rodada [0-9]+\)?[ .]*$//') (aprovado na rodada $K)"
  fi
  git -c user.name="meu-""box" -c user.email=noreply@example.com commit -q -m "$v: $t

Co-Authored-By: Claude <noreply@anthropic.com>"
  git push -q
  git log --oneline -1
  node video-biblia/serie.mjs etapa "$v" limpar >/dev/null 2>&1 || true
  sh "$0" andamento || echo "aviso: a cópia do andamento não foi publicada (o vídeo já está no commit)"
  open "$(ls "$V/video/$v"/*.mp4 | head -1)" 2>/dev/null || true
  ;;
andamento)
  sh "$M/ferramentas/andamento.sh"
  ;;
etapa)
  cd "$M"
  node video-biblia/serie.mjs etapa "$v" "$3" "$4"
  sh "$0" andamento
  ;;
postado)
  cd "$M"
  node video-biblia/serie.mjs postado "$v" "$3" "$4"
  sh "$0" andamento
  ;;
*) echo "uso: pronto.sh checar|commit|andamento|etapa|postado ..."; exit 2;;
esac
