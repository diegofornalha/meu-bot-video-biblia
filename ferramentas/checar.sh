#!/bin/sh
# A prova do repositório (a mesma do modelo de módulos do meu-bot). Só lê: não muda nada.
#   sh ferramentas/checar.sh
RAIZ=$(cd "$(dirname "$0")/.." && pwd); cd "$RAIZ"; export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"; ERROS=0
for f in ferramentas/*.mjs tests/*.mjs video-biblia/*.mjs video-biblia/estudio/*.mjs video-biblia/tools/*.mjs video-biblia/ui/*.js video-biblia/lib/*.js video-biblia/exemplos/*/cena.js video-biblia/modelo/cena.js; do
  [ -f "$f" ] || continue; node --check "$f" 2>/dev/null && echo "ok   js    $f" || { echo "ERRO js    $f"; ERROS=$((ERROS+1)); }; done
for f in video-biblia/*.sh video-biblia/tools/*.sh ferramentas/*.sh; do
  [ -f "$f" ] || continue; sh -n "$f" 2>/dev/null && echo "ok   sh    $f" || { echo "ERRO sh    $f"; ERROS=$((ERROS+1)); }; done
python3 -c "import ast,sys; ast.parse(open('video-biblia/voz.py').read())" 2>/dev/null && echo "ok   py    video-biblia/voz.py" || { echo "ERRO py    video-biblia/voz.py"; ERROS=$((ERROS+1)); }
node -e "JSON.parse(require('fs').readFileSync('modulos.json','utf8'))" 2>/dev/null && echo "ok   json  modulos.json" || { echo "ERRO json  modulos.json"; ERROS=$((ERROS+1)); }
# Os atalhos: a importação do módulo no app só aceita atalho que aponta para dentro do repositório.
FORA=$(node -e "const fs=require('fs'),p=require('path');const o=require('child_process').execFileSync('git',['ls-files','-s','-z'],{encoding:'utf8',maxBuffer:64e6});for(const l of o.split('\\0')){const m=/^120000 \\S+ \\d+\\t(.+)\$/.exec(l);if(!m)continue;let t;try{t=fs.readlinkSync(m[1])}catch{continue}if(p.isAbsolute(t)||p.normalize(p.join(p.dirname(m[1]),t)).startsWith('..'))console.log(m[1]+' -> '+t)}" 2>/dev/null)
[ -z "$FORA" ] && echo "ok   atalhos todos para dentro do repositório" || { echo "ERRO atalho que sai do repositório (a importação do módulo recusa):"; echo "$FORA"; ERROS=$((ERROS+1)); }
# A versão de cada módulo: o modulos.json e a seção de cima do CHANGELOG.md da pasta dele andam juntos.
node -e "for (const m of require('$RAIZ/modulos.json').modulos) console.log(m.id, m.pasta || m.id, m.versao)" 2>/dev/null | while read -r ID PASTA V; do
  C=$(sed -n 's/^## \([0-9][0-9.]*\).*/\1/p' "$PASTA/CHANGELOG.md" 2>/dev/null | head -1)
  [ "$V" = "$C" ] && echo "ok   versão $ID $V no modulos.json e no $PASTA/CHANGELOG.md" || { echo "ERRO versão $ID: modulos.json diz $V e o $PASTA/CHANGELOG.md diz ${C:-nada}"; exit 1; }
  git rev-parse -q --verify "refs/tags/$ID-v$V" >/dev/null 2>&1 && echo "ok   marca $ID-v$V no git" || echo "aviso falta a marca $ID-v$V no git (criar ao mesclar)"
done || ERROS=$((ERROS+1))
# Os testes: unidade, o contrato do manifesto, o Estúdio sem o Claude, o tema da página e uma instalação de verdade numa pasta temporária.
# E os do maestro da série (ferramentas/maestro.test.mjs): a decisão de retomar, abrir e travar conversas.
# E os da revisão: o que mudou entre dois vídeos (olhar), o veredito e o portão do commit (veredito), a medida da produção.
if node --test tests/lib.test.mjs tests/tools.test.mjs tests/modulos.test.mjs tests/estudio.test.mjs tests/tema.test.mjs ferramentas/maestro.test.mjs ferramentas/olhar.test.mjs ferramentas/veredito.test.mjs ferramentas/medida.test.mjs >/tmp/checar-testes.$$ 2>&1; then echo "ok   testes (node --test)"; else echo "ERRO testes:"; tail -n 40 /tmp/checar-testes.$$; ERROS=$((ERROS+1)); fi
rm -f /tmp/checar-testes.$$
echo "erros: $ERROS"; [ $ERROS -eq 0 ]
