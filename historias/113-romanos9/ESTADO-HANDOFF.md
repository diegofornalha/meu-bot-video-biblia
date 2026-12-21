# v114 (113-romanos9): estado (20/12, r7 do construtor) — PRONTO PARA REVISÃO

## main.js e mp4
- main.js FINAL md5 `cd6787f97245d3794e6a22bd874fe13e` (21:43:10); mp4 `video/v114/110_carta-de-sao-paulo-aos-romanos-9-1-5_cartoon.mp4` (21:44:47, md5 3e087f85d2a75b815fe2cc818aeb1022) renderizado SOBRE esse main.js.
- Cadeia inteira sobre ele: audit 1/30 = 0 erros ("OK: nenhum nomeado cortado..."); testes.sh 99 casos, 0 "NÃO FALHOU"; render rc 0 (60,0 s v/a); decode 0 erros; med (cópia med60) var 0,5 s máx 28,2 @30,93, brilho máx 155; dips []; ceu: faixas cinza 0, linhas cinza 0; neutro.mjs do revisor r6: 13 e 21 não aparecem mais (só 6.07–8.10, 27.90–31.37, 32.60–35.87, 43.10–45.93, os mesmos já aceitos na r6).
- Cortes: 12→13 Δ −14,3; 13→14 Δ −26,9 (era −28,5); 20→21 Δ 20,1; 21→22 Δ −16,9.
- Logs em `revisoes/logs_r7/` (folha_contato.jpg, seqA.jpg = entrada 13/21, seqB.jpg = recolher do 21).

## O que mudou na r7 (bloqueante da r6: emenda neutra no topo dos feixes)
O código deixado na r6 NÃO resolvia: stills mostraram ponta do feixe neutra (36,4 s: 19% da largura, 147,148,146) e, no 21, a borda dura do desenrolar (51,7 s: linha neutra em 100% da largura). Corrigido em `partes/p_pos.js`/`p_render.js`:
1. Feixes ABREM pela LARGURA (escala x ∝ o), com comprimento sempre inteiro: a ponta fica sempre atrás da muralha, nunca esmaece sobre o azul. Cor do feixe agora na textura (material branco), mesma cor dourada.
2. Luz do alto: o degradê inteiro DESCE de fora do quadro (sem recorte repeat/offset): primeiro a cauda azul-gelo, depois o claro, depois o dourado.
3. 21 recolher: feixes fecham 55,0–55,35 e a luz do alto sobe 55,3–55,75 (junto dava "topo do quadro cinza" na média do topo).
4. AUDIT nova R15b (`p_audit.js`): com glória acesa, trecho horizontal CONTÍNUO de neutros (max−min<25, 60<lum<230) > 2% da largura no alto (0–30%) = ERRO. Confirmado que pega o código antigo (36,37: 84 px; 51,63: 1080 px).
5. Testes: `emendaNeutra` (faixa 148,147,143 de 40% × 8 px, PRECISA falhar), `emenda22` (22 px = 2,04%, falha), `emenda21` (21 px = 1,94%, não pode acusar). `gloriaFraca` recalibrado: janela 36.6–37.0 (o_gloria ≥0,9 só depois de 36,5), GLO_FRACA 0,33 falha (39,x), 0,335 passa.
## Não feito (não bloqueante)
- 2ª região da "GLÓRIA ESTOURADA" (80 linhas → 30%).
- ceu.mjs não mudou (a emenda é pega na AUDIT, não no vídeo); protótipo de detector no vídeo dava falsos positivos.
