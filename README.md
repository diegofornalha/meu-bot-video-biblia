# Vídeo bíblico — histórias bíblicas em vídeo vertical, estilo "Cartoon 3D"

Vídeos verticais (1080×1920) em que personagens 2D (cabeça de feijão, contorno grosso) vivem como cartões dentro de um
mundo three.js com toon shading. Cada ação fica presa ao segundo da palavra na narração, a partir de um JSON de tempos
por palavra. Funciona de dois jeitos: como módulo do **meu-bot** (o Estúdio, em breve) e **direto pelo terminal**, com
o Claude Code ou à mão.

## Estrutura
A pasta do módulo é **`video-biblia/`**: ela se basta (o meu-bot copia só ela por SSH) e traz o Estúdio e o motor. Na raiz
do repositório, `lib`, `tools`, `vendor`, `modelo`, `exemplos`, `CONTRATO.md`, `MANUAL.md` e `REGRAS-CURTAS.md` são
links para dentro dela, para quem usa pelo terminal.
- `video-biblia/server.mjs` + `estudio/` + `ui/` — o Estúdio (a página do módulo); `instalar.sh`, `desinstalar.sh`,
  `testar.sh`, `config.sh` (ID e PORTA), `preparar-lemo.sh`, `voz.py` (tempos sem o JSON) e `CHANGELOG.md`.
  A página tem tema claro (padrão) e escuro por `prefers-color-scheme`, que o app faz seguir o tema escolhido nele;
  toda cor mora nas variáveis do começo de `ui/estilo.css` (`tests/tema.test.mjs` reprova cor fixa e contraste abaixo de AA).
- `modulos.json` — a ficha do módulo para o meu-bot. `ferramentas/checar.sh` — a prova do repositório (`erros: 0`).
- `lib/` — a biblioteca única: palco, céu e ambientes, cenário, elenco (cartões), braços e poses, rostos, câmera,
  adereços, efeitos de luz, a linha do tempo (`timeline.js`) e a auditoria com o contrato da página (`audit-page.js`).
- `CONTRATO.md` — como se escreve uma cena (`cena.js`). `MANUAL.md` — o visual, a forma da história e o passo a passo.
- `REGRAS-CURTAS.md` — as regras que já reprovaram vídeos. **Leia primeiro.** São a seção de regras do contrato.
- `exemplos/` — histórias aprovadas reescritas sobre a `lib/` (`081-galatas5`, `080-reis19`), com o JSON de tempos.
- `modelo/` — o ponto de partida de uma cena nova.
- `tools/` — `audit.mjs` (auditoria quadro a quadro), `render.sh` (render + áudio), `med.mjs` (brilho e céu no MP4).
- `tests/` — `npm test` (sem navegador) e `npm run test:integracao` (abre as páginas; precisa do lemo-opuscar).
- `audit.mjs`, `render.sh`, `ferramentas/med.mjs` e `ferramentas/audit-teste.mjs` na raiz — as ferramentas ORIGINAIS do
  acervo, iguais às da produção (`node audit.mjs historias/<x> [passo]`, `sh render.sh <x> <áudio> <saída>`, mesma trava e
  respiro). As versões novas, para as cenas sobre a `lib/`, ficam em `tools/`.
- `ferramentas/guia/` — o guia em vigor da produção em série: `brief_comum.md` (regras, como ver as imagens, como as
  rodadas de revisão fecham) e os modelos de prompt do construtor e do revisor. O maestro cita esta pasta nas mensagens.
- `ferramentas/olhar.mjs` — corta o vídeo nas imagens que se olha (folhas e uma tira por plano; com `--antes`, só o
  que mudou). `ferramentas/veredito.mjs` — o veredito de cada rodada, que o `pronto.sh commit` exige para o mp4 exato
  da pasta. `ferramentas/medida.mjs` — horas e rodadas por vídeo e vídeos por dia, ao lado da linha de base.
- `historias/` — o acervo das histórias da série, uma pasta por história (as primeiras no formato antigo, um `main.js`
  por história; as mais novas num `cena.js` sobre a `lib/`), como referência.
- `serie/` — o andamento da série: a cópia que o Estúdio mostra (`andamento.json`), o que foi para o YouTube
  (`postados.json`), a rodada atual (`rodada.json`) e o retrato das rodadas fechadas (`rodadas/NN.json`).
- `ferramentas/` — os outros scripts da série: `fila.sh`, `pronto.sh` (fecha um vídeo aprovado), `andamento.sh` (publica
  a cópia), `rodada.sh` (começa uma rodada nova da série) e o `maestro.mjs` (toca a fila pelas conversas do app).
- `vendor/` — three.js (licença MIT em `vendor/THREE-LICENSE`).

## Rodar pelo terminal

### 1. Clonar
```sh
git clone https://github.com/diegofornalha/meu-bot-video-biblia
cd meu-bot-video-biblia
npm test          # testes de unidade: só precisam do Node 20+
```

### 2. O renderizador (lemo-opuscar)
O render e a auditoria abrem a página com o [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), que fica FORA
deste repositório (é uma dependência externa, com a licença dele). Ele é procurado em `LEMO_DIR`; sem a variável, em
`~/.local/share/meu-bot-video/fontes/lemo-opuscar`.
```sh
export LEMO_DIR="$HOME/.local/share/meu-bot-video/fontes/lemo-opuscar"
git clone https://github.com/lemomo-ai/lemo-opuscar "$LEMO_DIR"
(cd "$LEMO_DIR" && git checkout 439b98a && npm install && node node_modules/playwright-core/cli.js install chromium-headless-shell)
```
Também precisa de `ffmpeg`/`ffprobe` e `python3` no PATH.

### 3. Conferir, renderizar e medir
```sh
node tools/audit.mjs exemplos/081-galatas5                      # quadro a quadro; termina em "OK" ou "TOTAL de quadros com problema"
node tools/audit.mjs exemplos/081-galatas5 --teste golpe --de 30 --ate 30.5   # um caso que PRECISA falhar
tools/render.sh exemplos/081-galatas5 narracao.mp3 saida.mp4    # um render por vez na máquina (trava em /tmp)
node tools/med.mjs saida.mp4                                      # brilho ≤ 215, variação ≤ 30 em 0,5 s, céu nunca cinza
```
`<cena>` é a pasta com `index.html`, ou só o nome dela dentro de `exemplos/`, `cenas/` ou `historias/`. Os áudios não
estão no repositório: use a sua narração (`NNN_slug.mp3`) com o JSON de tempos dela.

### 4. Uma história nova a partir de um áudio + JSON, à mão
```sh
cp -R video-biblia/modelo cenas/085-minha-historia
cp minha-narracao_timestamps.json cenas/085-minha-historia/tempos.json   # { title, timestamps: [{ word, start, end }] }
```
Depois, nessa pasta do repositório, abra o Claude Code e diga:

> leia CONTRATO.md e REGRAS-CURTAS.md e construa a cena para este áudio: cenas/085-minha-historia (narração em minha-narracao.mp3)

O agente escreve o `cena.js`, roda `node tools/audit.mjs cenas/085-minha-historia` até zero erros, renderiza com
`tools/render.sh` e mede com `tools/med.mjs`. Nenhuma ferramenta precisa do app: só Node, ffmpeg, python3 e o lemo-opuscar.

## O Estúdio (pelo meu-bot ou sozinho)
No meu-bot, em Módulos → "Importar pelo link", cole o link do repositório: o app lê o `modulos.json`, roda o
`video-biblia/instalar.sh` e abre o Estúdio em 127.0.0.1:8883. Sozinho, pelo terminal:
```sh
MEU_BOT_VIDEO_DADOS=/tmp/x PORTA=8883 node video-biblia/server.mjs     # http://127.0.0.1:8883
```
As etapas: **entrada** (o áudio; o JSON de tempos é opcional: sem ele, o faster-whisper do lemo-opuscar marca as
palavras) → **planos** (um agente propõe, você aprova ou pede outros) → **construção** (um agente escreve o `cena.js`
a partir do `modelo/`, só pode escrever esse arquivo, e roda a auditoria até zero erros) → **revisão** (um revisor só
de leitura olha folhas de 1 s e tiras a 15/30 fps com as REGRAS-CURTAS; até `REVISOES_MAX` rodadas; a lição de cada
reprovação vai para as REGRAS-CURTAS da pasta de dados, não do repositório) → **folha de teste** (você aprova) →
**render** (`tools/render.sh` + `med.mjs`) → **entrega** (`<dados>/entregas`). Parar, Continuar e Refazer valem em
qualquer etapa. Os dados ficam em `MODULO_DADOS`, ou `$MEU_BOT_VIDEO_DADOS/biblia`, ou `~/.local/share/meu-bot-video/biblia`.

**Fork:** o `id` e a `porta` do módulo ficam no `modulos.json` e no `video-biblia/config.sh` (o teste confere que
batem). Num fork, troque os dois para instalar a sua versão ao lado da original. Nenhum caminho do código depende do dono do repositório ou
da máquina: as pastas vêm de variáveis de ambiente (`LEMO_DIR`, `MEU_BOT_VIDEO_DADOS`, `RENDER_TRAVA`,
`RENDER_WORKERS`) com padrões que funcionam sem elas.

## A série e as rodadas
A série é feita em **rodadas**: um lote de narrações que vira um lote de vídeos. O Estúdio mostra o andamento da rodada
atual (prontos, em andamento, na fila e o que já tem data no YouTube); as rodadas fechadas ficam embaixo, em "Rodadas
anteriores", com a agenda do YouTube delas, que continua saindo.

A pasta da série (a opção `SERIE_DIR`, padrão `~/Desktop/vídeos`) tem `audio/batepapo/NNN_<nome>.mp3` (com o
`NNN_<nome>_timestamps.json` ao lado), `video/vN/` com o MP4 de cada vídeo e este repositório em `motor/`. O áudio N vira o
vídeo v(N+4). Um vídeo está pronto quando o motor tem um commit que começa com `vN:`.

**Começar uma rodada nova.** Quando a rodada está completa (todos os vídeos feitos e com data no YouTube), o Estúdio
mostra o botão **Começar nova rodada**. Pelo terminal, de dentro do motor da série:
```sh
sh ferramentas/rodada.sh          # a rodada atual, o que falta para fechar e qual é a próxima narração
sh ferramentas/rodada.sh nova     # fecha a rodada, zera o painel e publica (--forcar fecha mesmo incompleta)
```
Fechar guarda o retrato da rodada em `serie/rodadas/NN.json`, grava `serie/rodada.json`, esvazia `serie/etapas.json` e
troca o `ESTADO-FILA.md` da pasta da série por um novo (o antigo vira `ESTADO-FILA-rodada-NN.md`). **Nada é apagado**:
áudios, vídeos, histórias e o registro do YouTube ficam onde estão. **A numeração não volta ao 1**: a rodada nova começa
no áudio seguinte ao último (o painel diz qual), porque `vN` é único para sempre nos commits, nas pastas de história e
no registro do YouTube, e os horários já programados continuam ocupados para a agenda da rodada nova.

O tempo da rodada nova fica parado no zero e só corre quando o primeiro vídeo entra em produção (a primeira
`pronto.sh etapa vN …`, que grava `producaoDesde` no `serie/rodada.json`).

Numa máquina que só vê a cópia publicada (o Estúdio instalado pelo app, sem a pasta da série), o botão põe o pedido na
caixa do chat do app; quem fecha a rodada é o computador da série.

**As histórias da rodada nova**, em ordem:
1. Ponha as narrações em `audio/batepapo/`, com o número seguinte ao último (`sh ferramentas/rodada.sh` mostra) e o JSON
   de tempos de cada uma. Elas aparecem no painel como "na fila".
2. Faça os vídeos pela skill `gerar-videos-biblia` do Claude Code, ou à mão como em "Uma história nova" acima. Cada
   história nova vai em `historias/<número>-<nome>/`, com o `cena.js` sobre a `lib/` (guia: `video-biblia/CENARIO-3D.md`).
   O guia em vigor da produção em série, com as regras e as rodadas de revisão, é `ferramentas/guia/brief_comum.md`.
3. Vídeo aprovado: o revisor registra o veredito (`ferramentas/veredito.mjs`); aí
   `sh ferramentas/pronto.sh checar vN <pasta-da-história> <rascunho>`, olhe a folha, e
   `sh ferramentas/pronto.sh commit vN "<título>"`. O commit `vN:` é o que o painel conta como pronto.
4. Programou no YouTube: `sh ferramentas/pronto.sh postado vN "AAAA-MM-DD HH:MM"`.

## Fluxo de cada vídeo
1. Construtor: JSON de tempos → planos presos à palavra → `cena.js` sobre a `lib/` → auditoria zero erros (cada regra
   nova testada com um caso que precisa falhar) → render → `med.mjs` no MP4.
2. Revisor independente: olha o vídeo (não confia na auditoria) e aponta problemas com tempo e correção.
3. Correções até a aprovação; as lições viram regras em `REGRAS-CURTAS.md`.

## Licenças e créditos
- Este repositório: **MIT** (`LICENSE`).
- three.js (`vendor/`): MIT, © three.js authors (`vendor/THREE-LICENSE`).
- [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), de Lemomo (LemoLab): usado como renderizador externo,
  nunca copiado para cá. Tem licença própria (o código é MIT; documentação e filmes têm outras licenças: veja o
  `LICENSE` dele).

Contribuições são bem-vindas, em português ou inglês: veja `CONTRIBUTING.md`.
