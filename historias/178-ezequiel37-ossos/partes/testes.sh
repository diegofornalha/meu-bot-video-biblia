# sh historias/178-ezequiel37-ossos/partes/testes.sh : cada caso de testeQuebra() (p_teste146.js) PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [146] os herdados de 142/132/127/122/115/110/107 mapeados para os planos desta história (o close de Ezequiel → o 04; o meio corpo → o 03; o povo → o 02;
#   o jump cut 18 → 19; a luz à vista no 22 e no 01) e os novos [146] NO LIMITE no fim da lista (QUEIXA, DEDO, LONGE, PELE, CORAÇÃO NOVO, e os E1/V2/A2 adaptados).
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/178-ezequiel37-ossos
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 18.30 18.70 ezequiel cortado
citado 13.60 13.90 citado
antebracoX 18.30 18.70 EM X
quadril 18.30 18.70 QUADRIL
cotoveloVira 18.45 18.90 COTOVELO
piscaChave 19.00 19.25 PISCA
fala 18.30 18.70 FALA com olhos
brilho 63.50 64.30 brilho
brilhoCorte 16.20 16.60 BRILHO salta
cabecaFora 29.10 29.50 cabeça fora
palmaVertical 18.30 18.70 PALMA VERTICAL
fatia 63.70 64.10 pv2: FATIA
maosDadas 63.70 64.10 MÃOS de
maoCabeca 63.70 64.10 na cabeça de
bracoT 18.30 18.70 BRAÇO EM T
grupoPouco 63.70 64.10 GRUPO
ceuFaixa 63.70 64.10 céu cinza
palmaBarba 18.30 18.70 PALMA de
altZero 18.30 18.70 _alt = 0
figRosto 63.70 64.10 FIGURANTE pv2
jumpCut 16.34 16.84 JUMP CUT
maoCai 16.14 16.54 ERGUIDA cai
poseSalta 16.34 16.84 POSE salta
surge 63.60 64.40 SURGE
citadoEscondido 13.60 13.90 CITADO ezequiel
bracoEnganchado 63.70 64.10 braços enganchados
peitoBaixo 17.24 17.64 MÃO NO PEITO de ezequiel baixa
rostoFig 63.70 64.10 ROSTO de pv2
translucido 63.70 64.10 TRANSLÚCIDO
tinge 63.50 64.30 COR DO ROSTO de pv2
tingeCorte 16.34 16.74 COR DO ROSTO de ezequiel
maoBarba 18.30 18.70 da própria cabeça
cabeca12 63.70 64.10 CABEÇAS DESENHADAS
rostoTodos 63.70 64.10 todos os cartões
olhar 11.80 12.40 OLHAR
sentado 11.90 12.30 SENTADO
figuraLuz 18.30 18.70 FIGURA DE LUZ
letra 18.30 18.70 TRAÇOS
maoMeio 18.45 18.90 regra 197
gotaAntes 18.30 18.70 antes da concha
darSalta 18.35 18.70 SALTA
receberSemConcha 18.35 18.90 concha
bebeVinho 63.70 64.10 BEBE o vinho
rubor 63.70 64.10 CORADO
caliceAlto 63.70 64.10 CÁLICE de cort1 acima
semJato 63.70 64.10 FONTE sem
jatoLonge 63.70 64.10 JATO não termina
jatoSemConcha 63.70 64.10 CONCHA
bebeLonge 63.70 64.10 BEBER: a mão de cort1 longe
bebeSeco 63.70 64.10 sem ÁGUA
gotaRosto 63.70 64.10 GOTA d'água no rosto
vendMoeda 63.70 64.10 VENDEDOR com as moedas
moedaSome 63.70 64.10 MOEDAS sumiram
semRecusa 63.70 64.10 RECUSA sem a palma
naoQueixo 63.70 64.10 QUEIXO
cestoCheio 63.70 64.10 CESTO VAZIO fora
cestoSorri 63.70 64.10 CESTO VAZIO com sorriso
ouveVira 64.00 64.40 OUVIR: pv2 não olha
ouveReto 64.00 64.40 OUVIR: pv2 sem erguer
almaSem 63.70 64.10 ALMA: o brilho
almaFrente 63.70 64.10 BRILHO DA ALMA
moedaDupla 63.70 64.10 MOEDAS em dois donos
gotasReta 18.30 18.70 FILA RETA
barbaPerto 63.70 64.10 contorno da própria cabeça
gola 17.24 17.64 GOLA
keysBuraco 18.30 18.60 fora da KEYS_I
gotaDisco 18.30 18.70 DISCO
bocaAntiga 63.70 64.10 contorno da própria cabeça
migalhaBoca 63.90 64.40 MIGALHAS caindo
paoQueixo 63.70 64.10 encosta no queixo
semSolas 63.70 64.10 sem o marcador
ajoelhaBaixo 63.70 64.10 35°
ajoelhaSalta 63.90 64.40 AJOELHA de pv2 SALTA
sentadoFrente 63.70 64.10 SENTADO
bordaV10 63.70 64.10 pv2 a 4.9%
cabeloMao 63.70 64.10 regra 199
maoEncosta 63.70 64.10 encostando
clamorSorri 17.24 17.64 SORRISO
clamorErgue 17.24 17.64 ERGUIDO acima
silencioFala 18.30 18.70 SILÊNCIO: ezequiel falando
empurra 63.70 64.10 MANDA EMBORA
feSemSorriso 18.30 18.70 FÉ: ezequiel sem sorriso
altVisivel 63.70 64.10 ALTURA VISÍVEL de pv2 24
pequenoReage 63.60 64.30 PEQUENO REAGE: cort1
festaSemSorriso 63.70 64.10 FESTA: pv2 sem sorriso
festaMaoAlta 63.70 64.10 FESTA: mão de cort1 erguida acima do ombro (v 454
cochichoEncosta 63.70 64.10 COCHICHO com as cabeças encostadas (vão 1.9%
cochichoLonge 63.70 64.10 COCHICHO com as cabeças LONGE (vão 5.3%
virilha 18.40 18.70 ABAIXO DO CINTO na frente do corpo
virilhaJuntas 18.40 18.70 JUNTAS abaixo do cinto (virilha) por 2
pupilaAlta 18.30 18.70 PUPILAS NO ALTO do olho de ezequiel (cima 0.31
luzFraca 12.60 12.90 LUZ DO SENHOR que não se vê
feixeCabeca 12.60 12.90 FEIXE atrás da cabeça de ezequiel (vão 0.9%
feixeOutro 12.60 12.90 FEIXE sobre ezequiel, que não é o dono dele (vão 0.9%
peitoBaixo17 17.54 17.94 MÃO NO PEITO de ezequiel baixa: 0.66
bracoPeito 18.30 18.70 BRAÇO NASCE DO PEITO: ezequiel direito (cotovelo 31 px para dentro do ombro, a mão 41 px
bracoTLargo 18.30 18.70 BRAÇO EM T (cotovelo v 489
bracosW 18.45 18.80 BRAÇOS EM W: ezequiel
punhosW 18.40 18.70 PUNHOS ALTOS EM W: ezequiel com as duas mãos altas no peito, cada uma do seu lado, por 4
maoSalta 17.30 17.36 MÃO esquerda de ezequiel SALTA 5.1%
glowBorda 12.40 12.70 GLOW com BORDA DURA: alfa 3
ceuNuvem 10.50 10.90 CÉU muda de cor no mesmo lugar e hora (Δ 3
colunaSemBase 12.60 12.90 COLUNA SEM BASE: nenhuma poça no pé da coluna
colunaPonta 12.60 12.90 COLUNA SEM BASE: a ponta visível da coluna 1.0 px ACIMA
glowCortado 12.95 13.20 GLOW CORTADO na borda direita: a poça POCA_H
ossosLonge 14.60 14.90 OSSOS À VISTA
os1Acima 14.60 14.90 OSSOS À VISTA
ossoFatia 7.40 9.60 OSSO FATIADO
ossoBorda1 8.00 8.10 OSSO FATIADO
os1Acima 6.90 7.30 OSSOS À VISTA
jt1Acima 39.98 40.06 JUNTANDO
juntaFora 39.98 40.06 fora do lugar
peleAntes 42.25 42.32 PELE antes da palavra
ossoDepois 43.10 43.40 OSSO À MOSTRA
peleMeia 43.10 43.40 PELE incompleta
co2Acima 41.30 41.50 CORPOS DE LUZ À VISTA
corpoFatia 43.50 45.60 CORPO DE LUZ FATIADO
levantaMeio 57.88 57.96 não está de pé
lv1Acima 57.88 57.96 LEVANTAM
dePeAcima 58.30 58.60 inclinado
dePeUm 58.30 58.60 só 1 corpo
tresVentos 49.70 50.40 QUATRO VENTOS
pedraCurta 68.60 69.10 PEDRA rola só
rl1Acima 68.60 69.10 PEDRA rola só
rl1mAcima 67.60 67.80 PEDRA perto da borda
exercitoDorme 59.00 59.30 EXÉRCITO
tristeRaiva 66.00 66.30 ESPERANÇA ACABOU
brotoAntes 78.44 78.52 BROTO antes da palavra
br1Acima 79.40 79.60 BROTO com
naoErgue 3.80 4.10 ERGUE O ROSTO
luzMuda 10.00 10.30 LUZ DO SENHOR fora do lugar
salto301 18.40 18.60 SALTO DE POSE: mão direita de ezequiel
piso301 18.40 18.60 SALTO DE POSE: mão direita de ezequiel
luzCabeca 29.00 29.30 LUZ ATRÁS DA CABEÇA de ezequiel
lz2Acima 29.00 29.30 LUZ ATRÁS DA CABEÇA
feixeAlheio 3.40 3.60 LUZ ATRÁS DA CABEÇA de ezequiel
portaCabeca 70.00 70.30 PORTA DE LUZ atrás da cabeça
lz3Acima 70.00 70.30 PORTA DE LUZ atrás da cabeça
pedraCabeca 70.00 70.30 BORDA DA PEDRA na cabeça
lz4Acima 70.00 70.30 BORDA DA PEDRA na cabeça
corpoCabeca 55.40 55.70 SILHUETA DE LUZ
co3Acima 41.30 41.60 SILHUETA DE LUZ
ossoCabeca 10.20 10.40 encostado em ezequiel
os3Acima 10.20 10.40 encostado em ezequiel
corpoCortado 43.50 44.80 CORPO DE LUZ CORTADO
co1Acima 43.50 43.80 CORPO DE LUZ CORTADO
corpoCorpo 58.40 58.70 SILHUETAS DE LUZ FUNDIDAS
cc1Acima 58.40 58.70 SILHUETAS DE LUZ FUNDIDAS
cc2Acima 58.40 58.70 CABEÇAS DE LUZ ENCOSTADAS
topoCortado 63.40 64.50 FIGURA CORTADA na borda de CIMA
ft1Acima 63.40 63.70 FIGURA CORTADA na borda de CIMA
rochaQuina 69.20 69.60 QUINA DA ROCHA
rk1Acima 69.20 69.60 QUINA DA ROCHA
pisaCabeca 59.00 59.30 PÉS NA CABEÇA
pb1Acima 59.00 59.30 PÉS NA CABEÇA
L
# [178] o LIMITE EXATO de cada regra nova (regra 140): o caso no limite NÃO pode acusar (o caso logo além está na lista de cima e PRECISA acusar)
nao() { r=$(node ferramentas/audit-teste.mjs $H $1 $2 $3 2>&1 | grep -c -- "$4"); [ "$r" = "0" ] && echo "$1 => ok (não acusa: $5)" || echo "$1 => NÃO FALHOU (acusou no limite: $5)"; }
nao os1Exato 14.60 14.90 'OSSOS À VISTA' 'os ossos ocupam exatamente o mínimo medido (OS1)'
nao ossoBorda0 8.00 8.10 'OSSO FATIADO' 'a ponta do osso em x = 0,99999: inteiro dentro (OS2)'
nao jt1Exato 39.98 40.06 'JUNTANDO' 'o maior caminho de osso = o mínimo medido (JT1)'
nao juntaPerto 39.98 40.06 'fora do lugar' 'um osso a 0,99 cm do lugar (JT1)'
nao peleNaHora 42.25 42.32 'PELE antes' 'a pele em 42,30 = a palavra pele − 0,3 s (PE1)'
nao peleInteira 43.10 43.40 'PELE incompleta' 'a pele com opacidade 0,99 (PE1)'
nao co2Exato 41.30 41.50 'CORPOS DE LUZ À VISTA' 'os corpos ocupam exatamente o mínimo medido (CO2)'
nao dePeExato 58.30 58.60 'DE PÉ:' 'um corpo inclinado exatamente 0,001 rad (DP1)'
nao dePeDois 58.30 58.60 'DE PÉ:' 'exatamente 2 corpos à vista (DP1)'
nao lv1Exato 57.88 57.96 'LEVANTAM' 'o topo sobe exatamente o mínimo medido (LV1)'
nao rl1Exato 68.60 69.10 'PEDRA rola só' 'a pedra rola exatamente o mínimo medido (RL1)'
nao rl1mExato 67.60 67.80 'PEDRA perto da borda' 'a margem = o mínimo medido (RL1)'
nao br1Exato 79.40 79.60 'BROTO com' 'o broto com exatamente o mínimo medido (BR1)'
nao brotoNaHora 78.44 78.52 'BROTO antes' 'o broto em 78,50 = a palavra recomeço − 0,3 s (BR1)'
nao ergueLimite 3.80 4.10 'ERGUE O ROSTO' 'o rosto erguido 0,2 (ER1)'
nao luzQuase 10.00 10.30 'LUZ DO SENHOR fora' 'a poça a 0,98 cm do lugar (LZ1)'
nao salto300 18.40 18.60 'SALTO DE POSE' 'a mão anda 3,00× o maior vizinho = máximo (K16)'
nao piso300 18.40 18.60 'SALTO DE POSE' 'vizinhos parados: 3,00 px = máximo (K16)'
# [r4] as regras novas da rodada 2 (LZ2, LZ3, LZ4, CO3, OS3): o caso NO LIMITE (Exato) não acusa; o caso logo além (Acima) e o caso real (luzCabeca, feixeAlheio, portaCabeca, pedraCabeca, corpoCabeca, ossoCabeca) estão na lista de cima e PRECISAM acusar
nao lz2Exato 29.00 29.30 'LUZ ATRÁS DA CABEÇA' 'o brilho com d = exatamente o mínimo medido (LZ2)'
nao lz3Exato 70.00 70.30 'PORTA DE LUZ atrás' 'o vão porta–cabeça = exatamente o mínimo medido (LZ3)'
nao lz4Exato 70.00 70.30 'BORDA DA PEDRA' 'o vão borda da pedra–cabeça = exatamente o mínimo medido (LZ4)'
nao co3Exato 41.30 41.60 'SILHUETA DE LUZ' 'o vão corpo de luz–cabeça = exatamente o mínimo medido (CO3)'
nao os3Exato 10.20 10.40 'encostado em ezequiel' 'o vão osso–pessoa = exatamente o mínimo medido (OS3)'
# [r5/r6 · revisão 2] CO1 (silhueta inteira na borda: o 18), CC1/CC2 (silhuetas/cabeças de luz fundidas: o 23), FT1 (figura cortada na borda de CIMA: o 26), RK1 (quina da rocha junto da borda: o 29):
#   os casos reais (corpoCortado, corpoCorpo = a câmera reprovada da r4, topoCortado, rochaQuina = a câmera reprovada da r4) e os Acima estão na lista de cima e PRECISAM acusar; os Exato NÃO
nao co1Exato 43.50 43.80 'CORPO DE LUZ CORTADO' 'a margem da silhueta = exatamente o mínimo medido (CO1)'
nao cc1Exato 58.40 58.70 'SILHUETAS DE LUZ FUNDIDAS' 'o vão entre silhuetas = exatamente o mínimo medido (CC1)'
nao cc2Exato 58.40 58.70 'CABEÇAS DE LUZ ENCOSTADAS' 'o vão entre cabeças = exatamente o mínimo medido (CC2)'
nao ft1Exato 63.40 63.70 'FIGURA CORTADA' 'a margem de cima = exatamente o mínimo medido (FT1)'
nao rk1Exato 69.20 69.60 'QUINA DA ROCHA' 'a quina a exatamente o mínimo medido da borda (RK1)'
# [r8 · revisão 3] PB1 (pés/barra de um cartão contra a cabeça de outro, todos os planos): pisaCabeca = a câmera reprovada do 24; pb1Acima/pb1Exato = o limite
nao pb1Exato 59.00 59.30 'PÉS NA CABEÇA' 'o vão pés–cabeça = exatamente o mínimo medido (PB1)'
# a partida/travessia (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=16.1 TB=17.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de ezequiel' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=9.66 TB=11.69 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de ezequiel: 32%'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar (escrito no scratchpad desta sessão, nunca em /tmp direto)
S=$HOME/.cache/videos-biblia-chat/v183/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
echo FIM-TESTES
