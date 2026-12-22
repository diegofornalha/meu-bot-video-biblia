# v164

## Rodada 4 (construtor, 22/12) — bloqueantes da r3 do revisor
- Início: main.js a3e77f41c1ae3e04bfbdd97b6ab1b206, toon2 ba1a57139f10fd1195c6b6c86d60b70c, mp4 68d8748d6174312717fa7c91a6675a7b. Backup (partes+main+toon2) em ~/.cache/videos-biblia-chat/v164/r4/bak/.
- A fazer: (1) 22 = PROSTRAÇÃO DE PERFIL (insert 2D, câmera de lado e baixa) de 47,40 até ≥ 48,96; amém 49,50–49,90 erguem o rosto; ser3 já no chão no 21 (r.181), an3 no mesmo lugar;
  regra de audit/caso de teste da prostração (falha + limite exato). (2) tingeVeuLimite (#d6d6d6 acusa, #dddddd não) em p_teste161.js + testes.sh.
- FEITO (madrugada de 22/12, marca [v164 r4] nas partes; o código do desenho em r4/src/perfil_toon.js, colado no toon2.js):
  * toon2.js: PROSTRAÇÃO DE PERFIL (perfilGeo/perfilUV/drawPerfil/drawPerfilLuz; p.perfil = { kj, kp, ka, kl, dir, ax, alvo }): de pé → de joelhos (solas) → dobrado,
    rosto virado para o chão (nariz/testa encostados: o ponto mais baixo da cabeça em v 972), mãos espalmadas no chão à frente dos joelhos (longe da barba, regra 199);
    amém: tronco sobe e rosto se ergue; louvor: a palma de cá para cima à frente da cintura. O ser (luz) com véu de perfil e as asas DESENHADAS recolhidas nas costas.
  * montar.py: reps [v164 r4] — poseCartao/mãos/caixa/recorte/bloqueio (pixel do desenho)/canvas/cor do rosto/W13/asas medem o DESENHO de perfil; ajoelhado de perfil
    vale sem câmera alta só se PF (câmera de lado). p_audit161: PF (de lado, ≤ 35°) e PR (rosto ≤ 0,10 m da linha do chão do desenho e ≥ 55° para baixo, 47,86–49,45).
    O tamanho de quem está de perfil = comprimento do CORPO desenhado na tela (tornozelo→joelho→quadril→ombro→cabeça→topo), fração da altura do quadro (ver r4: PONTO a explicar).
  * p_pos161: JOGA22 47,40–47,70, PROSTRA22 47,50–47,85; SER3_CHAO = TRN + (−3,3, −2,0) (y 0,001); SER_P_CHAO nos planos 20 e 21 (no 20 o ser3 fica fora do quadro; no 19 só ser1/ser2).
  * p_render161: 22 refeito (câmera parada de lado: yaw −23, 9,0 m / 4,05 m, fov 34; os cartões deslizam com o desenho, pés fixos); 20/21 com SER_P_CHAO.
  * sondas: r4/probe.mjs (AUDIT + foto), r4/busca.mjs + r4/h (harness com window.__P22), r4/vis.mjs, r4/maos.mjs. 22 limpo nos tempos de prova (47,17…53,97).
- (22/12 ~00:00) corrigidos no trecho 44,9–54,2 (audit-teste "nada"): cor do rosto do ser3 no corte 21→22 (o brilho do véu de perfil com a MESMA forma do de frente e as amostras
  a ±40 como lá: 193→196; o degradê branco→dourado do ser de perfil segue o corpo, não a linha do cartão: 193–197 no plano inteiro); "mãos dadas" ser3×an3 no louvor (a palma
  aberta só em an4). Trecho 44,9–54,2: 21 e 22 sem nenhum ✗ (aud_trecho3.txt). Casos novos conferidos: rostoAlto/rostoAltoLimite(0.1001)/rostoVirado/rostoViradoLimite(54.99)/
  perfilFrente/perfilFrenteAj/perfilFrenteLimite(35.001°)/perfilPequeno/perfilPequenoLimite(25%<25%)/tingeVeuLimite(16%) acusam; tingeVeuNao (#dddddd) = 0. CAM22 em p_pos161.
  Próximo: audit 1/30 inteira → render → decode → testes.sh → med/med161/dips/ceu → folhas/zooms em r4/folhas.
- 00:08 audit 1/30 INTEIRA sobre main.js 3ea9ccd949d2526d4ecd8638cb593dda (toon2 em r4/render_main_md5.txt): 0 ✗, "OK: nenhum nomeado cortado ou bloqueado; planos conferidos"
  (r4/audit_final.txt; só as linhas do 21 e do 22 mudam contra a do r3). 00:08 r4/pos_audit.sh rodando (render → decode → med/dips/ceu/med161 → folhas → testes.sh; FIM em
  r4/pos_audit.fim; logs render.log, decode.txt, med_oficial.txt, dips.txt, ceu.txt, med161.txt, folhas/, testes.txt).
- 00:11 render → ../video/v164/160_ap-7-2-4-9-14_cartoon.mp4 md5 1da6bc06eb39d5e894369b20ce5c2aa5 (00:11:29; 77,933 s vídeo / 77,92 s áudio; 2338 quadros); decode EXIT 0, 0 bytes;
  med oficial OK (máx 155,6@52,97; maior variação 0,5 s 24,9@69,33 = corte 28→29; corte 21→22 142→155); dips []; ceu: faixas cinza 0, branco estourado 0 (maior 45 px@9,93),
  FRANJA 0/2338 (maior 1042@42,87); med161: as candidatas de linha inteira de sempre (no 22: 25% em 35 quadros, contra 78 no r3; o ceu.mjs, só céu, dá 0).
  Folhas/zooms em r4/folhas (folha_3s, folha_cortes_a/b, zoom_21_22 = 47,0/47,6/48,2/48,8/49,9/51,0/53,5; zoom_21; zoom_22_fala). Rosto sobre o chão no 22: r4/rosto22.txt.
  00:18 testes.sh rodando (r4/testes.txt).
- 00:22 ACHADO (caixaTela): com a câmera nova o BANCO DOS SERES aparecia no alto do 22 VAZIO (ser1 fica com a cabeça fora pelo alto → a regra 52 o tira; ser2/ser4 fora
  do quadro) e o estrado (escondido) cairia na metade direita. Decisão: o banco ESCONDIDO no 22 como no r3 (o banco vazio = "os seres sumiram", regra 113, pior); o estrado
  continua escondido (r3). A cadeia de 00:08–00:18 (main 3ea9ccd9, mp4 1da6bc06…) ficou VELHA: movida para r4/ant1/ (testes.sh interrompido por mim no caso viraLimite).
  main.js 432e0dffa7ae652b9c486ae45c0764b2: trecho 44,9–54,2 limpo; 00:24 r4/cadeia2.sh (audit inteira → se 0 ✗ e "OK", pos_audit.sh) rodando; fim em r4/cadeia2.fim.
## Rodada 3 (construtor, 21/12 ~18:20) — corrigindo os bloqueantes da rodada 2 do revisor
- Início: main.js 25a284a97648854a9e9f9dfad1d3d691; backup das partes, toon2.js e main.js em ~/.cache/videos-biblia-chat/v164/r3/bak/. Stills de base em r3/base/.
- A fazer: (1) 22 prostração de verdade (≥2 anciãos + 1 ser, câmera alta 3/4, chão visível, sem pilar cortado); (2) peças soltas no ar 24–28; (3) NUV_ESC no 28;
  (4) cabeça do anjo ≤20% (largura.py do revisor) sem contorno circular; (5) selo = carimbo (sem sino); (6) corte 08→09 em 19,035; (7) nuvem na orelha no 25; (8) veste de quem lava.
- ACHADO 1: o CHÃO DE VIDRO do céu não estava na cena — `ch.rotation…; scene.add(ch)` ficou preso no fim do comentário [v164 c2] (p_lugares161). Daí o "azul liso sem chão"
  no 22 e o estrado/nuvens "soltos no ar" nos 24–28 (sem horizonte). Corrigido (as instruções voltaram para a linha própria).
- JÁ FEITO pelo 1º construtor da r3 (conferido por diff contra r3/bak, 18:40): chão (p_lugares161); selo = carimbo (desenhaSelo161 + seloNaMao com inclinação no 04);
  corte 08→09 em 19,035 (montar.py CORTES + p_render161); anjos/seres com D.luzVeu (toon2 drawLuz: véu de luz ~124 px, sem círculo); 22 em andamento (an1+an2+ser4, PROSTRA22).
  montar.py regenera o MESMO main.js a97dd51d24d36b9ec52a142fe2470894 (cópia em r3/main.a97dd.js).
- 2º construtor da r3 (18:40): continua. Os stills r3/s4 mostram o 22 ainda ruim (ser4 cortado no alto sobre o banco de nuvem, an2 atrás do banco da multidão, prostração fraca).
  r3/c1 (24–29 com o chão): o ESTRADO aparece cortado na borda direita (26: 62,2–65; 28: 67,8–69,0 o "filete"), bancos de nuvem cortados na borda e junto das cabeças (24–26), NUV_ESC cortada à esquerda (28).

- 3º construtor da r3 (19:35): o 2º parou às 19:03. Achado por diff: depois das 18:40 ele refez o 22 com an4+an3+ser3 NO CHÃO (SER22), câmera pos(al,45,5.0,4.2) fov 36,
  lean 11·kp; criou ESTRADO161/BANCO_SERES161 (p_lugares161) que somem no 22 e voltam no reset (p_reset161). Nos 24–28 AINDA nada feito (estrado/bancos/NUV_ESC).
  main.js c1af2e6d57de3007cd67a8ff17646a1c (cópia r3/main.c1af2.js); scripts dele em r3/pt/ (busca22*.py = busca de câmera; aud22g.sh = audit-teste por trecho agrupado).
  - 19:40 audit do 22 atual (c1af2): ser3 cortado/asas fora, an4 cabeça abaixo de 60%, an3 25%<25%, MÃO de an3 na cabeça de an4, ser3 ajoelhado sem solas.
  - Ferramenta nova (scratch r3/c3/): h161/ = cópia da página com o bloco do 22 PARAMETRIZADO (window.__P22, bloco22.js, mk.py gera de main.js); busca.mjs cfgs.json = AUDIT real
    em 4 tempos por config (~0,2 s/config). Resultados r2.txt…r4.txt. Só serve para escolher câmera/posições; o main.js final leva números fixos.
  - 20:30 FEITO nas partes (p_render161; antes em r3/c3/p_render161.antes2429.js): 24–28 escondem ESTRADO161 + BANCO_SERES161 (objprobe.mjs mostrou: banco dos seres
    cortado em 24/25/26/28, estrado cortado em 26 e 28); 29 esconde só o banco vazio dos seres (cortado à esquerda; o estrado com o Cordeiro fica); NUV_ESC sai do 28.
    Os bancos da multidão nos gerais 13–21/23 vão além da borda como chão (gente em cima): não mexidos.
  - 22: busca em andamento (r3/c3/r11.txt): an4 em AN_P, an3 em TRN+(-4.2,-1.5) (0,42 m atrás do lugar do 21), ser3 no chão; câmera yaw 45, pitch ≈ 38,7°,
    aproxima 47,15→48,10 (×1,28→×1) e se afasta 52,85→53,60; as asas do ser3 batem menos ajoelhado (as pontas saíam do quadro).
  - 21:00 FEITO (main.js 0f0a0ab8ff35060244e4849add2b238f): 22 FINAL = an4 (AN_P) + an3 em TRN+(-4.2,-1.5) + ser3 no chão TRN+(-4.4,-2.4); câmera yaw 45, 4,6 m / 3,68 m
    (≈38,7°), fov 36, de ×1,2 → ×1 (47,15–48,10) e volta (52,85–53,60); lean 11, aceno 150, maosChao, solas nos três. audit 45–54: 0 ✗ (alt mín ≈26%, topo ≥ −0,16, margem ≥ 0,10).
    ACHADOS e correções: (a) toon2 drawLuz: o véu NÃO descia com o ajoelhado (210·aj) → a cabeça de feijão ficava à mostra; corrigido (_ajV no _veuT);
    (b) luzF: as asas ficavam paradas no alto quando o corpo ajoelha/inclina → agora acompanham (aj e lean; de pé sem lean nada muda);
    (c) COR DO ROSTO: com o véu (r3) a amostra u±105 caía FORA do desenho (chão/asas) → audit acusava 9 planos (03–08, 11, 19–21). base104 corRostos mede no véu
        (300±40, 318) para D.luzVeu (regra 188) + caso novo tingeVeu (45,8–46,4, ser1) no testes.sh/p_teste161; (d) 21: os seres RECOLHEM as asas (0,3→4, 46,2–47,0) e no 22 ficam abaixadas.
    audit 1/30 inteira do main 2ac405d5 (antes de voltar o aceno do ser para 150): 0 ✗, "OK: nenhum nomeado cortado ou bloqueado". Próximo: audit final, stills/medidas, render.
  - 21:15 HORIZONTE (o chão de volta): a linha chão/céu (salto ≈ 52–60 no RGB, hzc.py) passava nas cabeças/queixos em 21 e 24–29 (horiz.mjs). Câmeras: 21 dy 2,6→3,6;
    24/26 dy 0,1→1,1; 25/27 0,05→1,0; 28 0,25→1,6 (horizonte acima das cabeças); 29 0,35→0,0 (abaixo: a câmera alta tirava o pano da água — LAVAR — e dava glow duro).
    Bancos VAZIOS: lista BANCOS_MULT161 (multidão) escondida em 19/20/21/30 (sem a multidão no plano, cortados na borda junto das cabeças); banco dos seres escondido no 30.
    main.js a3e77f41c1ae3e04bfbdd97b6ab1b206 → audit inteira rodando (r3/c3/audit_final.txt); depois stills, render.
  - 21:22 CADEIA sobre main.js a3e77f41c1ae3e04bfbdd97b6ab1b206: audit 1/30 (r3/c3/audit_final.txt) 0 ✗ / 0 ERRO, "OK: nenhum nomeado cortado ou bloqueado; planos conferidos";
    render → ../video/v164/160_ap-7-2-4-9-14_cartoon.mp4 md5 68d8748d6174312717fa7c91a6675a7b (21:21:56; 77,93 s vídeo / 77,92 s áudio); decode EXIT 0 (0 bytes de erro);
    med oficial OK (máx 154,8@47,47; maior variação 0,5 s 24,9@69,33 = corte 28→29); dips []; ceu: faixas cinza 0, branco estourado 0 (maior 45 px@9,93), FRANJA 0/2338 (maior 1042 px@42,87);
    med161: candidatas de linha inteira (no 22 agora há linhas com as vestes brancas sobre o chão: 15–30% em 47,17–53,97; o ceu.mjs, só pixels de céu, dá 0).
    largura.py (cabeça do anjo no 04): 16% em 7,6 / 8,3 / 9,0 s (figura 46–48% da altura); 11,5–13,3: 8%. Folhas e zooms em r3/folhas/. testes.sh rodando (r3/c3/testes.txt).
  - 21:30 testes.sh (r3/c3/testes.txt): 140 linhas (139 casos + naoCinto6 = 0), 0 "NÃO FALHOU"; tingeVeu acusa (47%). CADEIA COMPLETA. Nada commitado.
    Em aberto (para o revisor): veste de quem lava (item 8) NÃO mexida (regra 194: cor de roupa como "luz"); sem caso de LIMITE EXATO para o tingeVeu; 29 com câmera baixa (horizonte na cintura).
## Rodada 2 (construtor, 21/12 17:11) — corrigindo os bloqueantes da rodada 1 do revisor
- Início: main.js 02a6ee50180068d5e96680fbe60bfb41; backup das partes em ~/.cache/videos-biblia-chat/v164/bak_r2/.
- A fazer: (1) tirar ceu161b e resolver o corte 12→13; (2) refazer tempos pelo _timestamps.json oficial (corte 21→22 antes de "se" ~47,15; ajoelhar 47,40–47,90; amém 49,80; tu 64,74; lavaram 69,52); (3) asas do anjo1 em tom quebrado; (4) plano 20 _grupo cabecas true; (5) variar plano 23; (6) cabeça de luz do anjo sem disco liso.
- Feito nas partes (marca [v164 r2]):
  - TEMPOS: partes/tempos_oficiais.py → tempos_161.json = o _timestamps.json OFICIAL; fins que entram em silêncio cortados no começo do silêncio; palavras que o JSON põe dentro de silêncio
    movidas para a voz ao lado (manda 13,52; na 18,40; de 24,835; no 42,117; quando 4,289; vitória 75,066). keys.js/palavras.json regerados (gerar_keys.py). CITA, ACOES e CORTES no montar.py refeitos.
  - CORTES novos: 07→08 17,56 · 08→09 19,02 · 12→13 28,18 · 13→14 29,64 · 16→17 36,05 · 18→19 41,72 · 20→21 45,02 · 21→22 47,15 · 27→28 67,64 · 28→29 69,40 · 29→30 71,56.
  - Constantes (p_pos161): VE02 5,30–5,62; PALMA05 10,45; NAO07 13,75–14,30; SELA09 19,30/19,75; OUVE10 21,20; OLHA12 27,75–28,12; APARECE13 28,30; PALMAS16 35,0; CORO18 38,6–43,35;
    JOGA22 47,40–47,90; AMEM22 49,50–49,90 e a boca (FALA22) 49,80–53,90; LOUVOR22 50,72; VIRA24T 57,80; TU26 64,40–64,76 ("tu" 64,80); VEM28 67,70–69,35; LAVA29 69,55/70,00/70,45; LUZ29 69,95; BRANCO29 70,65–71,35.
  - Bloq. 1: ceu161b REMOVIDA; no 12 o céu de Patmos clareia (amb aurora161 → visao161, 27,30–28,15, só o céu: hemi/key iguais) e o contraluz 0,6+0,25·ko. Stills: 27,2 107,8 · 27,6 114,4 · 27,9 127,2 · 28,1 ~132 · 28,2 (13) 138,1.
  - Bloq. 3: asas (todas as da história) com textura nova asaTx161: base marfim (lum ≤ 232) com sombreado, branco só na ponta, contorno dourado. Stills: ceu "branco estourado" maior 0–30 px (<60).
  - Bloq. 4: plano 20 _grupo cabecas: true.  Bloq. 5: plano 23 = a multidão de 3/4 pela esquerda (al CEUX+4,7; yaw −18→−14; 14 m; _foco m3,m4), sem trono/coluna no quadro.
  - Bloq. 6: toon2.js drawLuz com D.luzVolume (anjos e seres): marfim quente, miolo claro e borda ×0,80 (máscara desfocada) — sem disco chapado; sem rosto (regra 20). Plano 04 mais longe (5,6→5,45 m): anjo 52–54% da altura, cabeça ~22% da largura (era 41%), selo 11%.
  - testes.sh: janelas refeitas (olha até 28,18; tu 64,78–65,08; lava 69,92/71,36/69,40; trono e cordeiro 41,8–42,2).
- main.js r2 6ede050a76ef11ecf8e445c47560b6f5: audit 1/30 (audit_r2.txt) 0 ✗/ERRO, termina em "OK: nenhum nomeado cortado ou bloqueado". 17:30 render.sh (render_r2.log) e testes.sh (testes_r2.txt) rodando.
- 1ª cadeia (main 6ede050a…) revelou 6 "NÃO FALHOU": viraNao/viraLimite/viraJa/viraJaLimite (VE02 terminava em 5,62 → o fim+0,03 = 5,65 caía DEPOIS do último quadro do 02, 5,633: a VC
  nunca era conferida) e ajoelhaFora/ajoelhaForaLimite (an1 fica fora do 23 novo). Corrigido: VE02 = 5,28–5,58; os casos AJ passam ao 21 (45,5–45,8, an1 de pé). Os 6 acusam.
- ESTADO FINAL r2 (17:50): main.js 25a284a97648854a9e9f9dfad1d3d691 → audit 1/30 (audit_r2b.txt) 0 ✗/ERRO, "OK: nenhum nomeado cortado ou bloqueado";
  render 17:42 → ../video/v164/160_ap-7-2-4-9-14_cartoon.mp4 md5 57562b3659bc618570a7829666f6bd83 (77,93 s vídeo / 77,92 s áudio); decode EXIT 0; dips [];
  med oficial OK (máx 140,3@53,57; maior variação 0,5 s 21,7@18,83 — o corte 08→09; o 12→13 agora 132,5→138,1); med161 sem novidade (as candidatas de linha inteira de sempre);
  ceu: faixas cinza 0, branco estourado 0 quadros (maior 36 px em 9,93 s), FRANJA 0/2338 (maior 1176 px);
  testes.sh (testes_r2b.txt) 139 linhas, 0 "NÃO FALHOU", naoCinto6 = 0; 17 × 23 dif. média 20,4/255 (era 4,3).
  Folhas: ~/.cache/videos-biblia-chat/v164/folhas_r2b/folha_3s.jpg (27) e folha_cortes_a.jpg / folha_cortes_b.jpg (60: ±0,04 s dos 30 cortes novos). Nada commitado.


Estado REAL (o texto antigo dizia "nada renderizado": estava desatualizado):
- main.js md5 2096457333935ec819362cb1074b7e89 (13:43), 31 planos; render 13:56 → ../video/v164/160_ap-7-2-4-9-14_cartoon.mp4 (77,93 s vídeo / 77,92 s áudio).
- audit_final.txt (scratch) termina em "OK: nenhum nomeado cortado ou bloqueado"; testes.txt sem "NÃO FALHOU"; dips vazio.
- PENDENTE (bloqueante): med.mjs oficial acusa CÉU CINZA no plano 22 (47,80–53,97 s): é o chão do céu visto de cima com a luz rebaixada
  (amb ceu161c = escurecer para não saltar brilho — proibido); ceu.mjs acusa FRANJA NEUTRA em 1498/2338 quadros. Em diagnóstico
  (~/.cache/videos-biblia-chat/v164/franja_diag.txt, ferr/franja_plano.mjs).

## Correção c2 (2º construtor, 21/12 tarde)
- Diagnóstico da FRANJA (ferr/franja_plano.mjs, ablação em ~/.cache/videos-biblia-chat/v164/exp com ?abl=): (1) os BANCOS DE NUVEM saíam cinza-azulados (200,210,220) junto ao céu;
  (2) as ondinhas brancas do mar de Patmos viravam faixas cinza sob a aurora morna; (3) a POÇA dourada sobre o vidro azul fazia um anel cáqui (regra 170); (4) o chão do céu cinza-azulado no horizonte.
- Corrigido nas partes (marca [v164 c2]): nuvBancoMat azul-clara; ondinhas ciano e mar emissivo 0,3; mar de vidro com emissivo azul; LAJE dourada rente ao chão sob a poça;
  plano 22 com a MESMA luz do céu (a ceu161c, que escurecia o plano, saiu).
- main.js novo: md5 em ~/.cache/videos-biblia-chat/v164/audit_c2_md5.txt; audit.mjs 1/30 rodando → audit_c2.txt. Depois: render, decode, testes, med, dips, ceu, folha.

## 3º construtor (21/12, 16:30)
- Conferido: montar.py regenera main.js com o MESMO md5 2378402108de9023a565a2fa3df8d939 (cópia em scratch/bak16/main.js).
- audit.mjs 1/30 sobre a c2 TERMINOU (audit_c2.txt, 16:24): 0 ERRO, termina em "OK: nenhum nomeado cortado ou bloqueado" (texto idêntico ao audit_final).
- 16:31 render.sh iniciado (pid em scratch/render.pid, log scratch/render.log). Depois: decode, testes, med, dips, ceu, folha.
- 16:32 render (main 2378402…) → mp4 md5 e167d11c…; decode exit 0; dips []; med.mjs OFICIAL (video-biblia/tools, mede a duração inteira): "OK", máx 140,3, maior variação 28,5@27,73;
  plano 22 céu 95,142,214 (azul). ceu.mjs: faixas cinza 0, FRANJA 0/2338 (maior 1416 px em 46,73 s); MAS "branco estourado junto ao céu" 105 quadros (5,7–18 s):
  são as penas brancas (#fffaf0/#fffcf6, textura aprovada de 073/092) das asas do anjo1 ao lado dos próprios traços dourados — IGUAL no main de 13:43 (stills old/cur iguais). Não recolorido (seria escapar da checagem).
- testes.sh: 138 casos, 0 "NÃO FALHOU"; ajoelhaFora e objBordaLimite conferidos à mão (o erro está na linha ✗, segmento depois do 1º "|").
- 16:38 FALTAVA o caso no LIMITE EXATO da AJ: + ajoelhaForaLimite (aj 0,0101 > 0,01) em p_teste161.js e testes.sh → acusa (11 quadros). main.js novo 02a6ee50180068d5e96680fbe60bfb41;
  audit 1/30 rodando → scratch/audit_c3.txt; depois render de novo + medidas.
- audit 1/30 do main 02a6ee50… (audit_c3.txt): 0 ✗/ERRO, "OK: nenhum nomeado cortado ou bloqueado" (texto igual ao c2).
- 16:45 render → mp4 md5 e167d11caedd762ac0ffd5f07d4a457d (o MESMO do render de 16:32: o caso de teste não muda o quadro), 77,93 s vídeo / 77,92 s áudio.
- decode exit 0; dips []; med oficial OK (máx 140,3; var 28,5@27,73); med161 (cópia ajustada) no plano 22 (47,80–53,99): 0 faixas candidatas a cinza;
  ceu: faixas cinza 0, FRANJA 0/2338 (maior 1416), branco estourado 105 (as penas das asas do anjo1, ver acima: PENDENTE de decisão do orquestrador).
- folhas: scratch/folha_c3_3s/folha.jpg (27 fotos, 1 a cada 3 s) e scratch/folha_c3_cortes/folha.jpg (60 fotos: ±0,04 s de cada um dos 30 cortes).
- testes.sh sobre o main 02a6ee50… (scratch/testes_c3.txt): 139 linhas (138 casos + naoCinto6 = 0), 0 "NÃO FALHOU"; ajoelhaForaLimite acusa.
- ESTADO 16:54: cadeia completa sobre main.js 02a6ee50180068d5e96680fbe60bfb41. Único ponto aberto: "branco estourado" 105 quadros no ceu.mjs (asas do anjo1). Nada commitado.
