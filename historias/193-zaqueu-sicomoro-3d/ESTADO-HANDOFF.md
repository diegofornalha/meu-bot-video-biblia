# v179

História 193-zaqueu-sicomoro-3d · Lucas 19,1-10 (Zaqueu sobe no sicômoro) · áudio 175_zaqueu-encontra-jesus.mp3 (56,88 s; DUR 57,76)
Formato: `cena.js` + `lib/mundo3d.js` (cenário 3D, cartões 2D). Saída: video/v179/175_zaqueu-encontra-jesus_cartoon.mp4
Scratch: ~/.cache/videos-biblia-chat/v179/ (aud15_completa.txt = auditoria; testes_v179.txt e t_*.txt = testes; limites_ok.txt; cena.js.r1 a r4 = backups; cena.js.antes-retomada-1740 = o que foi herdado)

## Etapa atual: APROVADO na rodada 3 (revisor independente, 22/12; parecer em v179/rev3/parecer.md)
- [x] cena.js: ajustaSol() saiu do vai() e roda uma vez, depois da função do plano (desenha). Regra nova SOL com casos sol e solok. Backup: r3/cena.js.antes-r3.
- [x] Teste do histórico (r3/hist.mjs): antes 27 de 28 quadros dependiam do histórico; depois 0 de 28 (r3/hist_antes.txt, r3/hist_depois.txt).
- [x] auditoria completa, passo 1/30: 0 erros, 25 planos (r3/aud_completa.txt). Contraprova com a ordem antiga: a regra SOL acusa 23 cortes (r3/contraprova.txt).
- [x] testes (testes7.sh = os 32 de testes6.sh + sol e solok): 34 de 34 (r3/testes_r3.txt)
- [x] render: exit 0, 44 s; mp4 md5 db86e1d3a5ba7b960200be733d13b8cc, 1731 quadros, 57,70 s; cena.js 787db0d7aa8c432962025ddc3126ad24 igual antes e depois (r3/rodada_r3.txt). O mp4 anterior está em r3/mp4_antes.mp4.
- [x] conferências do mp4: decode sem erro; med OK, maior variação 24,7 em 0,5 s aos 21,93 s (r3/med_r3.txt); quadros isolados: nenhum (r3/cortes_depois.txt); 1o para 2o quadro nos 25 planos no nível do 2o para o 3o (r3/planos_r3.txt); mp4 contra a cena em 29 quadros, dif de 0,97 a 2,28, igual com qualquer histórico (r3/dif_depois.txt).
- [x] folha: sheet_v179.png nova (gerada; não olhada por pessoa nem por agente nesta rodada)

## Rodada 2 (histórico; os números de mp4 e md5 daqui são do arquivo antigo)

### Feito nesta retomada
1. Plano 25 (último): câmera nova e lugares próprios de pobre, lavrador e Pedro; os cinco lado a lado. Jesus recolhe a mão no fim do 24 e abre o 25 com ela recolhida.
2. Palmeiras e jarros do terraço mudaram de lugar: nenhum tronco, copa ou jarro atrás de cabeça nos planos 19 a 25 (coroa_depois.txt, palmas_depois.txt).
3. Fixtures pulocorte, tronco, despeja, grupo e final recalibradas: o caso ok roda de verdade no limite.
4. Auditoria completa (1/30 s, 25 planos): 0 erros (aud15_completa.txt), cena.js md5 c34519422cce4f16088c0825bce03463.
5. Os 32 casos no arquivo final: 16 falhas só pela própria regra, 16 ok com 0 erros e exit 0 (testes_v179.txt; o velho é testes_v179.velho-1639.txt).
6. Render: exit 0, 73 s; mp4 md5 9e3579d0d149e020609045b716dfeb0d, 1731 quadros, 57,70 s; cena.js igual antes e depois (rodada4.txt).
7. Conferências: decode sem erro; med 0 erros, maior variação 29,7 em 0,5 s em 26,27 s (planos não mexidos; med4.txt); piso nos cantos de baixo dos planos 19 a 25 (piso_depois.txt); folha nova sheet_v179.png.

### Correções da rodada anterior (continuam valendo) (regra não mudou; só a calibração e a montagem do plano)
- ARESTA: o poste de teste era calibrado na altura do topo da cabeça; a regra mede na altura do rosto (câmera inclinada muda a projeção). Agora o teste usa a mesma altura (yE).
- PULO 61 px: o teste somava 61 px à posição atual da mão; o check mede contra o quadro anterior. Agora o teste parte da mão do quadro anterior.
- PLANO 16 ("o povo cochicha", 30,07 s): o vai() vinha antes do camMove e do SOL_LADO. ajustaSol() lê a direção da câmera no momento da chamada, então o 1º quadro do plano pegava a câmera do plano 15 e o sol ficava errado: um quadro só a 152 (contra 105). Agora SOL_LADO e camMove vêm antes do vai. A auditoria (que renderiza cada quadro 2 vezes) não via isso; o render de um quadro só e o med, sim.
- EXPF do plano 13: 0,9 -> 0,85. O plano 13 terminava ~132 e o 14 começava em 108 (salto de 32 em 0,5 s). Agora ficou dentro de 30.

### Falta
- olhar dos planos 19 a 25: pedido em olhos/pedidos/v179.md, sem resposta ainda.
- revisão independente.

### Para o revisor pesar
- tronco: a fixture desloca a câmera 8 cm (nos dois casos); final e grupo: João entra com escala .6. Nenhuma regra ou limite mudou.
- Zaqueu no plano 25 tem de 25,5% a 25,8% da altura (mínimo 25%).
