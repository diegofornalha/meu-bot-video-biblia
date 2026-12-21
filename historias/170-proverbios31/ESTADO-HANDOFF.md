# v172 — RODADA 3 (revisão r2: REPROVADO, 1 bloqueante — ~/.cache/videos-biblia-chat/rev172/r2/VEREDITO.md) — PRONTA PARA REVISÃO (3º construtor)
- Scratch r3: ~/.cache/videos-biblia-chat/v172/r2/r3/ (cadeia nova); partes antes desta rodada em r2/bak_r2a/ (main md5 25e609386d82959e996b43bcf21a6f8f); scripts r2/ed/e6–e10.py; busca r2/tools/busca21.mjs, buscaG.mjs.
- [x] B1 r2 (21: flor cortada pela borda esquerda em 53,37–53,80): câmera do 21 do lado DIREITO dela (C21: yaw 6→8, 3,2 m, alvo MK −0,13); murcha FLOR_ANG 0,9 com o eixo
  inclinado FLOR_FI 1,1 (a cabeça cai para a esquerda E para a frente). Busca: vaso+flor x0 ≥ −0,793 (≥ 10% da borda), haste ≥ 107 px do tronco desde o 1º quadro, ela inteira.
- [x] P8 nova (AUDIT): OBJETO DO VERBO a < 5% da borda (lista OBJ_VERBO170) + testes p8_49 (acusa) / p8_51 (passa).
- [x] 24: o cesto erguido (objeto de "faz") saía 3,5% pela borda direita (achado nesta rodada pela P8): câmera C24 (alvo +0,1, 3,4 → 3,3 m): ≥ 8,2%.
- [x] não bloqueantes: a) haste fora do tronco desde 51,97; b) 22 sem vaso/roca/fuso/copinho (só fatias nos cantos); c) 24 e 15 com o caminho da mão por fora
  (24 ≤ 13 px, aflito ≤ 4 px); d) roca 0,43 m à esquerda (era 0,37): lã ≥ 3,3% em 06 e 3,6% em 09; e) mão no peito v 470 NÃO mudou (a AUDIT herdada de 090,
  regras 82/183, exige ≥ 2/3 do cinto ao queixo = v ≤ 490; 490–520 a reprovaria).
- main.js md5 c2009ef1f43d743b73e6623fc9d59eb4 (o mesmo no audit, nos testes e no render); vídeo md5 e1aca001e9014caf0bc1c5f184f43159.
- [x] audit 1/30 OK, 0 ✗ (r3/aud_30.txt)  [x] audit 0,0333333333 OK, 0 ✗ (r3/aud_0333.txt)  [x] testes: 64 casos, 0 NÃO FALHOU, 15 contraprovas passam (r3/testes.txt)
  [x] render exit 0, 1879 quadros, vídeo 62,666667 / áudio 62,64  [x] decode 0 erros  [x] med: maior variação 19,0 em 0,5 s (55,60, o contraluz do 22); dips []; céu 0 faixas cinza
  [x] folha r3/folha_contato.jpg (80), r3/folha_grandes.jpg (21), r3/closes/; sondas a 1/30 em r3/sondas/ (borda.js, margem.js, arm, la, haste): 0 ✗
- Sondas: objeto do verbo ≥ 6,7% da borda (20 roca) — 21 flor 10,3%, 24 cesto 7,5%; P6 máx. 31 px (17, 23, 25); lã ≥ 3,3% em todos os planos (06), closes ≥ 7,9%;
  haste: 0 pontos no tronco em todos os planos. borda.js ainda marca CORTADO (cenário, não objeto do verbo): roca no 11 (36/101 quadros), roca e vaso no 14–16, roca no 17.
- PRONTO PARA A REVISÃO r3.

---- (abaixo: o handoff da rodada 2) ----
# v172 — RODADA 2 (correção dos 6 bloqueantes da revisão r1) — PRONTA PARA REVISÃO (3º construtor r2 conferiu)
- Scratch: ~/.cache/videos-biblia-chat/v172/r2/ (bak_r1/ = partes de r1; main r1 md5 6fd6edefd3bcb7e99b344904503789a4; tools/ sondas; ed/ scripts de edição).
- O 1º construtor r2 JÁ alterou (diff conferido contra bak_r1): montar.py (BANQ 0,8 m de largura, MECHA no reset), p_pos.js (roca 0,56 m à esquerda, fardo menor
  0,0019, MECHA de lã, copinho a 0,36 m, vaso na ponta esquerda e flor murcha para fora, L23/ME25/LV25 novos, palmas mais abertas), p_render.js (10/11 novos: fardo
  ao lado, desfiar a mecha; 13 yaw; 22 câmera 1,75 m; 23/24 na estrada; 25 roda de 6; gb→reta), p_audit.js (P4 10%, P6 braço cruza o tronco, P7 lã na cabeça).
  Nada disso afrouxa (P4 subiu; P6/P7 são novas). Audit passo 0,1 depois disso (aud_b.txt): 510 quadros com problema (02, 10, 11, 13–16, 21, 22, 24, 25).
- [x] 1 (10 uma mão, fardo ao lado; P6 nova; 14/15/16/24 com braço esticado)  [x] 2 (11: pousa o fardo, puxa a mecha em 3 puxões, 182 px)  [x] 3 (23 na estrada)
  [x] 4 (22: sem fio, câmera de r1, haste murcha para fora)  [x] 5 (roca 1,0 m, 0,37 m à esquerda: lã a ≥ 5,6% da cabeça nos closes)  [x] 6 (25: 6 pessoas, ela 26,8%)
  [x] não bloqueantes: 01→02 (02 mais fechado), 15→16 (aflito à direita; ela à esquerda em 14–17), viúva 'alegre', pão longe do fuso (mão esquerda no peito 14–16), P4 10%
  [x] audit 1/30 (r2/aud_30.txt, OK)  [x] audit 0,0333333333 (r2/aud_0333.txt, OK)  [x] testes (r2/testes_b.txt: 62 casos, 0 NÃO FALHOU, 14 contraprovas passam)
  [x] render 16:22 (exit 0, 1879 quadros, vídeo 62,67 / áudio 62,64)  [x] 3º construtor: main.js (16:06:40, md5 25e609386d82959e996b43bcf21a6f8f) mais velho que audit/testes/render: nada a refazer
  [x] decode (0 erros)  [x] med/dips/ceu (r2/fin/; *_final.txt da história atualizados; os de r1 em r2/fin/r1_finais/)  [x] folha + estranho (r2/fin/folha_contato.jpg, r2/fin/folha/, r2/fin/grandes/, r2/fin/closes/, r2/fin/sondas/, r2/fin/sonda.txt)
- 3º construtor r2: sondas no main.js final (r2/fin/sondas/): cotovelo para dentro do ombro máx. 35 px (24, mulher) — 10: ≤12, 11: ≤0, 13: ≤20, 20: ≤14 (limite 43);
  lã x cabeça nos closes: 12 5,6% · 13 5,7% · 20 5,8% · 22 10,5% (limite 3%); haste no 22: 0 pontos no tronco, ponta fora do quadro; 23: vaso, roca e fio fora (null);
  25: 7 cartões visíveis (ela + 6), 4 palmas para cima a v 545 (acima da cintura) e 2 mãos no peito. Nada contraria um bloqueante: nenhuma correção nova, cadeia não refeita.
- PRONTO PARA A REVISÃO r2. Vídeo md5 add830e9b136457eec44a6cf7c631af0.
- Mudanças do 2º construtor r2 (scripts em r2/ed/): fio só no 12/13/20/21; 22 câmera de r1; 02 mais perto (LE.a1 −0,55); 10 câmera 18° k 1,08; 11 ccFit + fardo
  a 0,75 m + mecha puxada até o lado direito dela; 12 a 4,0 m; 13 a 3,1 m; copinho 0,33 m; 14/15 espelhados (aflito à direita, pão na mão direita, mão esquerda no
  peito); 16/17 alça no braço esticado; 21 yaw −18 a 2,9 m; 23–25 alça em (425,682); 25 roda de 6 em 3 fileiras (busca25.mjs), câmera 27°; roca 1,0 m (PXR 0,0014)
  a 0,37 m e pega 238; copinho + fuso + vaso desde o 05 (regra 181); 08 yaw −6 (lã longe da cabeça); ccFit com envelope opcional (só o 25 usa); P6/P7 com testes.

---- (abaixo: o handoff da rodada 1) ----
# 170 · Provérbios 31 (v172) — ESTADO / HANDOFF

- Áudio: audio/batepapo/168_livro-dos-proverbios-31-10-13-19-20-30-31.mp3 (61,84 s; DUR = 62,64 com o respiro de 0,8 s)
- Base: 121-marta-maria-lc10 (aprovada). partes/base121.js = cópia fiel do main.js da 121 (md5 932f6fc16f0ff5f3c4af834a78759b42).
- Montagem: `python3 partes/montar.py` → main.js (cabeçalho p_head, keys.js, p_pos.js, p_render.js, p_audit.js, p_teste.js).
- Trabalho temporário: scratchpad/v172/ (fotos, saídas de auditoria).
- Ferramentas de ajuste: partes/sonda170.mjs (quem está na tela + caixas), partes/ev170.mjs (avalia uma expressão na página), partes/fotos.sh (stills + folha).

## Andamento
- [x] keys.js (gerar_keys.py, 115 palavras)
- [x] montar.py + partes p_* (25 planos, cortes no montar.py)
- [x] AUDIT própria [170] P1–P5 (p_audit.js) com caso que falha + contraprova no limite (p_teste.js / partes/testes.sh)
- [x] audit.mjs passo 1/30: 0 erros (auditoria_final.txt)
- [x] render (render_final.txt), decode (decode_final.txt), testes 58 casos, 0 NÃO FALHOU, 0 contraprova acusou (testes_final.txt), med172/dips/ceu (*_final.txt)
- main.js final md5 6fd6edefd3bcb7e99b344904503789a4; vídeo video/v172/168_livro-dos-proverbios-31-10-13-19-20-30-31_cartoon.mp4
- [x] folha de contato + teste do estranho (scratchpad/v172/f6, f7, f8)

## Decisões que um revisor pode questionar
- V1 de 122 (enquadramento contra o v97) desligada: CAM122_P vazio (os planos são todos novos, não há v97 para comparar).
- O banco de pedra de 081 virou um BAÚ de madeira na sala (só aparece no 23/24).
- Mãos: com o braço de 240 px, segurar algo de dois lados na altura da cintura abre o cotovelo (regras 4/197). Por isso: cesto e panela baixos (braços quase retos),
  pano e chumaço de lã à frente das coxas, fardo de lã largo (0,73 m), cesto pela ALÇA no 16/24/25, fuso erguido à altura do ombro.
- 08 "não falta ganho": ela MOSTRA a panela cheia (não pousa mais).
- 23 "é louvada": só o marido louva (Pv 31,28), não as vizinhas.
- 25: a mulher na frente, a roda atrás (4 pessoas): palmas abertas (os de barba) e mão no peito (as mulheres) — "reconhece" sem estender a mão para perto dela.
- 10: no 1º instante depois de "pega" (25,84–26,1) o fardo ainda está atrás do corpo dela, na mesa; aparece à frente a partir de ~26,15.
