# v173 — ESTADO-HANDOFF — 171-1tessalonicenses5

Áudio: audio/batepapo/169_primeira-carta-de-sao-paulo-aos-tessalonicenses-5-1-6.mp3 (53,36 s; DUR 54,16)
Saída: video/v173/169_primeira-carta-de-sao-paulo-aos-tessalonicenses-5-1-6_cartoon.mp4
Base: 164-1joao3-filhos (partes/base110.js + partes, montar.py). Peças novas: partes/p_pos171.js, partes/p_audit171.js.
Ferramentas de rascunho: scratchpad/v173/tools (sonda.mjs = AUDIT em tempos soltos; b*.py = busca de câmera por projeção).

## Feito
- Planos 01–20 (p_render.js), CITA, ACOES, CORTES (montar.py), Paulo no elenco.
- Casa nova (CAX=-2500): porta no FUNDO com cortina (o "ladrão" só como ideia: o vento abre a cortina, ninguém aparece), lamparina numa prateleira a 2,4 m, paredes 7 m.
- Banca com toldo articulado (pano + aba) que desaba no 10 (regra 29 medida na BANCA inteira; a franja desce ~1,46 m).
- Família 13/19 no arranjo aprovado de 164 (menina no meio, à frente). 13 sem cortina mexendo (a porta fica atrás deles).
- Regras K9–K13 em p_audit171.js.
- Sonda limpa em todos os tempos-chave de 02, 07, 09, 10, 13, 17, 18, 19.

- audit.mjs 2ª rodada: só o 05 (Paulo na borda) — corrigido (câmera mais longe); 05/12: a pena entra no tinteiro em 2 quadros (a conta da R3 depende da câmera).
- p_teste.js e partes/testes.sh reescritos para 171 (mapa dos planos no topo do p_teste.js; K9–K13 com falha + limite; fora: K1/K3/K4/K6/K8 de 164 e as estrelas de noite, sem objeto nesta história).

- main.js md5 3f4f2f5f5e54848448d0adb03cad62ae: audit.mjs 1/30 = OK (0 erros); testes.sh = 97 linhas, 0 "NÃO FALHOU" (LUZ_F 0,70 falha 38,2 / 0,74 passa, iguais a 164).

- render.sh OK (video 54,167 s / audio 54,160 s, 1625 quadros 1080x1920 30 fps); decode OK; med (cópia scratchpad/v173/med173.mjs) var 0,5 s máx 19,9; dips []; ceu: faixas cinza 0, linhas cinza 0.
- Folha de contato: scratchpad/v173/folha_final.jpg (24 quadros), vista.

## Falta
- Revisão independente (REVISOR). Nada de commit.

## Correção r1 → r2 (construtor 2; scratch ~/.cache/videos-biblia-chat/v173/)
Bloqueante r1: no 13 a verga da porta encostava no topo da cabeça de am1 (regras 109/139); o 19 tinha 1–2% de folga.
- [feito] K14 refeita em p_audit171.js = "ARESTA DE CENÁRIO JUNTO AO TOPO DA CABEÇA" (arestaGap): horizontais (verga, prateleira) ≥ 3% da altura acima do topo;
  verticais que sobem acima da cabeça (batente, cantos do fundo) ≥ 2% da largura do contorno. Achou também o batente saindo da cabeça de am1 no 13, 17 e 19.
- [feito] FAM13 +0,4 m (total +0,95 do arranjo de r1); câmera do 13: al x +1,34, altura 1,55 m (era 0,25: de baixo); 19: al x +1,40, yaw 2→1, altura 1,55.
  VIGIA17 +0,7 m (17 e 18). Probe (~/.cache/.../v173/probe, busca.mjs): 13 mín verga/prat 7,98% H, batente 5,10% W; 19: 8,08% H, 5,16% W; 17: 18,1% H, 8,99% W.
- [feito] noite da casa (AMB casa171 hi 1,35 / ki 0,8, já nas partes desde o fim de r1): brilho AUDIT 07 ≈ 101, 13 ≈ 104, 17 ≈ 99, 18–19 ≈ 105 (dia 126–140,
  quarto 122–126): cortes ≤ ~27 (regra 15: ≤ 30).
- [feito] 11: rosto 'perplexo' em "dor de parto" (sem sorriso; 'firme' cai em RAIVA e DOR171 é proibido pela K11), mãos POUSADAS na barriga com cotovelo dobrado
  (ikBaixo −1: 258,612 / +1: 348,728). 18: em "vigiem" look −0,5→−1,0 e cabeça −8°; "sóbrios" sereno de boca reta (sem sorriso). 19: am1 'serenoN' (era 'alegre').
- [NÃO feito] 10 (a ponta esquerda da banca sai pela borda): a banca ocupa ~1,4 da largura NDC e o merc ~0,7; não cabem juntos com alt ≥ 0,30 sem refazer o lugar
  (PAZ09 é do 09 também). Medido: banca x[−1,33; 0,08] NDC.
- [feito] testes K14: vergaR1 (o quadro reprovado), verga299/300, prat299/300, batente199/200 em p_teste.js + testes.sh (mktemp agora no scratch v173).
- [feito] audit.mjs 1/30 sobre md5 9a1c8491… → audit_r2a.txt: 78 quadros, TODOS no 11 ("MÃO NO QUADRIL com o cotovelo para fora: a1-1", 26,17 s em diante).

### r2b (construtor 3; scratch ~/.cache/videos-biblia-chat/v173/r2b/)
- [feito] 11: a mão esquerda em 258,612 deixava o cotovelo 63 px para fora do ombro (= mão no quadril, regras 4/82/197). Agora as mãos ficam NA FRENTE e no MEIO da barriga
  (esq 295,625 em cima; dir 315,668 por baixo), cotovelos junto do corpo (27 e 5 px para fora do ombro; dobra 77° e 41°), caminho em 2 trechos (as mãos deslizam para dentro
  rente ao pé da barriga, v≈688, e depois sobem): o cotovelo nunca passa de 36 px para fora (= a mão caída). Simulação com as funções do motor: r2b/sim11.mjs (0 erros Q/X/K11/cotovelo).
  Nenhuma regra mexida, nenhuma isenção.
- [feito] 10 (a ponta da banca saía pela borda): a banca ficou 38% mais ESTREITA (BANCA_F 0,62: tampo 1,13 m, toldo 1,24 m; vasos e poeira junto), o grupo do 09/10 andou
  0,28 m para a esquerda (PAZ09) com a câmera do 09 junto (o 09 sai igual), câmera nova no 10 (al BAX+0,95/−0,3, yaw 22,6→22, d 6,95→6,85). Busca: r2b/b10r*.py e m10.mjs
  (com a banca de 1,82 m NÃO havia câmera: o dono a ≥ 30% e a banca inteira não cabiam, máx. ~31% no limite). Resultado: banca x[−0,84; 0,21], folga mín. 7,06% da largura;
  merc x[0,16; 0,89] alt 33–34%; a banca no 09 fica toda fora do quadro (x ≤ −1,32).
- [feito] K15 nova (p_audit171.js, margemTransf): o objeto que se transforma (_transf) inteiro, pontas a ≥ 5% da largura das bordas (regra 62), sem passar de cima/baixo.
  Testes: bancaR1 (a banca larga + câmera de r1: acusa −18,8%), banca499 (acusa 4,99%), banca500 (não acusa). K10 (TOLDO_RET ±1,0 m) ficou como estava: agora é MAIOR que o toldo (mais rígida).
- [feito] cadeia sobre main.js md5 165558739d901930ff07e67abdb7d4f7 (montar.py de 21/12 ~15:40):
  audit.mjs 1/30 → r2b/audit_r2b.txt: "OK: nenhum nomeado cortado ou bloqueado; planos conferidos" (0 erros; 10: merc alt 33–34%; 11: a1 69–73%).
  render.sh: video 54,167 s / audio 54,160 s, 1625 quadros 1080x1920 → video/v173/…_cartoon.mp4 (15:47). decode ffmpeg: 0 erros.
  testes.sh → r2b/testes.txt: 104 linhas, 0 "NÃO FALHOU" (novos: bancaR1, banca499, banca500).
  med173: var 0,5 s máx 26,3 (12,70 s, corte 06→07), máx 148,9; dips []; ceu: faixas cinza 0, linhas cinza 0.
  K14 mín. por plano (probe/vg.mjs, todos os quadros): 07 d3 verga 8,45% H; 13 am1 verga/prat 7,98% H, batente 5,10% W, cana canto 6,89% W;
  17 am1 18,11% H / 8,99% W; 18 am1 9,64% H; 19 am1 8,08% H / 6,61% W, cana 5,16% W. K15 (banca no 10) mín. 7,06% da largura.
  Folha de contato: ~/.cache/videos-biblia-chat/v173/r2b/folha_r2b.jpg (37 quadros, do MP4; os quadros soltos em r2b/folha/).
## Falta
- Olhar a folha (o construtor 3 não tinha como ver imagem) e a revisão independente r2. Nada de commit.

## Revisão r2 (maestro, 15:57)
- [em curso] revisor independente r2 → ~/.cache/videos-biblia-chat/rev173/r2/PARECER.md (main.js 165558739d901930ff07e67abdb7d4f7, mp4 15:47).

### r3 (construtor 4; scratch ~/.cache/videos-biblia-chat/v173/r3/; cópias de antes em r3/antes/)
Início: main.js md5 165558739d901930ff07e67abdb7d4f7 (confere com o parecer r2), mp4 de 21/12 15:47.
- [feito] K16 nova (p_audit171.js, saltoPose171): SALTO DE POSE num quadro (regra 2 + aviso de 21/12). Cotovelos, mãos e topo da cabeça (com queixo/aceno/nega/cabeca)
  na tela, relativos ao ombro do próprio cartão; ERRO quando o deslocamento de um quadro é > 3× o maior dos dois vizinhos (o 3× é o do parecer r2; vizinhos parados contam 1 px).
  Rodada sobre o código ANTIGO (+K16, audit.mjs 1/30 → r3/audit_k16_codigo_antigo.txt): exatamente 4 erros, os 4 do parecer e nada mais:
  168 (5,600) cotovelo dir. de paulo 73,0 px = 4,06× (18,0/0,6); 293 (9,767) 63,7 px = 4,44×; 806 (26,867) topo da cabeça de a1 14,1 px = 14,12× (0,4/0,4); 896 (29,867) 66,9 px = 4,21×.
- [feito] bloqueante 1 (11): queixo 0,15·km·(1 − ease(t, 26,84, 27,14)) + kq (era o limiar t < 26,84).
- [feito] bloqueante 2 (03/05/12): voltaDoTinteiro (p_pos.js desta história) mantém o caminho da mão de a a b e, de b a c = b + 0,25 s, a mão fica e só os ângulos vão (angMix, ease)
  de ikRamo(1, 421, 689, −1) até SOLTO_O; chega em SOLTO_O exatamente em c. Descartados: misturaPose/passar pelo braço esticado (R12: a mão 5,9–6,4% da largura por quadro
  e o braço DENTRO da escrivaninha no 05 e no 12).
- [feito] testes K16 (p_teste.js + testes.sh): voltaR2/voltaR2b/voltaR2c (a volta antiga no 03/05/12) e queixoR2 (o limiar antigo) PRECISAM acusar; salto301/piso301 acusam,
  salto300/piso300 não (o limite exato, regra 140, injetado na mão direita de Paulo no quadro 1215).
- Outras trocas por limiar nas partes: só trocas de EXPRESSÃO (e: t < X ? …), que não mexem pose nem cabeça; a K16 sobre o vídeo antigo não achou mais nenhuma.
- [feito] montar.py → main.js md5 c7588f819b03b96f2ee68b80720b4a80; audit.mjs 1/30 → r3/audit_r3.txt: "OK: nenhum nomeado cortado ou bloqueado; planos conferidos" (0 ✗, K16 0).
- [feito] render.sh (r3/render.log): video 54,167 s / audio 54,160 s, 1625 quadros 1080x1920 30 fps → video/v173/…_cartoon.mp4 (21/12 17:01, md5 349e077b42cc1864205240b04da7c28f;
  o de 15:47 guardado em r3/antes/v173_r2_1547.mp4). decode ffmpeg: rc 0, 0 linhas de erro (r3/decode.log).
- [feito] testes.sh → r3/testes_r3.txt: 115 linhas, 0 "NÃO FALHOU". K16: voltaR2 73,0 px = 4,06×; voltaR2b 69,6 px = 4,07×; voltaR2c 73,5 px = 3,91×; queixoR2 14,1 px = 14,12×;
  salto301 3,01× / salto300 não acusa; piso301 3,01× / piso300 não acusa.
- [feito] med173: máx 148,9; var 0,5 s máx 26,3 @12,70 (corte 06→07, igual a r2b); dips []; ceu: faixas cinza 0, linhas cinza 0.
- [feito] diferença de pixels quadro a quadro (> 40 no máx. dos canais; quadro inteiro Q e região da mão M = x 450–900, y 1100–1550), r3/difpx.mjs, r3/dif_{antigo,novo}_*.txt:
  168 (5,600): antigo M 32.379 (vizinhos 14.160 / 2.163) → novo M 8.489 (14.222 / 4.500); 293 (9,767): 26.796 (11.076 / 1.445) → 3.787 (11.198 / 5.990);
  896 (29,867): 30.595 (14.016 / 3.190) → 5.885 (13.990 / 8.147); 806 (26,867): antigo Q 71.028 (2.717 / 3.068) → novo Q 21.578 (2.764 / 13.316: a troca de expressão
  perplexo→choque, que continua no mesmo quadro, e o começo da subida da cabeça). Nenhum quadro > 3× o maior vizinho nas 4 janelas (4,4–6,0; 9,0–10,2; 26,6–27,4; 29,2–30,3).
- [visto, NÃO mexido] 4,60 s (quadro 138, rumoTinteiro): M 31.255 contra 8.691 / 19.820 (igual no antigo). Não é troca nem degrau: é o começo da volta com o braço ESTICADO
  da escrita (bendR 0 até o quadro 136); perto do braço esticado o ik dobra o cotovelo depressa (cotovelo 13,5 → 69,2 → 40,3 px; K16 1,72×). Sonda: r3/sonda/ (cópia com TESTE=sonda16/16b).
- Folhas: r3/folha_cortes_r3.jpg (os 19 cortes, último/primeiro), r3/folha_3s_chave_r3.jpg (a cada 3 s + 03/05/11/12 nos pontos corrigidos),
  tiras em resolução cheia: r3/tira03_mao_165-176_r3.jpg, r3/tira12_mao_893-904_r3.jpg, r3/tira11_queixo_802-813_r3.jpg (não vistas: o construtor 4 não vê imagens do Mac).
## Falta
- Revisão independente r3. Nada de commit.
