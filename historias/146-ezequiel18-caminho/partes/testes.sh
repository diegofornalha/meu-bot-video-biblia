# sh historias/146-ezequiel18-caminho/partes/testes.sh : cada caso de testeQuebra() (p_teste146.js) PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [146] os herdados de 142/132/127/122/115/110/107 mapeados para os planos desta história (o close de Ezequiel → o 04; o meio corpo → o 03; o povo → o 02;
#   o jump cut 18 → 19; a luz à vista no 22 e no 01) e os novos [146] NO LIMITE no fim da lista (QUEIXA, DEDO, LONGE, PELE, CORAÇÃO NOVO, e os E1/V2/A2 adaptados).
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/146-ezequiel18-caminho
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 10.3 10.7 ezequiel cortado
citado 7.3 7.6 citado
antebracoX 10.3 10.7 EM X
quadril 10.3 10.7 QUADRIL
cotoveloVira 10.45 10.9 COTOVELO
piscaChave 11.0 11.25 PISCA
fala 10.3 10.7 FALA com olhos
brilho 2.3 3.1 brilho
brilhoCorte 9.5 9.9 BRILHO salta
cabecaFora 38.5 38.9 cabeça fora
palmaVertical 10.3 10.7 PALMA VERTICAL
fatia 2.5 2.9 pv2: FATIA
maosDadas 2.5 2.9 MÃOS de
maoCabeca 2.5 2.9 na cabeça de
bracoT 10.3 10.7 BRAÇO EM T
grupoPouco 2.5 2.9 GRUPO
ceuFaixa 2.5 2.9 céu cinza
palmaBarba 10.3 10.7 PALMA de
altZero 10.3 10.7 _alt = 0
figRosto 2.5 2.9 FIGURANTE pv2
jumpCut 43.6 44.1 JUMP CUT
maoCai 43.4 43.8 ERGUIDA cai
poseSalta 43.6 44.1 POSE salta
surge 2.4 3.2 SURGE
citadoEscondido 7.3 7.6 CITADO ezequiel
bracoEnganchado 2.5 2.9 braços enganchados
peitoBaixo 44.5 44.9 MÃO NO PEITO de ezequiel baixa
rostoFig 2.5 2.9 ROSTO de pv2
translucido 2.5 2.9 TRANSLÚCIDO
tinge 2.3 3.1 COR DO ROSTO de pv2
tingeCorte 43.6 44.0 COR DO ROSTO de ezequiel
maoBarba 10.3 10.7 da própria cabeça
cabeca12 2.5 2.9 CABEÇAS DESENHADAS
rostoTodos 2.5 2.9 todos os cartões
olhar 7.4 8.0 OLHAR
sentado 7.5 7.9 SENTADO
figuraLuz 10.3 10.7 FIGURA DE LUZ
letra 10.3 10.7 TRAÇOS
maoMeio 10.45 10.9 regra 197
gotaAntes 10.3 10.7 antes da concha
darSalta 10.35 10.7 SALTA
receberSemConcha 10.35 10.9 concha
luzCedo 0.0 0.01 LUZ DIVINA fora
bebeVinho 2.5 2.9 BEBE o vinho
rubor 2.5 2.9 CORADO
caliceAlto 2.5 2.9 CÁLICE de cort1 acima
semJato 2.5 2.9 FONTE sem
jatoLonge 2.5 2.9 JATO não termina
jatoSemConcha 2.5 2.9 CONCHA
bebeLonge 2.5 2.9 BEBER: a mão de cort1 longe
bebeSeco 2.5 2.9 sem ÁGUA
gotaRosto 2.5 2.9 GOTA d'água no rosto
vendMoeda 2.5 2.9 VENDEDOR com as moedas
moedaSome 2.5 2.9 MOEDAS sumiram
semRecusa 2.5 2.9 RECUSA sem a palma
naoQueixo 2.5 2.9 QUEIXO
cestoCheio 2.5 2.9 CESTO VAZIO fora
cestoSorri 2.5 2.9 CESTO VAZIO com sorriso
ouveVira 40.8 41.2 OUVIR: pv2 não olha
ouveReto 40.8 41.2 OUVIR: pv2 sem erguer
almaSem 2.5 2.9 ALMA: o brilho
almaFrente 2.5 2.9 BRILHO DA ALMA
moedaDupla 2.5 2.9 MOEDAS em dois donos
gotasReta 10.3 10.7 FILA RETA
barbaPerto 2.5 2.9 contorno da própria cabeça
gola 44.5 44.9 GOLA
keysBuraco 11.0 11.3 fora da KEYS_I
gotaDisco 10.3 10.7 DISCO
bocaAntiga 2.5 2.9 contorno da própria cabeça
migalhaBoca 2.7 3.2 MIGALHAS caindo
paoQueixo 2.5 2.9 encosta no queixo
semSolas 2.5 2.9 sem o marcador
ajoelhaBaixo 2.5 2.9 35°
ajoelhaSalta 2.7 3.2 AJOELHA de pv2 SALTA
sentadoFrente 2.5 2.9 SENTADO
bordaV10 2.5 2.9 pv2 a 4.9%
cabeloMao 2.5 2.9 regra 199
maoEncosta 2.5 2.9 encostando
clamorSorri 44.5 44.9 SORRISO
clamorErgue 44.5 44.9 ERGUIDO acima
silencioFala 10.3 10.7 SILÊNCIO: ezequiel falando
empurra 2.5 2.9 MANDA EMBORA
feSemSorriso 10.3 10.7 FÉ: ezequiel sem sorriso
altVisivel 2.5 2.9 ALTURA VISÍVEL de pv2 24
pequenoReage 2.4 3.1 PEQUENO REAGE: cort1
festaSemSorriso 2.5 2.9 FESTA: pv2 sem sorriso
festaMaoAlta 2.5 2.9 FESTA: mão de cort1 erguida acima do ombro (v 454
cochichoEncosta 2.5 2.9 COCHICHO com as cabeças encostadas (vão 1.9%
cochichoLonge 2.5 2.9 COCHICHO com as cabeças LONGE (vão 5.3%
virilha 10.4 10.7 ABAIXO DO CINTO na frente do corpo
virilhaJuntas 10.4 10.7 JUNTAS abaixo do cinto (virilha) por 2
pupilaAlta 10.3 10.7 PUPILAS NO ALTO do olho de ezequiel (cima 0.31
luzFraca 52.0 52.3 LUZ DO SENHOR que não se vê
feixeCabeca 52.0 52.3 FEIXE atrás da cabeça de cort1 (vão 0.9%
feixeOutro 52.0 52.3 FEIXE sobre pv2, que não é o dono dele (vão 0.9%
peitoBaixo17 44.8 45.2 MÃO NO PEITO de ezequiel baixa: 0.66
bracoPeito 10.3 10.7 BRAÇO NASCE DO PEITO: ezequiel direito (cotovelo 31 px para dentro do ombro, a mão 41 px
bracoTLargo 10.3 10.7 BRAÇO EM T (cotovelo v 489
bracosW 10.45 10.8 BRAÇOS EM W: ezequiel
punhosW 10.4 10.7 PUNHOS ALTOS EM W: ezequiel com as duas mãos altas no peito, cada uma do seu lado, por 4
maoSalta 44.1 44.15 MÃO esquerda de ezequiel SALTA 5.1%
ergueAnda 29.2 29.6 ERGUE O ROSTO: impio ainda anda
ergueBaixo 29.2 29.6 ERGUE O ROSTO: impio sem erguer o rosto (ergue 0.1999
ergueOlha 29.2 29.6 ERGUE O ROSTO: impio não olha para a luz (look -*0.2999
ergueCabeca 29.2 29.6 ERGUE O ROSTO: a cabeça de impio não vira para a luz (cabeca -*2.999
ergueFecha 29.2 29.6 ERGUE O ROSTO: impio com
voltaRecua 32.0 32.5 VOLTA: impio recua na tela
voltaOlha 32.0 32.5 VOLTA: impio não olha para a luz para onde volta (look -*0.2999
voltaCurta 30.95 34.2 VOLTA: impio cruza só 33.33%
alivioCalmo 47.7 48.1 ALIVIADO: pv2 com
alivioOlha 47.7 48.1 ALIVIADO: pv2 não olha para a luz (look -*0.2999
alivioErgue 47.7 48.1 ALIVIADO: pv2 sem erguer o rosto (ergue 0.1499
peraRi 12.6 13.0 QUEIXA: pv2 com 'ri'
dedoRaiva 4.6 5.0 DEDO COM RAIVA: pv2
dedoSem 4.6 5.0 DEDO: pv2 sem o dedo
dedoCotovelo 4.6 5.0 DEDO: o cotovelo de pv2 acima de v 470 (v 469.9
dedoDobra 4.6 5.0 DEDO: o braço de pv2 ESTICADO como barra (dobra 24.9
dedoMao 4.6 5.0 DEDO: a mão de pv2 fora da altura do peito (v 479
dedoLado 4.6 5.0 DEDO: pv2 aponta para o lado oposto
longePerto 19.0 19.4 LONGE: o justo homem a 3.499 m
longeGlow 19.0 19.4 LUZ NO JUSTO
longeSentado 19.0 19.4 LONGE: homem fora de pé
longeAlegre 19.0 19.4 LONGE: homem com 'alegre'
peleBorda 25.5 25.9 PELE: impio (lum
peleDif 25.5 25.9 PELE: o justo e o ímpio com 25.1
novoFraco 50.0 50.4 CORAÇÃO NOVO: nenhuma luz ATRÁS de pv2 (alfa 0.249
novoFrente 50.0 50.4 CORAÇÃO NOVO: glow NA FRENTE de pv2
novoFecha 50.0 50.4 CORAÇÃO NOVO: pv2 de olhos fechados
novoErgue 50.0 50.4 CORAÇÃO NOVO: pv2 sem erguer o rosto (ergue 0.1999
glowBorda 1.0 1.3 GLOW com BORDA DURA: alfa 3
ceuNuvem 16.0 16.4 CÉU muda de cor no mesmo lugar e hora (Δ 3
colunaSemBase 52.0 52.3 COLUNA SEM BASE: nenhuma poça no pé da coluna
colunaPonta 52.0 52.3 COLUNA SEM BASE: a ponta visível da coluna 1.0 px ACIMA
glowCortado 46.95 47.2 GLOW CORTADO na borda direita: a poça POCA_H
L
# a partida/travessia (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=43.4 TB=44.3 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de ezequiel' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=16.8 TB=18.7 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de homem: 32%'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar (escrito no scratchpad desta sessão, nunca em /tmp direto)
S=/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v147/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
