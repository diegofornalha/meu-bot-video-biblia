# v176

História 192-bom-pastor-cenario3d · João 10,1-18 (o Bom Pastor e a Porta das Ovelhas) · áudio 172_bom-pastor-porta-ovelhas.mp3 (84,96 s; DUR 85,84)
Formato: cena.js + lib/mundo3d.js (cenário 3D, cartões 2D). Saída: video/v176/172_bom-pastor-porta-ovelhas_cartoon.mp4
Scratch: ~/.cache/videos-biblia-chat/v176/ (partes/p1..p4.js = o cena.js em 4 pedaços, montado com cat; tools/: sonda.mjs, medir.mjs, pj.py)

## Etapa atual: auditoria e ajustes de luz/rosto
- [x] leitura: brief_comum, avisos_revisoes, REGRAS-CURTAS, CENARIO-3D, CONTRATO, modelo 182 (e a 184 aprovada, de onde vieram ARESTA/OCLU/PULO/CORTE)
- [x] pasta com index.html (modelo/) e _timestamps.json
- [x] 34 planos pelas palavras-gatilho (tabela no cena.js); 3 lugares próprios: ENCOSTA (pasto, laje de pedra, aprisco de campo redondo de pedra seca com a abertura = porta, morro das "outras ovelhas"),
      CURRAL da aldeia (parábola, dourado: muro, portão de madeira com dobradiça, casinha do porteiro, aldeia), PASTO em colinas (parábola; ao entardecer o lobo passa LÁ LONGE na crista)
- [x] ovelhas e lobo em 3D (lã em tufos com relevo; o lobo cinza de perfil, rabo baixo, boca fechada)
- [x] 11 regras próprias em extras: ARESTA, OCLU, PULO, CORTE, PES, DENTRO, LOBO, ROUBO, PORTA, MOLDURA, GRUPO (cada uma com caso em teste())
- [x] sonda por plano (início/meio/fim) sem erros de enquadramento (sonda4)
- [~] audit passo padrão (1/30) rodando (aud1.txt)
- [x] ajustes (sol atrás do que se filma, EXPF por plano, capim/pedrinhas perto) JÁ estão no cena.js: cat partes/p1..p4 == cena.js (conferido pelo 2º construtor, 22/12 ~09:20)
- [~] 2º construtor: audit passo padrão de novo no cena.js montado (aud3.txt); aud2 tinha TOTAL 165 (mão no quadril, PULO, piscadas, jesus 28%<28% no 01, mãos dadas no 08, passo parado no 25)
- [ ] --teste de cada regra, render, decode, med, folha

## 2º construtor (22/12, a partir das 09:20) — correções da auditoria
- aud3.txt (cena.js montado) = TOTAL 165, igual ao aud2. Backups em scratch/bak/cena.N.js. Ferramentas novas no scratch/tools: pose.mjs + casosN.mjs (confere caminhos de braço offline: quadril, juntas, pulo, cotovelo, ombro em T), maos.mjs (braços/mãos por quadro), uv.mjs (ponto do mundo → cartão), faixas.sh (audit por trechos).
- Corrigido: 01 câmera um pouco mais perto no início (28%); 08 pastor cumprimenta com a cabeça (sem mão estendida = sem "mãos dadas"), mão do porteiro mais lenta, no alto da 2ª tábua; portão um pouco mais alto (tábuas .96/.93); 09 idem (sem mão no quadril);
  13 p3 sem mão no peito; 15 bug do doPeitoPara (k1 invertido → salto de 203 px); 16/17/28 gestos mais lentos; 19 ladrão: galho em (4.45,1.40,-5.38), a mão vai em reta da palma estendida ao galho e, depois de jogar, segue aberta (sem quadril/ombro em T/pulo);
  21/30 braços descem em 0,5 s (sem mãos juntas) e a piscada da troca de expressão fora das palavras-chave; 23 sobe em 0,4 s; 25 corre sem balanço de braço, velocidade constante; 34 mão desce ao cordeiro num arco (braço quase esticado), solta antes de andar, o cordeiro vira devagar, troca de expressão com piscada em 84,0 s.
- teste(): cada caso <nome> logo além do limite (PRECISA falhar) e <nome>ok logo aquém (não pode falhar) — limite exato (regra 140).
- aud4 (passo padrão) = OK, nenhum ✗ (sem linha TOTAL: zero). testes1.txt + t2: todos os casos falham e os "ok" não falham (lobo/roubo: testes refeitos com o lobo de novo no chão e a ovelha do lado de fora da mão).
- Sombra própria medida (scratch/tools/cartsombra.mjs): 24/25/26 tinham 0% (sol baixo atrás da crista: o capim da frente todo na sombra) → SOL_ALT 1,8 nesses planos; 20/22 SOL_LADO −1. Agora 1–3% da tela.
- md5 cena.js ed049c9f82d140a4899946ccbec119db: aud5 (passo padrão) e o render (render1.log) rodando juntos. Não consegui OLHAR imagens (sem ferramenta local de escrita): a conferência visual foi por medida (medir.mjs, sombra.mjs, cartsombra.mjs).
- Céu cinza no med (planos 03 e 07: morros verde-oliva + névoa azul = cinza no horizonte) → morros da encosta azulados (#7f9cb0). Cantos lisos no chão do curral (06 fim, 10 início: terra batida, não céu) → pedrinhas, torrões e palha no chão do curral.
## FINAL (22/12 ~10:50) — md5 cena.js a0bd43832261c6347131585dc21c5a43
- aud7.txt: audit passo padrão OK, zero ✗. testes3.txt: todos os 14 casos falham no limite e os 13 "ok" não dão o erro (moldura é sim/não, sem "ok").
- render3: video/v176/172_bom-pastor-porta-ovelhas_cartoon.mp4, 85,77 s, 2573 quadros, decode 0 erros, med OK (maior variação 28,1 em 24,07 s: corte curral→pasto).
- folhas: scratch/folha-planos.jpg (meio de cada plano), scratch/folha-1s.jpg. NÃO olhadas a olho (sem como abrir imagem do Mac nesta sessão): conferência por medida. Falta um olhar humano/revisor.

Revisão r1: REPROVADO (2 bloqueantes) — ver ~/.cache/videos-biblia-chat/v176/rev176/r1/

## Rodada 2 (construtor, 22/12) — correção dos bloqueantes da r1
Backup do cena.js da r1: scratch/bak/cena.r1.a0bd4383.js. Trabalho em scratch/r2/ (patches p1..p4, medidas fr*.txt, cortes*.txt). Ferramenta nova: scratch/tools/fr.mjs (brilho do quadro, rosto x fundo sem cartões, sombra, lobo em pixels).
- [x] B1 mão no corte: rampas do 10 (chama), 15 (eu) e 22 (eu,3) começam DENTRO do plano (max(a, …)); 25 a cabeça do mercenário sai em 6° e volta no plano. cortes.mjs do revisor: todos os cortes 0 px (porteiro 08→09 18 px).
- [x] PULO estendida ao corte (mão > 60 px, cabeça/corpo > 3°, senta/ajoelha); teste pulocorte (61 px no 1º quadro do 18) / pulocorteok (59 px).
- [x] B2 rosto x fundo: EXPF (exposição só do mundo) 01 .75, 23 .7, 24/25/26 .72 (os três do pasto ao entardecer iguais). Medido (fr): 01 Δ21–26, 23 Δ25–26, 25 Δ22–26.
- [x] lobo: 1,15× e mais perto (x 3,2→1,6, z −9): 11–13,6% da altura (com sombra), inteiro desde o 1º quadro; ≥ 6 m de todos.
- [x] 33: câmera 0,45 m mais longe (g1 a −0,913 no fim: 4,3% da borda). 32: câmera olha mais baixo + sol mais de lado (SOL_LADO 1.6): sombra 1,1–1,25% da tela, Δ rosto 20.
- [x] MOLDURA: casos moldura/molduraok (o último quadro do 04 é que conta) e molduravolta/molduravoltaok (07 sem Jesus nem povo / só o p3).
- [x] audit passo padrão (r2/aud1.txt) sobre md5 2d509281eb74ad94038a887666123822: TOTAL 1 — ✗ 59.93 PULO: cabeça/corpo de mercenario gira > 3° no corte (25 → 26) (lean 8° no fim do 25, 0 no 1º do 26).
- [x] (3º construtor) 26: o mercenário entra no plano ainda inclinado (lean 8) e se endireita em 0,6 s DENTRO do plano. Backup: scratch/bak/cena.r2.2d509281.js. Janela 56,8–61,8 (r2/aud2janela.txt): sem PULO (só PLANO CURTO, artefato da janela).
- [~] audit passo padrão (r2/aud2.txt) e todos os --teste (r2/testes/) sobre md5 7b35b9448634fd1878742f478721027d
- [ ] --teste de todos, render, decode, med, folha, medidas finais
- [x] (4º construtor, 22/12 ~12:30) md5 cena.js 7b35b9448634fd1878742f478721027d confirmado. r2/aud2.txt: audit passo padrão OK, zero ✗ (EXIT=0). r2/testes/: todos os casos <nome> falham com a mensagem da própria regra; os <nome>ok não dão a mensagem da regra (os exit=1 de pulocorteok/corteok/molduravoltaok/portacaminhook são só artefato de janela: PLANO CURTO, "jesus invisível" do caso, DENTRO do caso portacaminho). Reconferindo pulocorte/corte/moldura/molduravolta com janela maior (r2/testes/*.w.txt).
- [x] testes (janela maior): pulocorte/corte/molduravolta/moldura falham com a mensagem da regra; pulocorteok/corteok exit 0; molduravoltaok/molduraok só o 'jesus invisível' forçado pelo próprio caso (sem MOLDURA). Render r2 iniciado (scratch/render4.log).
- [x] render r2 (md5 cena.js FINAL 7b35b9448634fd1878742f478721027d): video/v176/172_bom-pastor-porta-ovelhas_cartoon.mp4, vídeo 85,77 s, 2573 quadros, áudio 85,76 s; decode 0 erros (scratch/decode4.txt vazio); med OK, zero ✗ (maior variação 28,1 em 24,07 s: corte curral→pasto; scratch/med4.txt).
- [x] folhas: scratch/folha-planos.jpg (34 planos) e scratch/folha-1s.jpg (86 quadros). Medidas finais (scratch/medir6.txt) rosto x fundo: 23 Δ43, 24 Δ44, 25 Δ33, 26 Δ73, 32 Δ34, 33 Δ27; sombra Δ3–9. Folhas NÃO olhadas a olho (sem como abrir imagem): conferência por medida; falta olhar do revisor.
- Rodada 2 do construtor concluída: audit 0 ✗, testes ok, render/decode/med ok.
