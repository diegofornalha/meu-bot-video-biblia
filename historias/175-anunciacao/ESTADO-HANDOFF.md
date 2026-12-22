# v180 — Lucas 1,26-38 (a anunciação do anjo Gabriel a Maria) — história 175-anunciacao
- Áudio: audio/batepapo/176_anunciacao-anjo-maria.mp3 (64,16 s; DUR = 64,96 com o respiro de 0,8 s); tempos do _timestamps.json.
- Base: 170-proverbios31 APROVADA (v172, commit f5249ba): partes/base170.js = cópia fiel do main.js dela (md5 c2009ef1f43d743b73e6623fc9d59eb4).
  O anjo: a figura aprovada de 089/092/145 (cartão de luz branco, contorno dourado, sem orelhas, sem halo) + asas de pena (mkAsa/asas, de 145).
- Scratch: ~/.cache/videos-biblia-chat/v180/
## Feito
- [x] pasta, base170.js, toon2.js, vendor, index.html, dips/ceu/sheet/fotos copiados; etapa "construindo" marcada.
- [x] partes: p_head.js, keys.js (gerar_keys.py, 122 palavras), p_pos175.js, p_render175.js (19 planos), p_audit175.js (Q1–Q8), p_teste175.js, montar.py, testes.sh.
- [x] audit 1/30: 0 erros (scratch v180/aud_30.txt), main.js md5 c7e9264e776775b4cb975891d0a5c7a1.
- [x] testes.sh: 49 linhas, 0 NÃO FALHOU, 12 contraprovas passam (v180/testes.txt). (partida curta não tem caso: o audit-teste.mjs do motor não tem a checagem de PARTIDA.)
- [x] render (v180/render.txt): exit 0, 1949 quadros, vídeo 64,966667 s / áudio 64,96 s; main.js do render = c7e9264e776775b4cb975891d0a5c7a1 (o mesmo do audit e dos testes).
  Vídeo: video/v180/176_anunciacao-anjo-maria_cartoon.mp4 (md5 90851b96348f2b9e6753bc29d7d89b6b).
- [x] decode: 0 erros. med (video-biblia/tools/med.mjs, vai até o fim do vídeo): brilho máx 166,5; maior variação em 0,5 s = 28,6 (51,90, o anjo erguendo as palmas no 15); OK.
  med175.mjs (cópia ajustada da med172, instantes no meio dos 19 planos): mesma variação 28,6; as "faixas cinza" dela são só candidatas (paredes/chão da sala, sem céu).
  dips: [] (nenhum quadro isolado escuro). ceu.mjs: 0 faixas cinza.
- [x] folha: v180/folha_contato.png (1 quadro a cada 2 s) e v180/folha_chaves.jpg (30 instantes-chave); sonda v180/tools/sonda.mjs (quem está no quadro, x e altura).
  O construtor NÃO conseguiu ver as imagens (sem ferramenta de imagem para arquivos do Mac): o teste do estranho foi feito por medidas (sonda + contraste da luz: +36 a +40
  de luminância ao lado dos ombros no 08/17, +52 acima de Maria na coluna do 13). O REVISOR precisa olhar a folha.
## Falta
- revisão (olhar a folha de contato e o vídeo).

## Rodada 1 (correção dos bloqueantes do orquestrador) — concluída pelo construtor, aguardando revisão
Bloqueantes: (1) regra 42, contraluz do 08/17 só +36 a +40 sobre o fundo; (2) planos abertos da sala (04, 05, 10, 12, 13, 18, 19) com Maria e o anjo ~1/5 da altura e Isabel do 14 sem ler idosa/grávida; (3) cadeia inteira sobre o main.js final.
Backup da rodada 0: ~/.cache/videos-biblia-chat/v180/bak_r0 (main_c7e9264e.js + partes).
- [x] (construtor anterior) p_pos175: Maria em KX+1,95 (fora de baixo da janela), anjo 0,55 m mais ao fundo; contraluz CLZ_O 0,32/0,18 → 0,52/0,30.
- [x] (construtor anterior) p_render175: 04 dois grandes (_alt 0,35); 05, 10, 13a = o ANJO de perto (_alt 0,40); 13 dividido em 13a (anjo) + 13b (Maria grande com a coluna, _alt 0,30); 18 anjo de perto (_alt 0,40); 19 Maria de perto (_alt 0,40); 07 mais perto.
- [x] (construtor anterior) Isabel com rugas (044) e barriga de grávida (p.barriga de 019).
- [x] (construtor anterior) Q9 na AUDIT (regra 42): luminância COM − SEM brilhos ao lado dos ombros ≥ 40 nos closes com a luz cheia; casos q9_0422 (acusa 39,9) / q9_0423 (passa).
- [x] r1: o caso q1_0998 (contraprova da Q1) acusava: a busca do teste não refazia o giro do cartão para a câmera (feito no fim do render); corrigido em p_teste175.js (agora q1_0998 passa, q1_1002 acusa x 1,002). A mensagem da Q1 passou a dizer onde está a ponta.
- [x] r1: Q9 medida (sonda9) no main.js atual: 08 +94,7 a +95,0; 09 +94,9; 11 +94,8; 17 +96,7 a +97,0; 19 +95,2 a +95,8.
- [x] r1: a Q9 guarda os pontos medidos (r.q9px, r.q9s) para conferir a MESMA medida no MP4 (tools/q9pts.mjs + tools/q9mp4.py).
- [x] montar.py → main.js 8c421186f6daac63abfa42e68f513892 (o mesmo do audit, dos testes e do render).
- [x] audit 1/30 (v180/aud_r1.txt): 0 erros.
- [x] testes.sh (v180/testes_r1.txt): 51 casos, 0 "NÃO FALHOU", as 13 contraprovas passam (q1_0998 agora passa; q9_0422 acusa +39,9, q9_0423 passa).
- [x] render (v180/render_r1.txt): exit 0, 1949 quadros, vídeo 64,966667 s / áudio 64,96 s → video/v180/176_anunciacao-anjo-maria_cartoon.mp4 (md5 0bf68e852e88a8f8c450e88aaccaaa91).
- [x] decode 0 erros; med (video-biblia/tools/med.mjs) brilho máx 170,6 (21,43), maior variação 0,5 s = 24,8; med175 igual (170,5 / 24,8); dips []; ceu 0 faixas cinza.
- [x] Q9 no MP4 (v180/q9mp4_r1.txt, MP4 − página sem brilhos nos mesmos quadrados): 08 +95,0 a +95,3; 09 +95,1; 11 +94,9 a +95,2; 17 +97,0 a +97,2; 19 +95,7 a +96,1.
  Antes/depois no próprio MP4: 08 (20,00 → 22,00) +87,4; 17 (57,00 → 59,00) +96,6.
- [x] alturas por plano: v180/sonda_r1.txt (e aud_r1.txt 1º/últ.).
- [x] folhas: v180/folha_contato_r1.png (1 quadro a cada 2 s, 11x3) e v180/folha_chaves_r1.jpg (30 instantes-chave).
## Falta
- revisão (olhar a folha e o vídeo: o construtor não vê imagens; Isabel idosa/grávida e o tamanho do contraluz só se confirmam olhando).

## Rodada 2 (revisor r1: REPROVADO; bloqueantes 1–3 + decisões 4–7 do orquestrador) — concluída pelo construtor, aguardando revisão
Backup antes da r2: ~/.cache/videos-biblia-chat/v180/bak_r2pre (main_8c421186.js, toon2.js, partes, ESTADO). Ferramentas novas: v180/tools_r2/ (luz.mjs, cam.mjs,
arestas.mjs, maos.mjs, difpag.mjs + pico.py, blocos.mjs, linhas225*.mjs; difs.mjs/topo*.mjs copiados do revisor).
- [x] (1) plano 10: braços SOLTO → GRANDE → (direto) ALTO → SOLTO, sempre pela mão (reta). No MP4, quadro 917 (30,567): bloco 35,3 → 1,3.
  AUDIT nova Q10 (p_audit175.js, checaSalto175, chamada depois da checaCor): entre dois quadros SEGUIDOS do MESMO plano, mão > 80 px do cartão (o limite da
  POSE salta no corte), cabeça > 3°, olhos (abertura 1 − palp; FECHA = 0) > 0,5 = ERRO. Casos (testes.sh): q10m_801 acusa / q10m_799 passa; q10c_301 / q10c_299;
  q10o_51 / q10o_49; os defeitos reais do r1 acusam (q10bug: 152 px em 30,57; q10isabel: 6° em 48,97; q10rev: olhos 1 → 0 em 52,83).
  A Q10 achou mais 2 gestos herdados rápidos (mão ao peito de Maria no 02 e no 06: 94,1 / 80,2 / 80,6 px num quadro): agora 0,40 s (02: 3,12–3,52; 06: 13,92–14,32).
  Os casos de duração bracoT4/3 e maoMeio7/6 põem a pose ruim desde o 1º quadro de uma janela com EXATAMENTE N quadros (o teletransporte disparava a Q10 na contraprova).
- [x] (2) plano 14: Isabel com a 'ternura' o plano inteiro (nenhuma troca de expressão) e a cabeça −6° animada em 0,3 s (48,30–48,60), sem volta.
  MP4: quadro 1469 (48,967) bloco 42,2 → 1,5; quadro 1493 (49,767) 43,2 → 0,7.
- [x] (3) regra 87: câmeras do 08 (−21°, 2,8 → 2,75 m), 17 (−22 → −20°) e 19 (−22 → −20°) pela ESQUERDA de Maria: a janela fora do quadro nos três (v180/janela_r2.txt);
  quina da sala e portinhola a ≥ 3,2% do contorno da cabeça (regra 109). MP4 17 (q1749/q1797): região x 150–600, y 0–240 média 172/175, 0% ≥ 225 (r1: 241).
- [x] (4) plano 12: alegre → 'perplexo' em 37,18 (vão entre "praquilo" e "e"); a pergunta com fala(39,2–40,95, 'falaPerplexo', 'perplexo') (de 133 rev 1).
- [x] (5) plano 16: 'ternura' + p.palp (pálpebras animadas, toon2 palpebras(): descem 52,75–53,05, sobem 53,60–53,90). MP4 52,833: bloco 30,6 → 10,9 (rampa 5,7/9,9/
  10,9/15,5/17,6); 53,900: 30,1 → 9,5. RECURSO NOVO de desenho (regra 191): o construtor não vê imagens — o revisor precisa olhar o 16 quadro a quadro.
- [x] (6) contraluz175: dois brilhos BAIXOS e largos (v 760: 2,4 × 2,6 m, 0,60; v 880: 3,2 × 2,2 m, 0,35). Página (tools_r2/luz.mjs): acima da cabeça +0,0 de luminância
  (r1: +31 no 08) e 0% ≥ 225 no anel em volta do alto da cabeça (r1: 36% no 08, 31% no 17, 45–49% nas visões); lados do tronco +95,6 a +102,5. Os ≥ 225 de fora do cartão
  acima do meio da cabeça ficam ao LADO do rosto, na altura dos olhos/queixo (08: 623 amostras 2×2 em y 720–840; 17: 3–10; 19: 0–5), nunca acima do topo.
  Q9 (regra 42) no MP4: 08 +103,7/+103,8; 09 +96,7; 11 +96,5; 17 +99,0/+99,1; 19 +96,6 (v180/q9mp4_r2.txt). Caso refeito: q9_0371 acusa +39,9 / q9_0372 passa (+40,05).
- [x] (7) a sala da VISÃO (memoriaSala, planos 09 e 11) teve a luz mudada no r1 (hi 1,95 → 2,2; ki 1,4 → 1,6) para casar o brilho com a sala de verdade nos cortes
  (regras 15/111); continua assim no r2.
- [x] montar.py → main.js 29130dcf56f1140a87dd802f7db9727a (o mesmo do audit, dos testes e do render).
- [x] audit 1/30 (v180/aud_r2.txt): 0 erros. testes.sh (v180/testes_r2.txt): 60 casos, 0 "NÃO FALHOU", 16 contraprovas passam, 0 ACUSOU.
- [x] render (v180/render_r2.txt): exit 0, 1949 quadros, vídeo 64,966667 s / áudio 64,96 s → video/v180/176_anunciacao-anjo-maria_cartoon.mp4
  (md5 fbd4e847a018bb0f340f2fc1b6924c7d).
- [x] decode 0 erros; med (video-biblia/tools/med.mjs) brilho máx 167,6 (46,17), maior variação 0,5 s = 24,5; med175 167,5 / 24,5; dips []; ceu 0 faixas cinza.
- [x] diferença quadro a quadro do vídeo inteiro (difs do revisor, v180/difs_r2.txt): os 5 saltos do r1 sumiram. Sobram: 3,167 (bloco 10,4, começo do gesto da mão
  ao peito no 02), 13,967 (bloco 49,6 med 13,7: o giro do antebraço do gesto() aprovado no 06, movimento de 4–5 quadros: 13,7/49,6/34,3/25,7/23,9) e os picos
  PERIÓDICOS da boca que fala (12: 39,2–40,8; 17: 55,6–59,9), iguais aos do r1.
- [x] folhas: v180/folha_contato_r2.png (1 quadro a cada 2 s, 11×3) e v180/folha_chaves_r2.jpg (30 quadros: folha_chaves_r2_quadros.txt).
## Falta
- revisão (o construtor não vê imagens: as pálpebras do 16, Isabel no 14, a luz baixa do 08/17/19 e o fundo novo da câmera pela esquerda só se confirmam olhando).

## Rodada 2b (ponto que o construtor da r2 admitiu: a janela clara no 13b) — concluída pelo construtor, aguardando revisão
Backup antes da r2b: ~/.cache/videos-biblia-chat/v180/bak_r2b (main_29130dcf.js, partes, toon2.js, ESTADO, vídeo fbd4e847). Ferramentas: v180/tools_r2b/.
- [ ] (1) 13b: tirar a janela clara do quadro enquanto a coluna desce (regra 87), coluna ≥ 15% da borda (41), poça nos pés (Q8), regra 109, 13a→13b sem jump cut.
- [ ] (2) todos os planos com luz divina (04, 08, 09, 11, 13b, 17, 18, 19): medir a janela no quadro; checagem de AUDIT com caso que falha e contraprova.
- [x] partes mudadas: p_render175 (câmeras 04 −14°, 13b −24 → −22° 4,7 → 4,55 m 12°, 18 3°), p_pos175 (colunaMaria: eixo na linha da câmera; luzAnjo registra _luzAnjo175),
  montar.py (zera _luzAnjo175), p_audit175 (Q11), p_teste175 + testes.sh (q11_0998 / q11_1002 / q11r2 / q11r2_04 / q11r2_18). Antes (main 29130dcf, v180/janela_antes_r2b.txt):
  04 vidro NA TELA x −190..165 (luz do anjo acesa); 13b NA TELA x −216..240 y até 301 (coluna acesa); 18 NA TELA x −305..64 (luz do anjo); 08/09/11/17/19 fora.
- [x] casos Q11 (t11.sh): q11_0998 acusa (x −0,998), q11_1002 passa, q11r2/q11r2_04/q11r2_18 acusam (os enquadramentos do r2); luz101/099 e q8_101/099 continuam.
- [x] 04: com a câmera pela esquerda a quina da sala caía na cabeça do anjo (AUDIT regra 109, 46 quadros em −14°/14°): câmera −12°/18° e GA0 KX + 3,15 → 3,0 (o anjo surge 0,15 m mais perto dela; anda 0,25 m em "entra").
- [x] janela por plano depois (v180/janela_depois_r2b.txt, main ac35e284): 04 vidro termina em x −50; 08 −233..−241; 09/11 à DIREITA, começa em x ≥ 1158; 13b −74..−50; 17 −160..−195; 18 −64; 19 −175..−204: FORA em todos os planos com luz.
  13b: coluna (bordas, na profundidade dela) a 26,5% → 17,7% da borda (r2: 19,0% → 9,7%); Maria 51–53% (r2: 56–58%).
- [x] main.js ac35e284749d03e2fb6329aefd05ef90: audit 1/30 (v180/aud_r2b.txt) 0 erros; testes.sh (v180/testes_r2b.txt) 65 casos, 0 NÃO FALHOU, 17 contraprovas passam, 0 ACUSOU.
- [x] render (v180/render_r2b.txt): exit 0, 1949 quadros, vídeo 64,966667 s / áudio 64,96 s, main.js ac35e284 antes e depois → video/v180/176_anunciacao-anjo-maria_cartoon.mp4
  (md5 2886cd6ab29375d5b21639ad0f1362e6).
- [x] conferências sobre o MP4 2886cd6a (main.js ac35e284; etapa "conferencias" marcada), scratch v180/*_r2b.txt:
  decode 0 erros; med (video-biblia/tools/med.mjs) brilho máx 167,5 (21,43), maior variação 0,5 s = 24,2 (41,13) OK; med175 igual (167,5 / 24,2); dips []; ceu 0 faixas cinza (azul menor max-min 72,0; dourado 65,6).
  difs_r2b vs difs_r2: mesmos 3 grupos de picos (3,167 bloco 10,4; 13,967 bloco 49,6; boca 39,2–40,8 e 55,6–59,9 com 14–16): NENHUM pico novo. Cortes iguais, exceto 7,000 (38,3 → 37,4), 9,467 (34,7 → 34,0),
  42,967 (41,0 → 42,0: 13a→13b), 46,533 (51,5 → 52,2), 60,067 (59,4 → 57,3), 61,667 (60,5 → 58,8): todos 18–64, nenhum quadro isolado.
- [x] Q9 no MP4 (v180/q9mp4_r2b.txt, MP4 − página sem brilhos, limite 40): 08 +103,7 a +103,8; 09 +96,6/+96,7; 11 +96,4 a +96,7; 17 +98,6 a +99,1; 19 +96,5/+96,7 (r2: 103,7 / 96,7 / 96,5 / 99,0 / 96,6).
  Plano 19: só 2 quadros têm medida (Q9 inativa em 1900 e 1940). 08 q627 também inativo.
- [x] janela no MP4 (v180/janela_mp4_r2b.txt, tools_r2b/janmp4.py): em 04, 08, 09, 11, 13b, 17, 18, 19 a faixa da tela onde o vidro está/estava tem 0,0% de amostras ≥ 225 em todos os quadros medidos.
  Contraprova: o MESMO script no MP4 do r2 (bak_r2b/video_fbd4e847.mp4): 04 região do vidro 94,1%, 13b 98,0%, 18 72,3% ≥ 225 (agora 0,0%).
  Nos outros planos o vidro nunca esteve na tela (jan.mjs: 08/17/19 à esquerda, 09/11 à direita), e a borda continua 0,0%.
- [x] alturas (v180/sonda_r2b.txt, aud_r2b.txt 1º/últ.): 04 Maria 41% / Gabriel 39% (mín. 35); 13b Maria 51 → 53% (mín. 30; r2 56–58%); 18 Gabriel 54–55% (mín. 40); os demais iguais ao r2 (08 80–81%, 17 72–75%, 19 76–80%).
  13b: coluna a 26,5 / 26,1 / 25,7 / 17,7% da borda (43,6 / 44,5 / 45,5 / 46,5 s; mín. 17,7 ≥ 15); poça visível e os pés dentro da elipse (e = 0,048 → 0,036 raios; limite 1) (v180/poca_r2b.txt).
- [x] folhas: v180/folha_contato_r2b.png (1 quadro a cada 2 s, 11×3, 2970×1440) e v180/folha_chaves_r2b.jpg (66 quadros: os 30 chaves do r2 + o último quadro de cada plano e o 1º do seguinte, 10 colunas; lista em folha_chaves_r2b_quadros.txt).
  O construtor NÃO vê imagens: o revisor precisa olhar o 04 (câmera −12°), o 13a→13b (corte), o 13b (a coluna a 17,7% da borda) e o 18.
## Falta
- revisão.

## Rodada 3 (revisor r2b: REPROVADO; bloqueantes 1–4: salto das mangas no 12, trocas de expressão num quadro, varredura iso, AUDIT) — concluída pelo construtor, aguardando revisão
Backups: v180/bak_r3pre (antes da r3: main ac35e284, vídeo 2886cd6a) e v180/bak_r3mid (o que o 1º construtor da r3 deixou: main d478f0db). Ferramentas: v180/tools_r3/.
- [x] estado conferido (2º construtor): vídeo atual = r2b (md5 2886cd6ab29375d5b21639ad0f1362e6, 21/12 21:27); main.js d478f0db65e5c00294a8779deda4928d (não renderizado);
  o 1º construtor fez: retaSuave175 no 12 (razao_depois_r3.txt: 12 maria (cotovelo − mão) 37,7 → 8,3 px), Q10 + cotovelo (Q10_COT 15) e mão 80 → 75 px, casos q10k_151/149, q10cot12, q10m_751/749;
  testes_r3.txt INCOMPLETO (8 linhas). FALTAVA o bloqueante 2: o expTroca175 dele só repetia o defeito (perplexo → falaPerplexo → falaAlegre → alegre, 1 quadro cada: expr_r3.txt).
- [x] blocos isolados da r2b medidos quadro a quadro (tools_r3/blk.mjs no MP4 2886cd6a) e a pose na página (tools_r3/probe.js):
  q219 7,300 (04) = troca alegre → perplexo num quadro (bloco 4,2 → 43,1 → 2,9); q576 19,200 (07) perplexo → alegre num quadro (0,2 → 42,9 → 0,1);
  q1116 37,200 (12) alegre → perplexo (2,4 → 85,0 → 0,6); q1296 43,200 (13b) perplexo → alegre (bloco 9,12: 50,1 / viz 9,1); q1126 37,533 (12) cotovelo troca de ramo (0,3 → 69,3 → 0,7).
  q419 13,967 (06) e q585 19,500 (07) = a mão do gesto() ao peito saindo / chegando no SOLTO (página: mão 5 / 50 / 72 / 58 px por quadro em 418–421; 68 / 67 / 29 / 0 em 583–586):
  movimento de 4 quadros, o bloco só acusa onde a mão entra/sai dele. q1135 37,833 (12): as palmas da pergunta chegando (12 / 10 / 5 / 1 px). q1039 34,633 (11): bloco 5,1 na borda direita, poses paradas (efeito de luz, a conferir).
  q1668 55,600 e os demais de 39,2–40,97 / 55,6–59,9: a boca da fala (periódicos, 4 quadros).
- [x] (bloqueante 2) toon2.js (md5 4238193d → bf9545bb): faceMix175 + p.rosto = { a, b, k }: a troca 'alegre' ↔ 'perplexo' ANIMADA com os traços das duas expressões (pupila 13×19 → 11×18,
  brilho do olho some, sobrancelha ey−38 → ey−40, a boca do sorriso FECHA até a linha reta: cantos ±34 → ±16, fundo my+42 → my−2, língua encolhe); k = 0/1 = face(a)/face(b) exatos.
  p_pos175: rostoTroca175(t, a, b, A, B) (k = ease) no lugar do expTroca175/PONTE_E175 (a ponte de quadros de fala era o próprio defeito). p_render175: 04 7,10–7,50 (com o giro da
  cabeça), 07 19,10–19,50 (com a mão que desce), 12 36,85–37,25 (com o giro, ko; antes de "e" 37,24), 13b 43,10–43,60 (com o rosto que se ergue, kl). Página (v180/rosto_r3.txt):
  12–14 quadros por troca, maior passo de k por quadro 0,124 (antes: 1 num quadro).
- [x] (bloqueante 1) mantido o retaSuave175 do 1º construtor; página (v180/braco12_r3.txt): o cotovelo anda 4 / 15 / 24 / 16 / 3 px por quadro em 1127–1131 e a mão 2 / 6 / 23 / 37 / 17 … até 1136 (r2b: cotovelo 41,3 px num quadro em 1126, mão 3,6).
- [x] (bloqueante 4) AUDIT Q12 (p_audit175 checaRosto175, dentro da checaSalto175; montar.py: _pose.rosto e fala() registra a janela ativa em _falaAtiva175): expressão que muda num quadro
  sem p.rosto = ERRO, exceto o par da FALA com o cartão em _falam e o quadro da boca de fala DENTRO da janela de fala(); com p.rosto, passo > 0,5 por quadro = ERRO (o critério dos olhos da Q10).
  Casos (tools_r3/t12.sh, v180/t12_r3.txt): q12k_51 acusa (0,51) / q12k_49 passa; q12s_sem acusa (boca de fala fora da fala) / q12s_com passa; os defeitos reais do r2b q12r2b04 (7,30),
  q12r2b07 (19,20), q12r2b12 (37,20), q12r2b13 (43,23) e a ponte do 1º construtor da r3 q12ponte (19,12) ACUSAM. Q10 cotovelo (do 1º construtor) mantida: q10k_151/149, q10cot12.
- [x] main.js c761e7b205d9c195cbc12745ab98d370 (montar.py). Rodando: audit 1/30 → v180/aud_r3.txt; testes.sh → v180/testes_r3.txt (os do 1º construtor viraram aud_r3mid/testes_r3mid).
- [x] 1ª passada da cadeia (main c761e7b2, guardada em v180/r3a/): audit 1/30 0 erros; render 38ff2300 (exit 0, 1949 quadros); decode 0; med 167,5 / 24,2; dips []; ceu 0 faixas cinza;
  iso do revisor: SUMIRAM q219, q576, q1116, q1126, q1296; mas surgiu q1129 37,633 (as mangas da pergunta: 39,9 / viz 10,9, o giro do antebraço do retaSuave175 em 3 quadros);
  testes.sh (sobre c761e7b2): 77 linhas com 2 falhas herdadas do 1º construtor: quadril1 (contraprova) ACUSOU pela Q10 cotovelo (teletransporte do caso: 65,4 px) e q10k_151 NÃO FALHOU
  (o caso usava o anjo do 15, cujo braço solto não é o SOLTO_O: a mistura só chegava a 2,3 px).
- [x] correções: retaSuave175 = as JUNTAS de A até a pose final do reta(A, B, 1) com peso sm(k) (página, tools_r3/var12.js: antebraço 0,04/0,14/0,26/0,36/0,38/0,32/0,20/0,09 rad
  por quadro, cotovelo ≤ 7 px/quadro, mão ≤ 33 px/quadro; a pose final é a mesma); quadril2/quadril1 com a pose ruim desde o 1º quadro de janelas de 2 / 1 quadros (como bracoT/maoMeio do r2);
  q10k_* refeito na Maria do 06 parada no SOLTO_O (13,4–13,75) indo para a pose do defeito real: q10k_151 acusa (cotovelo 18,1, mão 3,0: 15,1) / q10k_149 passa; quadril2 acusa / quadril1 passa;
  q10cot12 acusa (41,3 / 3,6: 37,7) (v180/tools_r3/tq.sh).
- [x] cadeia final sobre main.js 29dfe41052ee7b2b6d97d16be24b6488 (toon2 bf9545bbec1b3fe35bcdab7f0d03f8f0), o mesmo md5 no audit, nos testes, antes e depois do render:
  - audit 1/30 (v180/aud_r3.txt): 0 ✗, 20 planos, exit 0.
  - testes.sh (v180/testes_r3.txt): 77 casos = 57 acusam (0 "NÃO FALHOU") + 20 contraprovas passam (0 "ACUSOU"). Novos/refeitos: q12k_51/49, q12s_sem/com, q12r2b04/07/12/13, q12ponte,
    q10k_151/149 (Maria do 06), quadril2/1 (janelas de 2/1 quadros), q10cot12, q10m_751/749.
  - render (v180/render_r3.txt): exit 0, 1949 quadros, vídeo 64,966667 s / áudio 64,96 s → video/v180/176_anunciacao-anjo-maria_cartoon.mp4 md5 b5b97812f6d7a6cbe270449cc2be847e.
  - decode 0 erros; med (video-biblia/tools/med.mjs) brilho máx 167,5 (21,43), maior variação 0,5 s = 24,2 (41,57) OK; med175 167,5 / 24,1; dips []; ceu 0 faixas cinza (azul 72,0; dourado 65,6).
  - difs do revisor (v180/difs_r3.txt): os mesmos PICOS do r2b (3,167 bloco 10,4; 13,967 49,6; a boca da fala 39,2–40,97 e 55,6–59,9) + 40,967 (q1229, o último fechar de boca da
    fala, 40,95); cortes iguais (só 36,500 59,7 → 59,6).
  - iso do revisor (v180/iso_r3.txt; r2b em rev180/r2/iso.txt): fora da boca da fala sobram SÓ q419 13,967 e q585 19,500 (o gesto() ao peito saindo/chegando: 4 quadros de mão).
    SUMIRAM q219 (04), q576 (07), q1116 (12), q1126 (12, mangas) e q1296 (13b). iso2: + q1039 34,633 (bloco 5,1: as faixas da MOLDURA da visão nas bordas
    esquerda/direita mudam −4/+5 de luminância num quadro, de alto a baixo; poses paradas; igual no r2b; não é pose nem expressão).
  - blocos no MP4 novo (v180/blk_r3.txt, tools_r3/blk.mjs): 04 bloco(5,14) 1,1/4,0/6,6/6,4/8,1/7,8/7,7/6,7/5,7/4,6/3,1 (r2b: 43,1 num quadro); 07 0,8/1,8/3,1/4,2/5,1/5,9/6,9/6,5/6,7/4,8
    (r2b 42,9); 12 bloco(9,16) 11,8/13,2/14,3/14,3/13,0/10,3/7,5/5,6/3,0 (r2b 85,0); 13b bloco(9,12) 1,1/2,5/3,8/4,9/5,7/6,1/6,4/5,7 (r2b 50,1); 12 mangas bloco(13,22)
    4,3/14,1/27,9/39,4/29,9/20,5/11,0 (r2b 69,3 num quadro).
  - Q9 no MP4 (v180/q9mp4_r3.txt, limite 40): 08 +103,7/+103,8; 09 +96,6/+96,7; 11 +96,4 a +96,7; 17 +98,6 a +99,1; 19 +96,5/+96,7 (iguais ao r2b; 627, 1900, 1940 inativos).
  - janela no MP4 (v180/janela_mp4_r3.txt, tools_r2b/janmp4.py): 42/42 quadros com 0,0% ≥ 225 na região A (vidro do r2) e na borda B, nos 8 planos com luz.
  - folhas: v180/folha_contato_r3.png (1 quadro a cada 2 s, 11×3, 2970×1440) e v180/folha_chaves_r3.jpg (90 quadros, 10 colunas, 2160×3456: os 66 da r2b + as 4 trocas de
    expressão e o gesto da pergunta; lista em folha_chaves_r3_quadros.txt). O construtor NÃO vê imagens: conferiu a boca do 12 em caracteres no MP4 (tools_r3/ascii.py:
    o sorriso fecha aos poucos até a linha em 1105–1118). O REVISOR precisa olhar as trocas (04 7,1–7,5; 07 19,1–19,5; 12 36,85–37,25; 13b 43,1–43,6) a 30 fps.
## Falta
- revisão (recurso novo de desenho faceMix175: regra 191 pede olhar quadro a quadro; o gesto() ao peito do 02/06/07 continua rápido, ver iso q419/q585).
