# v181 — Isaías 63,16b-17.19b; 64,2b-7 ("tu és nosso Pai… quando tu desce, os montes tremem… folha no vento… escondeu teu rosto") · história 176-isaias63-pai

- Áudio: audio/batepapo/177_livro-do-profeta-isaias-63-16b-17-19b-64-2b-7.mp3 (65,60 s; DUR 66,40). Saída: video/v181/177_livro-do-profeta-isaias-63-16b-17-19b-64-2b-7_cartoon.mp4
- Base: 171-1tessalonicenses5 (v173, aprovada; base110.js + p_pos/p_pos171/p_audit/p_audit171). Peças novas: partes/p_pos176.js, partes/p_audit176.js, p_render.js (28 planos), montar.py.
- Scratch: ~/.cache/videos-biblia-chat/v181/ (tools/sonda.mjs com --ev; aud_*.txt).
- Obs.: a narração NÃO fala "barro/oleiro" (termina em "pedindo volta"): não há plano de oleiro (seria metáfora sem moldura, regra 59). O nome da pasta ficou 176-isaias63-pai.

## Feito
- [x] Lidos brief_comum.md, avisos_revisoes.md, REGRAS-CURTAS.md (1–199). etapa planos.
- [x] 28 planos pelas palavras-gatilho (CORTES no montar.py), CITA, ACOES, KEYS do JSON (gerar_keys.py).
- [x] Lugares: rua de Israel (Isaías à frente, o povo am1/cana/d5 numa fileira 3,8 m atrás); LEMBRANÇA dourada x = 3000 (3 montes, pedras, lenha, fogo);
      CAMPO x = 0, z ≈ 28–31 (caminho de terra, arbusto seco com a folha, varal com a túnica).
- [x] Regras próprias K17–K23 em p_audit176.js; R20 (regra 61) de p_audit.js ganhou o alvo-objeto declarado (_luzAlvo: o pico do monte em "quando tu desce").

- [x] (construtor 2) juntaDe: `ora` declarado com o gesto já começado (kg ≥ 0,5, como oraK de 137/139/148); antes a X2 acusava am1 (19) e a1 (21) por 7–12 quadros de mãos juntas. Nos mesmos quadros sem ora só a X2 acusava (aud_30_b): nada de X, linha do meio ou regra 197 escondido. Caso novo juntas7 (falha) / juntas6 (limite).
- [x] (construtor 2) 19 pecou: grupoR 7,05→6,85 m (d5 ficava a 5,0% da borda direita no fim, no limiar).
- [x] (construtor 2) testes: pares falha/limite novos para K17a (topo), K17b (frente), K18b (pedra na borda), K19b (origem), K20b (altura da túnica), K20c (cor da túnica), K21a (folha na borda), K23 (nuvem na borda e acima da cabeça).
- [x] (construtor 2) NUV176 com material próprio (branco-azulado, emissivo 0,6): com o nuvMat da base o lado de sombra saía bege-acinzentado (199,192,178) e o med acusava céu cinza na faixa 25% em 59,20–59,43 s.
- [x] main.js md5 e0ac3584fd4dc48079c92d9580a1d0a5: audit.mjs 1/30 → 28 planos, 0 erros (scratch aud_30_e.txt); testes.sh → 120 casos, 0 "NÃO FALHOU", 26 limites exatos ok (testes_e.txt).
- [x] render (1992 quadros, 66,40 s, vídeo md5 9d29ac9c76070035ff190c7d7a68c501); decode ffmpeg completo sem erro; med181 (cópia ajustada: céu a cada 3 s até o fim) OK, brilho máx 158,8, maior variação 28,6 em 0,5 s (40,07–40,50, corte 17→18); dips []; ceu: 0 faixas/0 linhas cinza.
- [x] folhas: scratch folha_3s.jpg (23), folha_cortes.jpg (56: início e fim de cada plano), folha_verbos.jpg (28: o instante do verbo de cada plano).
- [ ] teste do estranho OLHANDO as folhas: o construtor 2 não pôde abrir imagens (regra: nada de arquivo na máquina local) — falta alguém olhar.

## Rodada 2 (construtor 3) · correção dos bloqueantes da revisão r1 (~/.cache/videos-biblia-chat/rev181/r1/PARECER.md)
- Cópia de tudo antes de mexer: ~/.cache/videos-biblia-chat/v181/r2/antes/. Scratch da rodada: ~/.cache/videos-biblia-chat/v181/r2/.
- [x] B1 folha 23: sem `contorno(FOLHA176)` (o casco virava placa preta no verso); o giro de lado limitado a ±0,6 rad (nunca de perfil/lâmina). Regra nova K24 (tinta dentro da folha ≤ 5%) com casos folhaContorno (falha), folhaTinta5 (limite) e folhaTinta5mais1 (falha).
- [x] B2 beiral: closes de Isaías 07 (12→9 ⇒ 5→2), 14 (9→6 ⇒ −5→−2) e 20 (10→8 ⇒ 5→3): a casa fica toda fora. Regra nova K25 (peça solta no céu nas bordas > 100 px) com beiralVolta (falha), bordaPeca100 (limite) e bordaPeca101 (falha).
- [x] B3 luz 15/16: cone branco-azulado (estreito no alto, largo no pico), sem o clarão achatado no pico, a frente para no pico, o monte do meio clareia (emissivo branco), riscos de luz descendo dentro do cone; faíscas branco-azuladas; pedras meio enterradas até rolar.
- [x] B4 expressões: 28 súplica fT (falaN) de 64,1 a 65,6 e serenoN depois de 65,9; 03 Cana 'falaTriste' de 5,70 a 7,35 com mãos em concha subindo com o rosto.
- [x] B5 d5: túnica verde-oliva, barba e cabelo grisalhos (cinza escuro); am1 túnica ferrugem (sem o azul de Isaías).
- [x] B6 vento 22: p.vento no toon2 (barra da túnica soprada, ponta do véu de Cana esvoaçando), corpos inclinados (lean 7·rajada), poeira em rajada atrás deles, folhas secas voando baixo.
- [x] não bloqueantes: am1 no 19 com ORA_B (V); prendedores no varal; contraluz176 mais baixo no 28; câmera do 22 1° de lado (quina de casa na borda).
- [ ] audit 1/30, testes, render, decode, med/dips/ceu, folhas e teste do estranho.

### Rodada 2 (construtor 4) · a cadeia sobre o main.js final
- [x] montar.py regerou b26d9188… igual. audit 1/30 (r2/aud_30_r2a.txt): 28 planos, 1 ✗ = PARTIDA de cana 30% (< 33%) no 22 (o fim 0,24 m antes da r2 encurtou a partida).
- [x] 22: cana anda MAIS que am1 (começa 0,85 m à direita dele e termina 1,05 m): 1,30 m ≈ 35%; borda direita no fim em 0,86 NDC (7%). audit 1/30 (aud_30_r2b): 0 ✗.
- [x] testes (testes_r2b.txt): 2 "NÃO FALHOU": luzAlvoFora e juntas7.
  - luzAlvoFora acusou um BURACO: na r2 o `CILS.push(CIL176); …position.set` ficou DEPOIS do `//` do comentário da linha do cone (p_pos176.js) → o CIL176 saiu de CILS:
    R20/regra 61 e as checagens de coluna desligadas, e o reset por quadro (CILS.forEach(set(0))) não o apagava (regras 112/198). Corrigido (linha própria).
  - juntas7: am1 no 19 agora usa juntaB (mãos BAIXAS em V, fora da X2, que só conta as duas mãos erguidas). O par juntas7/juntas6 foi para a1 no 21 (ainda juntaDe),
    e um caso novo semOraB (am1 SEM ora no 19 inteiro não pode acusar nada: o ora não isenta).

- [x] (construtor 4, depois do registro acima; reconstituído pelo construtor 5 a partir de r2/ed7…ed11.py, antes_ed7…antes_ed11 e render_r2b…f.txt)
  - ed7 (bloqueante 3): morros oliva com faixas suaves (o cone marrom listrado lia vulcão/cupinzeiro); a frente da luz chega ao pico; riscos param 2 m acima do pico e
    saem do 16; brilho do fogo baixo e achatado ("sol se pondo" no 17); contraluz176 do 28 em 'b'; vento do 22 lean 7→10. Render r2b (1992 q, 119 s).
  - ed8: monte sem emissivo (desbotava para cinza); coluna quase reta 2,4→2,9 m, miolo 0,04; faíscas redondas saindo da encosta de cima; render r2c (76 s).
  - ed9: câmera do 16 recua (z +9,0, olhar em y 3,0: pico a ~70% da altura); render r2d (45 s).
  - ed10: emissiveMap em degradê no quarto de cima do monte do meio (0,6·o, de 34,2 a 34,7 s); plano 15 sem os riscos (liam "faíscas subindo"); render r2e (58 s).
  - ed11: montes mais baixos e largos (7,4×11,0 m; PICO y 13→11), faixas .18→.08, pedras com DodecahedronGeometry detalhe 1 (liam "dado") e menos enterradas
    (0,3→0,15 r); depois, à mão, os montes de lado para [-5,2,−46, 4,4, 7,4] e [5,4, −45, 4,6, 7,8]. main.js fc04afb65b385b9286bc374abe03f1c2, render r2f (22/12 00:18, 143 s,
    mp4 1c315e4e474e68ef91633e2b28a730af, 66,40 s).
  - teste do estranho r2f (olhar_f_z3_luz1516, olhar_f_z3_luz_pico_zoom): AINDA "coluna que sai do pico = vulcão/erupção/laser", "holofote que termina no ar", ponto branco no
    alto do q1 "sol", pedras semitransparentes/"fantasmas" (q5–6), "bolas grudadas" no monte, cume branco "neve". Bloqueante 3 continua aberto.
  - a cadeia (audit/testes/med/dips/ceu) NÃO foi rodada sobre o fc04afb6… (as de r2c são do main.js anterior).

## Rodada 2 (construtor 5) · bloqueante 3 pela decisão do orquestrador (nuvens com rasgo no quadro, luz larga que envolve o monte, povo no sopé, pedras opacas)
- [ ] 15/16 refeitos; [ ] audit; [ ] testes; [ ] render; [ ] decode/med/dips/ceu; [ ] folhas e teste do estranho.

## Rodada 2 (construtor 6) · bloqueante 3 REFEITO pela decisão do orquestrador (a luz vem das NUVENS e envolve o monte; povo no sopé; pedras opacas)
- Cópia de tudo antes: ~/.cache/videos-biblia-chat/v181/r2/antes_c6/. Scratch: r2/ed12/ (ed12.py = edições das partes; blocoA3.js pedras/tremor; blocoA4.js luz/poça/nuvens; audK.js + testK.js + ed13.py = regras K26–K28 e casos). Stills avulsos: node ~/.cache/videos-biblia-chat/v181/tools/quadro.mjs historias/176-isaias63-pai <saida> t1 t2…; ASCII: tools/ver.mjs; o estranho: r2/olhar_g.sh <png> <nome> [extra].
- [x] partes: montes 18 m mais longe (z −58, PICO z −58); coluna = Lathe (2 m de raio de 24 m para cima, 5,5 m no pico, 9 m no chão; ponta y 50 m fora do quadro; frente desce de 46 m ao chão); dois BANCOS DE NUVEM (NUVL_L/NUVL_R, y 20–26 m) que se abrem em 33,62–34,02 s: a luz sai do rasgo; poça de luz no chão (POCA176, elipse 9×24 centrada em z −26, chega à frente do povo); montes clareiam por inteiro e de leve (emissiveMap em degradê, sem ponta branca no cume);
  povo = anc1 e d3 (POVO176, z −12,6, 2,3 m um do outro, lenha entre eles em (MMX, −14)): serenoN, rosto erguido, mãos em concha, no _foco, _alt 0,25, e em CITA [33.55–38.84]; câmera 15 (MMX, 1.4, −4.8) → (MMX, 9.8, −58); câmera 16 mais baixa (y 0,5);
  pedras: blocos irregulares OPACOS cinza-pardo, escondidos DENTRO do monte até o tremor, depois rolam; poeira só depois de parar e ATRÁS delas; tremor 0,30 m; faíscas nascem no rasgo (y 25 m) e descem pela luz até a lenha (tamanho acompanha a distância, rastro curto).
- [x] regras novas: K26 (nuvens inteiras ≥ 2% das bordas; coluna cabe no rasgo), K27 (a poça alcança o pé de cada cartão), K28 (pedra opaca e sem poeira na frente) com casos rasgoFora/rasgoLimite, rasgoBorda199/200, pocaLonge/pocaLimite, pedra999/1000, pedraFantasma, pedraPoeira/pedraPoeiraLimite (em testes.sh).
- [ ] audit 1/30 (r2/aud_30_c6a.txt); [ ] testes; [ ] ajustes pela leitura do estranho (claude -p estava no LIMITE DE USO até 4h: r2/olhar_g.sh); [ ] render; [ ] decode/med/dips/ceu; [ ] folhas e estranho.

## Bloqueantes abertos (rodada 2)
- nenhum confirmado ainda: falta a cadeia completa e o teste do estranho.

## Falta (rodada 1, histórico)
- olhar as folhas (teste do estranho) e a revisão independente.

## Bloqueantes
- nenhum por enquanto.

## Rodada 2 (construtor 7) · a cadeia + ajuste da luz pelo estranho
- Cópia antes: r2/antes_c7/. montar.py regerou e0dd039b… ; audit 1/30 (aud_30_c7a): 1 ✗ = LUZ DIVINA sobre a cabeça de d3 (35,50–35,67 s): corrigido d3 inclina para FORA (lean +3; anc1 −3) em povoLuz.
- Estranho (olhar_g_c7_*, c7b, c7c, c7d): a luz lia "holofote/raio celestial" e como alternativa "vulcão" (feixe com brilho colado ao pico, 'degrau' onde a coluna estreita virava cone, montes lavados, poça cobrindo a base das pedras da lenha = 'fantasma').
  Mudanças (p_pos176.js): shader da coluna sem o pow(N·V,2) (smoothstep 0–0,55: corpo uniforme, borda suave, nada de miolo brilhante no eixo do pico) e sem brilho acima de 26–34 m; perfil do raio suave (smoothstep 9→2 m em 0–24 m, 10 pontos no Lathe: sem o ombro);
  emissiveMap dos montes quase uniforme (a8→80) e 0,5; poça em y 0,04 com polygonOffset −1 (não cobre a base das pedras), opacidade 1,0. Câmeras 15/16 ficaram as de antes (testada câmera mais alta: o povo saía com cabeça abaixo de 60%).
  Testes que NÃO ajudaram e foram descartados: ergue 2,4 + cabeca ±5 no povo (o estranho continua lendo olhar para a frente), deslocar a coluna 9 m para a frente.
- audit 1/30 (aud_30_c7d): 28 planos, 0 ✗ (main.js 8559b259…).

## Rodada 2 (construtor 8) · cadeia final
- Cópia antes: r2/antes_c8/. testes.sh c7a tinha 2 "NÃO FALHOU": (1) desce1499: bissecção da câmera em -12..12 não alcançava 14,99% com a câmera nova do 15 → faixa -40..40 (harness, limite 15% da regra K17 intacto); (2) pedraPoeiraLimite: a fumaça de teste (tam 3,0) cobria também a pedra 3 → no limite usa tam 0,4 (a regra K28 não mudou). montar.py → main.js md5 b1f897354dc35896815cd745eee8454d (só os ganchos de teste mudaram).
- audit 1/30 (r2/aud_30_c8a.txt): 28 planos, 0 ✗. testes (r2/testes_c8a.txt): 138 casos, 0 NÃO FALHOU, 34 limites exatos "não acusa".
- render c8 (r2/render_c8.txt): mp4 md5 216f020e2b7c4a86389140b437c0434d, 66,40 s. decode ffmpeg 0 bytes de erro; med (med_c8.txt): brilho máx 167,3, maior variação 27,2 em 0,5 s (40,07–40,50); dips []; ceu 0 faixas/0 linhas cinza.
- folhas: r2/folhas_h/ (cada3s_1-2, cortes_1-5, verbos_1-4, z1..z7). pronto.sh etapa auditoria marcada (ele tentou um push e foi recusado: não fui eu). FALTA: estranho (claude -p em LIMITE até 5:30 da manhã) nos stills 15/16 (r2/c8/q/q*.png e z*.png → olhar_g_c8_*) e nas folhas; marcar etapas render e conferencias.
- (c8, fim) estranho (olhar_g_c8_*.txt em r2/, stills r2/c8/q/{q,z}34.50 35.60 36.40 37.50; folhas r2/folhas_h/ → olhar_g_c8_f_*.txt): luz dos planos 15/16 lida nas 8 leituras como feixe/holofote/luz celestial descendo do céu por entre as nuvens sobre o monte, sem sol/disco; "vulcão" só como leitura alternativa (6 de 8), "laser" 0, abdução 2. O povo NÃO é lido olhando para cima (olham para a frente, "ninguém reage"). Pedras no ar em 35.60 leem "flutuando / pedras congeladas, sugere apedrejamento" (1 leitura). Folha 23, B2, B4, B5, B6 resolvidos. Possível: halo residual atrás de Isaías em ~60,2 s (plano 26) lido "auréola ou sol baixo" (1 leitura). Etapas auditoria, render e conferencias marcadas. Render md5 216f020e2b7c4a86389140b437c0434d, 66,40 s. NÃO fiz commit nem push.

## Rodada 3 (construtor 9) · bloqueantes da rev r2 (luz 15/16 sem tocar o povo/lenha; halo no fim do 26)
- [x] Cópia antes: ~/.cache/videos-biblia-chat/v181/r3/antes/ (main.js b1f89735…, partes/, tools/, toon2.js). Scratch: ~/.cache/videos-biblia-chat/v181/r3/.
- Plano: coluna pousa no chão À FRENTE do monte, sobre o povo e a lenha (monte atrás só treme); poça local com chão fora mais escuro; faíscas descem na coluna até a lenha; povo de 3/4 de costas olhando a luz; contraluz do 26 apaga antes de 59,6 s.
- [x] (c9) edições: r3/ed_a.py … ed_e.py (+ correções de comentário à mão). p_pos176: coluna CIL176 pousa na LENHA (LUZ176_C = [MMX, −14], raio 0,85→0,55 m, base esmaece em 0,25 m, frente desce de 10 m em 33,95–34,60); poça LOCAL (POCA176 centro z −13,6, 2,0×2,4 m, creme, plana até 62%); monte emissivo 0,14; rasgo das nuvens abre +1,9 m de cada lado; faíscas DOURADO-ALARANJADAS ('q' tingido), 12, do alto da coluna (y 6,2) até a lenha; chamas ×1,3; 26: nuvem já grande (0,62) entra de lado (NUV176_ENTRA 1,15 m), luz some até 59,52 s.
  p_render: povo de PERFIL virando para a luz em 34,42 (viraP = vira164 dos dois lados), cabeça inclinada 22° para cima, boca \"o\" (toon2 perfil164 oo/p.perfilO); 25 sem sorriso (am1 falaCalmo, cana serenoN); 26: os brilhos da chamada de posicionamento luzNoGrupo(…, 1) apagados (eram o halo 59,6–60,2).
  p_audit176: K26(b) medida na ALTURA DA TELA das nuvens (rasgoY176/rasgoM176); K27b CONTRASTE da poça nos pixels (≥ 40, pé + 0,4 m vs. uma largura de cartão fora da poça), casos pocaGrande (falha), pocaContraste3999 (falha), pocaContraste40 (limite) nos planos 15 e 16; TESTE pocaMede só imprime. p_teste: luzDentro Y0 4; rasgo usa rasgoM176.
  medida (pocaMede, main.js 8be60c73…): 15 anc1 dentro 237,6 fora 165,9 (c 71,8); 16 c 44,3 (antes da poça maior).

## Rodada 3 (construtor 10) · termina a r3 do c9 (cadeia + correções do que a audit acusou)
- Conferido: main.js do c9 = 56436603a8d2590dafffde6b744955b9, reproduzido pelo montar.py (igual). aud_30_a.txt (do c9, desse main.js) tinha ✗ em 15 (COR DO ROSTO anc1/d3 na virada 34,00–34,23; VIRA SECO d3 gira −0,99), 16 (banco direito a 1,73% da borda, K26; poça c 34,6/31,9 < 40, K27b) e 26 (nuvem entrando −9,9% fora da borda, K23/K25). Estranho olhar_s_b_*: povo olha a luz (ok); poça ok no 15, \"listra de borda a borda\" no 16; monte claro atrás da luz lido \"gelo/redoma de vidro\"; pedras \"bolotas flutuando\"; abdução como 2ª leitura; 59,9 sem halo.
- Cópia antes: r3/c10/main_c9.js, r3/c10/partes_c9/, r3/c10/toon2_c9.js. Edições: r3/c10/ed_a.py, ed_b.py, ed_c.py.
  - toon2: virada animada também para a ESQUERDA (gira < 0: orelhas espelhadas; antes a orelha saía para fora da cabeça de d3).
  - HARNESS (declarado): K8 \"vira de perfil seca\" mede o giro NO SENTIDO do perfil (gira × sinal do perfil; virar para o lado errado agora acusa); COR DO ROSTO: amostra da bochecha CONTÍNUA na virada (105→120, v −130→−100; nos extremos igual à de antes; antes saltava para 40 no 1º quadro com gira > 0 e caía fora da pele) e espelhada para gira < 0. Casos novos: tingeVira (falha), viraEsq089 (falha), viraLadoErrado (falha), viraEsq090 (limite).
  - p_pos176: poça plana até 80% do raio, 1,7 m em x (era 2,0); montes sem emissivo; pedras encostadas (afastamento 0,55 → 0,2 r); banco direito do rasgo no 16 com abertura 1,7 (param. ab); 26: NUV176_ENTRA 1,15 → 0,5 (a nuvem começa inteira no quadro).
  - ed_d.py (HARNESS, declarado): testes.sh pocaGrande espera \"contraste no pé de\" (a poça da r2 passa da câmera: a K27b acusa \"não dá para medir\", as duas mensagens da K27b têm esse trecho); nao pocaLimite procura 'POÇA DE LUZ não alcança' (a mensagem da K27a; com o pé na borda a K27b acusa com razão e o grep antigo pegava as duas); p_teste luzAlvoFora/Limite escondem anc1/d3 nos DOIS casos (com a coluna na lenha, 1,03 meia-largura caía sobre d3: o caso não exercia o ramo do alvo da R20).
- main.js FINAL c10: 2969c43d51c455704cd35112f3fcc3b4 (montar.py). audit 1/30 (r3/c10/aud_30_c.txt): 28 planos, 0 ✗, \"OK\". testes (r3/c10/testes_c.txt): 148 linhas, 0 NÃO FALHOU, 37 limites \"ok (não acusa)\".
- render (r3/c10/render_c10.txt): mp4 video/v181/…_cartoon.mp4 md5 d27f0b15cbb1d38b583edbe09b3c94ff (out/video.mp4 3443b25c…), 1992 quadros, 66,40 s, 1080×1920 30/1. decode ffmpeg 0 bytes de erro. med181 (med_c10.txt): brilho máx 170,1 em 37,70; maior variação 27,2 em 0,5 s (40,07–40,50, corte 17→18); \"OK: brilho e céu\". dips []. ceu: 1992/1992, 0 faixas/0 linhas cinza.
- MEDIDO NO MP4 (mede_r_c10.txt, mede26_c10.txt; scripts r3/c10/mede_r.mjs e mede26.mjs): poça (pé + 0,4 m vs. uma largura de cartão fora, caixa 13×13): 15 anc1 242,2/166,3 c 75,9 · d3 c 76,1; 16 anc1 214,0/166,3 c 47,7 · d3 c 46,9 (constante de 34,8 a 38,8). Fim do 26 (59,80–60,23) mp4 − o MESMO quadro sem luz (_semBrilho): Δ média 0,36–0,42, maior bloco 90×96 ≤ 1,09.
- folhas: r3/c10/folhas/ (planos_01…28, cortes_1-5, cada3s_1-2, indice.txt); stills do mp4 r3/c10/qr/. Estranho (claude -p) BLOQUEADO até 10:30 (limite de 5 h da conta): olhar_c_1_* deram só a mensagem de limite.
- ESTRANHO (10:31+, depois do limite; r3/c10/olhar_c_r_*.txt nos stills do mp4 qr/, olhar_planos_*/cortes_*/cada3s_2.txt nas folhas):
  - OK: 26 fim (59,90 e 60,20) "não há luz nenhuma… só uma nuvem", sem halo/aura (2 leituras + planos_25 + corte 26); povo de perfil olhando PARA CIMA, boca aberta, "espanto/admiração, não medo" em 35,30–38,40 (mas "corpo rígido, reação fraca"); poça lida como "elipse/poça de luz sob os pés" (no 16 ainda "vai até as bordas"); 1ª leitura sempre "luz do céu, boa"; 25 sem sorriso aberto (jovem "sorrisinho leve").
  - FALHA (bloqueante 1, não corrigido): (b) faíscas lidas como "bolinhas/discos de luz, reflexo de lente", não faíscas; o fogo "vem de baixo, fogueira comum" (37,30, 37,60, 38,40, planos_16); (e) as pedras do monte aparecem como "dois pedregulhos/tufos brancos suspensos acima da lenha" (35,30) e "caroços brancos"; o MONTE atrás da coluna lido "montanha de gelo / redoma / cúpula de vidro / fantasma" em todas as leituras de 15–16 (não é o emissivo: zerei e continuou; é a base da coluna, 0,85 m a ~8 m da câmera, cobrindo ~77% da largura do monte na tela); abdução como 2ª leitura em todas; vulcão "leve" em 1 (38,40). 34,10/34,60: ainda olham para a frente (a virada termina em 34,42 e o rosto sobe até 34,9).
  - NÃO fiz a rodada de ajuste: o estranho só voltou às 10:31 e não havia tempo para refazer a cadeia inteira (audit + testes + render + medidas + estranho) dentro das 2 h. Sugestão para o próximo: base da coluna estreita (≤ 0,45 m) ou a coluna num ponto da tela fora do monte; faíscas grandes, saturadas, com rastro, chegando ao TOPO da lenha e a chama nascendo ali (não na base); pedras do monte escondidas no 16 ou fora da faixa da coluna.
- Etapas: auditoria e render marcadas (pronto.sh fez commits "andamento da série" sozinho); conferencias marcada no fim. NÃO fiz commit nem push manual.

## Decisão do orquestrador para o construtor 11 (rodada 3, antes do revisor)
- O estranho do c10 ainda reprova o bloqueante 1. Antes de chamar o revisor: (1) base da coluna ≤ 0,45 m ou fora da frente do monte na tela (o monte não pode ler vidro/redoma); (2) faíscas grandes, saturadas, com rastro, chegando ao TOPO da lenha, e a chama nasce ali em 37,52; (3) pedras do 16 fora da faixa da coluna (nada de pedra suspensa); (4) a virada do povo começa já em "desce" (34,00). Uma rodada de ajuste, depois a cadeia completa sobre o main.js final e o estranho nos planos 15–16. Nada de afrouxar.

## Rodada 3 (construtor 11) · ajuste de leitura 15–16 (decisão do orquestrador)
- [x] Cópia antes: ~/.cache/videos-biblia-chat/v181/r3/c11/antes/ (main.js 2969c43d…, partes/, toon2.js). Scratch: r3/c11/.
- [x] ed_a.py (r3/c11/ed_a.py): (1) raioLuz176 0,85→0,42 m no chão (0,36 m de 7 m para cima); (2) faíscas num pool próprio 'f' (mistura NORMAL, miolo amarelo/borda laranja), 0,30 m, rastro de 7 pontos, descem DENTRO da coluna de 6,6 m até o TOPO da lenha (T0 36,64 "aparecer", V 0,70: 1ª chega 37,34), estalo no topo; chama nasce no topo (FOGO176.y 0,72→0,30 conforme cresce), rampa 0,30 s (≥ 10% em "fogo" 37,52, K19c); (3) PED_DEF: as 4 pedras nos montes LATERAIS, lado de fora; (4) virada do povo 33,86→34,28 (perfil), rosto sobe 34,00–34,50.
- HARNESS (declarado): partes/testes.sh fogoAntes / nao fogoNaHora: janela 36,9–37,1 → 37,2–37,45 (só acompanha a nova chegada da 1ª faísca, 37,34; os casos e o limite K19 iguais).
- main.js após ed_a: 9c6793325293120c98d4769c2f0e7511.
- [x] Estranho rodada 1 (stills s1/, olhar_k_s1_*.txt, script r3/c11/olhar_k.sh = olhar_r.sh do revisor + perguntas de monte/pedras/faíscas): povo vira para a luz e olha para cima (34,6+), boca em "o"; 34,10 ainda sem luz no quadro; o PICO atrás da coluna seguia "esbranquiçado/translúcido, vidro/redoma"; faíscas "bolas de fogo em fila, colar de contas", descendo pela luz; pedras com as cabeças.
  Causa achada (sonda): com a câmera a 0,9 m, o único pedaço do monte visível acima/entre as cabeças era o pico, quase todo dentro da faixa da coluna; as pedras ou caíam na faixa da coluna ou atrás das cabeças.
- [x] ed_b.py + ed_c.py + ed_d.py: câmera do 15 camAt([MMX, 2.3, −4.0], [MMX, 2.07, −61], 42) (cabeças abaixo do pé dos montes, a 59% de cima; o povo com alt 0,26 igual); nuvens do 15 5,9 m mais baixas e 15% mais juntas (K26); montes laterais 9,6/10 m; pedras na encosta de FORA dos laterais, param a 1,2 m (pedra 0 desce 16,1% da altura, K29); coluna creme + VÉU de mistura normal (0,72) no miolo; rastro contínuo de 10 pontos; frente da luz 33,80–34,45. (Uma correção à mão: um // cortava a linha do 15; virou /* */.)
- main.js após ed_d: 79a5b07ef5e06daa605fb13c0f7e305d (sonda 33,7–37,6: 0 erros no 15 e no 16).
- [x] Estranho rodada 2 (stills s2/, olhar_k_s2_*.txt): 15 o monte lê "morro de grama/tenda" (35,30: "não parece gelo, vidro nem redoma"; 35,70: "um ar de vidro fosco, redoma ou gelo não"); 16 ainda "desbotado/translúcido onde a coluna passa"; pedras na silhueta dos laterais "soltas"; faíscas "bolas de fogo/cometas caindo, fogo do céu", rastro "colar de contas"; povo de perfil olhando para cima, espanto (34,60+).
- [x] ed_e.py: pedras na FACE dos laterais (a 0,32–0,5); faíscas 0,22 m com rastro liso de 16 pontos; véu 0,85 e só acima de 0,9–2,2 m (não cobre a lenha).
- main.js FINAL c11: efa83257477922cf5cd2f2d0603133b7. audit (node audit.mjs historias/176-isaias63-pai, passo padrão 1/30; r3/c11/aud_f.txt): 28 planos, 0 ✗, "OK". (Obs.: passar "1/30" como argumento dá NaN no audit.mjs: o passo padrão já é 1/30.)
- [x] (main.js efa83257…) testes (r3/c11/testes_f.txt): 148 casos, 0 NÃO FALHOU, limites ok. render (render_c11.txt) mp4 035d2bf3…, 1992 quadros 66,40 s; decode 0 bytes; med_c11: máx 163,0, maior variação 29,2 em 0,5 s (33,20–33,53, corte 14→15), OK; dips []; ceu 0/0 cinza; poça mp4 15: 76,2/76,6; 16: 47,2/47,3.
  Estranho no mp4 (qr/, olhar_k_r_*.txt): 34,10 "olham para a frente/câmera, não reagem" (a meio giro) ✗; 34,60–38,40 de perfil olhando para cima, espanto; o monte "morro de grama/tenda, não gelo/vidro/redoma" em 34,60/35,30/37,40/37,60, mas "ar de vidro/véu" onde a coluna passa em 35,70/36,80/38,40; pedras dos laterais "coladas na borda do contorno, meio soltas" (35,30/35,70); faíscas "gotas/bolas de fogo caindo pela coluna, fogo do céu" (36,80/37,40/37,60), 2ª leitura "meteoros"; 38,40 "fogueira comum".
- [x] ed_f.py: virada 33,64→34,06 (perfil), pedras 0/1 a 0,15 rad, y0 8,0/7,8, r 0,7; PED_PARA 0,6 (pedra 0 desce 16% da altura). main.js c8bf186d3901a6c041b503b74779cf98 → refazendo a cadeia (aud_g, testes_g, render).
- [x] (main.js c8bf186d…) audit (r3/c11/aud_g.txt): 28 planos, 0 ✗, "OK". render (render_c11b.txt): mp4 video/v181/…_cartoon.mp4 b5bc06d1b0a39bb6241c251ae3000cd0 (out/video.mp4 e25bb909…), 1992 quadros, 66,40 s, 1080×1920 30/1. decode 0 bytes; med_c11b: máx 162,9 em 35,53; maior variação 29,4 em 0,5 s (33,03–33,53, atravessa o corte 14→15; c10: 27,2 em 40,07–40,50), "OK"; dips []; ceu 1992/1992, 0 faixas/0 linhas cinza. Poça no mp4 (mede_r_c11b.txt): 15 anc1 242,4/166,3 c 76,1 · d3 c 76,6; 16 anc1 213,9/166,3 c 47,6 · d3 c 47,3 (constante 34,8–38,8).
- testes_g (c8bf186d): 2 NÃO FALHOU (viraEsq089, viraLadoErrado): a janela 34,2–34,5 não pega mais o quadro antes do perfil (agora 34,03). HARNESS (declarado): partes/testes.sh viraEsq089, viraLadoErrado e nao viraEsq090: janela 34,2–34,5 → 33,9–34,2 (o caso e o limite K8 iguais, só acompanham o novo instante da troca). Rodando testes_h.
- Estranho no mp4 b5bc06d1 (qr2/, olhar_k_r2_*.txt): 34,10 "de perfil, olhando um para o outro; ninguém olha para a câmera" (não olham a luz ainda); 34,60–38,40 de perfil olhando para cima, espanto; monte "morro de grama/terra, não gelo/vidro" (34,60, 35,30, 35,70), "meio translúcido onde o feixe passa", "pirâmide de vidro/holograma" só dentro do feixe (36,80, 37,40, 38,40); pedras dos laterais "apoiadas, um pouco coladas, não soltas no ar" (34,10/34,60) / "podem ser lidas como rolando ou flutuando" (35,30/35,70); faíscas "gotas de fogo/cometas caindo de dentro do feixe, fogo do céu" (36,80/37,40/37,60), 2ª "meteoros"; 38,40 "fogueira comum com uma língua subindo para o feixe"; 59,90/60,20 sem luz, sem halo.
- [x] Fim do 26 no mp4 b5bc06d1 (r3/c11/mede26_c11b.txt, mede26.mjs … 59.80 60.27): Δ média 0,36–0,42, maior bloco 90×96 ≤ 1,09 (≤ 5).
- [x] Folhas (r3/c11/folhas/, indice.txt) e estranho nas folhas (olhar_planos_13/16/25, olhar_cortes_3, olhar_cada3s_1/2): P15 34,00 "começam a virar a cabeça para a lenha"; 35,27 feixe sobre a lenha, clarão oval até os pés, de perfil olhando para cima, "pedras do monte… como se rolassem"; P16 37,53 "gotas de fogo descem dentro da coluna, a lenha começa a pegar fogo"; corte 16 (38,83) "morro ainda translúcido"; P26 59,53/60,20 sem luz.

## Revisor r3 (independente): APROVADO
- main.js c8bf186d…, mp4 b5bc06d1… conferidos. decode 0 bytes; audit 0 ✗; testes 149 linhas, 0 NÃO FALHOU, 37 limites ok; med 162,9 / 29,4 (limite 30), dips [], ceu 0/0. Harness: só acréscimos e janelas declaradas, nada afrouxado. Planos 15/16 (poça, faíscas até a lenha, povo olhando para cima, pedras na encosta) e fim do 26 (sem halo) OK no estranho. Parecer: ~/.cache/videos-biblia-chat/v181/r3/revisao_r3.md (não bloqueantes: pico translúcido no 16, sorriso em "escondeu" no 26, 29,4/30 no corte 14→15).
