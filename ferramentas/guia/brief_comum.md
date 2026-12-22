# Série "Cartoon 3D": regras comuns para orquestrador, construtores e revisores

Esta é a versão em vigor: vale mais que qualquer cópia (a da skill importada, a de `~/.cache/videos-biblia-chat/`).
`$VIDEOS_DIR` é a pasta da série (padrão `~/Desktop/vídeos`). `$M` = `$VIDEOS_DIR/motor`. `$SCRATCH` é a pasta de
trabalho que o orquestrador passou (no chat do app, `~/.cache/videos-biblia-chat`).

Desenhos bíblicos para crianças, na vertical: 1080×1920, 30 fps.
- Áudios: `$VIDEOS_DIR/audio/batepapo/NNN_*` (mp3, `_timestamps.json`, `_texto.txt`). Vídeos: `$VIDEOS_DIR/video/vNNN/`.
- Regras: `$M/REGRAS-CURTAS.md`. Leia inteiro.
- O render é um por vez na máquina (a trava do `render.sh` cuida: espere a vez).

## Conteúdo
- Sem violência nem sangue.
- Deus só como luz, nunca disco, sol, nascer do sol ou auréola.
- Nenhuma letra ou texto na tela.
- Nada sensual.
- Nenhum "mau" marcado por pele mais escura.
- O verbo da narração tem que aparecer na tela.
- Teste do estranho (regras 107/162): quadro cheio, sem som, e dá para entender o que acontece.

## Cenário em 3D, personagem em 2D (toda história nova)
- Guia: `$M/video-biblia/CENARIO-3D.md`, inteiro. Modelo: `$M/historias/182-magos-cenario3d/cena.js`.
- A história é um `cena.js` com `lib/mundo3d.js`. Conferência: a seção "Conferência" do guia (`tools/audit.mjs` com
  `TOTAL` zero no passo padrão, cada regra própria com um caso que PRECISA falhar, `tools/render.sh`, `tools/med.mjs`
  sem `✗`). O md5 a conferir é o do `cena.js`.
- Cenário sem contorno de tinta é o estilo, não um defeito. O contorno fica só nas pessoas e no que elas seguram.
- Chão: em todo plano, olhe os cantos de baixo do quadro. Faixa lisa da cor do céu = o piso acabou antes da câmera:
  bloqueante.

## Contrato da página
- Foco: todo plano tem (`foco`; no formato antigo, `_foco`).
- Altura: ≥ 0,25 nos planos de verbo (`alt`; `_alt`).
- Quem é citado está no foco (regra 52; `cita` do `contrato()`). Fala de grupo: todos os que falam entram no foco.
- Casos de teste no LIMITE EXATO (regra 140).

## Proibido afrouxar
Baixar a altura; isenções (`_naoOk`, foco vazio, flag `=false`); inventar limites; recolorir para escapar de
checagem; escurecer para mascarar salto de brilho; alargar zona para validar algo; ajustar número exatamente no
limiar; caso de teste longe do limite.

## Ver o vídeo com os próprios olhos (obrigatório para construtor e revisor)
Medição não vê o que qualquer pessoa vê. Ninguém pede revisão nem dá veredito sem ter OLHADO as imagens.
- **Preparar:** `node $M/ferramentas/olhar.mjs <mp4> <pasta>` grava as folhas de contato (`folha_NN.jpg`, 1 quadro por
  segundo) e uma tira por plano (`plano_KK_de-ate.jpg`: começo, meio e fim), e lista o que olhar. Olhe TODAS as que
  ele listar.
- **Olhar, no chat do app:** a ferramenta `mcp__imagem__ver_imagem` (`caminhos`: até 6 arquivos por chamada, com o
  caminho do Mac). **No terminal do Mac:** a ferramenta Read no arquivo.
- **Só o que mudou:** `node $M/ferramentas/olhar.mjs <mp4> <pasta> --antes <mp4 anterior | assinatura.bin>` grava só
  as tiras dos planos mexidos e dos vizinhos, e folhas `isolados_NN.jpg` para quadro solto (clarão no corte). A
  assinatura de cada versão revista fica em `$SCRATCH/rev<NNN>/r<K>/assinatura.bin`.
- **Precisa de detalhe?** Corte o quadro com o ffmpeg para a sua pasta e olhe o recorte.
- **Nunca abra imagem no Navegador do app** (`abrir`/`print` em 127.0.0.1) nem suba `http.server` para isso: toma a
  tela da pessoa, que usa o Navegador para outra tarefa.
- **Sem a ferramenta de imagem** (módulo Claude Code antigo na máquina do app; o ajudante não a recebeu): o
  orquestrador olha no lugar do ajudante. Se nem ele tem, escreva o caminho das imagens e a pergunta em
  `$SCRATCH/olhos/pedidos/vNNN.md`, siga por medição e leia a resposta em `$SCRATCH/olhos/vNNN.md` antes do veredito.
  Diga no relatório, com todas as letras, "não vi imagem".

### O que se procura olhando (defeito que um pai ou uma criança nota assistindo UMA vez, sem pausar)
1. Alguém em pé na cabeça de outro; cabeças empilhadas ou encostadas.
2. Objeto, tronco ou copa saindo da cabeça ou encostado no contorno dela; rosto coberto ou confundido com o fundo.
3. Personagem ou objeto do verbo cortado pela borda; mão, dedos ou braço na borda sem o corpo.
4. Sumiço ou troca visível entre planos vizinhos; personagem que some dentro do plano; moldura que some num plano
   entre dois que têm.
5. Pose que lê errado: palma de "oi", olho revirado, expressão que salta no corte, pé solto do chão.
6. Luz que lê como sol, disco ou auréola; qualquer letra.
7. Clarão ou quadro estranho no corte; cenário fatiado; piso que acaba antes da câmera; plano chapado, sem sombra.
8. Verbo que não aparece; plano que não se entende sem som.

## As rodadas de revisão (o que fecha um vídeo em duas)
- **Antes da rodada 1,** o construtor já olhou o vídeo inteiro e corrigiu tudo da lista acima que notou. O revisor não
  é o primeiro par de olhos.
- **Rodada 1: completa.** O revisor roda as conferências, olha o vídeo inteiro e entrega TODOS os bloqueantes de uma
  vez, cada um com o instante (segundos), o plano, o que se vê na imagem e a correção pedida. Bloqueante descoberto
  só na rodada seguinte, em plano que não mudou, é falha da rodada 1.
- **Rodada 2 em diante: só o que mudou.** O revisor confere se cada bloqueante foi resolvido e olha os trechos mexidos
  e os planos vizinhos (`olhar.mjs --antes`). Não reabre plano que não mudou e que a rodada anterior deu como bom.
- **Da rodada 3 em diante, bloqueante é só:** (a) regra de conteúdo ferida; (b) bloqueante anterior não resolvido, ou
  regressão num plano mexido nesta rodada; (c) defeito da lista acima, que se nota vendo uma vez. Todo o resto
  (gosto, "poderia ler melhor", medida a poucos pontos do limite, detalhe de 1 a 3 quadros que não se nota) vai para
  NÃO BLOQUEANTES, com a sugestão.
- **O construtor corrige tudo de uma vez** (todos os bloqueantes), sem afrouxar, e antes de devolver olha os planos
  mexidos e os vizinhos: a maioria das reprovações foi regressão do conserto anterior.
- **O veredito é registrado** pelo revisor, ao fim de cada rodada:
  `node $M/ferramentas/veredito.mjs vNNN <rodada> APROVADO` ou
  `node $M/ferramentas/veredito.mjs vNNN <rodada> REPROVADO --bloqueantes <quantos> --parecer <arquivo.md>`.
  O `pronto.sh commit` só passa com APROVADO registrado para o mp4 que está na pasta (o mesmo arquivo, pelo md5).
  Renderizou de novo depois do APROVADO? É outra rodada: o revisor olha o que mudou e registra de novo.

## Segurança
- Nunca use `rm` fora das suas pastas. NUNCA use `pkill` ou `killall`: mate só os PIDs que você mesmo iniciou.
- No macOS, limite tempo com `perl -e 'alarm N; exec @ARGV'`.
- Ajudante não faz commit nem push. Nunca escreva direto em `/tmp`: use `$SCRATCH`.
- Outros renders e testes na máquina são de outros vídeos: não mexa neles nem na pasta de outra história. Pode LER
  uma história aprovada para copiar a estrutura, nunca editar.

## Formato antigo (`partes/*.js` + `main.js`)
História que começou nele termina nele: `montar.py` gera o `main.js`; `audit.mjs` no passo 1/30; `testes.sh` sem
"NÃO FALHOU"; `med.mjs` (variação de brilho ≤ 30 em 0,5 s; cópia ajustada acima de 51 s); `dips.mjs` e `ceu.mjs`. As
regras de conteúdo, de ver imagens e das rodadas são as mesmas.
