# sh historias/142-isaias55-buscai/partes/testes.sh : cada caso de testeQuebra() (p_teste142.js) PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [142] os herdados de 132/127/122/115/110/107 mapeados para os planos desta história (o close de Ezequiel → o close de Isaías do 04; o povo → o 02 da praça;
#   o jump cut 13 → 14; a luz no 05) e os novos [142] NO LIMITE no fim da lista (ERGUE no 05, VOLTA no 20, ALIVIADO no 12, PERPLEXO no 10, DE COSTAS no 02, GLOW, CÉU).
#   Os do QUIETO, da TORRE, do AVISO, do VIRA O ROSTO, do OLHA A MÃO e do OLHAR CASADO de 132 saíram com as regras deles (p_audit132 não entra nesta história).
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/142-isaias55-buscai
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 7.3 7.7 isaias cortado
citado 5.1 5.5 citado
antebracoX 7.3 7.7 EM X
quadril 7.3 7.7 QUADRIL
cotoveloVira 7.45 7.9 COTOVELO
piscaChave 7.78 8.0 PISCA
fala 7.3 7.7 FALA com olhos
brilho 2.3 3.1 brilho
brilhoCorte 6.1 6.8 BRILHO salta
cabecaFora 35.5 35.9 cabeça fora
palmaVertical 7.3 7.7 PALMA VERTICAL
fatia 2.5 2.9 pv2: FATIA
maosDadas 2.5 2.9 MÃOS de
maoCabeca 2.5 2.9 na cabeça de
bracoT 7.3 7.7 BRAÇO EM T
grupoPouco 2.5 2.9 GRUPO "o povo": só 5 pessoas inteiras (< 6)
ceuFaixa 2.5 2.9 céu cinza
palmaBarba 7.3 7.7 PALMA de
altZero 7.3 7.7 _alt = 0
figRosto 2.5 2.9 FIGURANTE pv2
jumpCut 27.0 27.5 JUMP CUT
maoCai 26.9 27.4 ERGUIDA cai
poseSalta 27.0 27.5 POSE salta
surge 2.4 3.2 SURGE
citadoEscondido 5.1 5.5 CITADO isaias
bracoEnganchado 2.5 2.9 braços enganchados
peitoBaixo 40.5 40.9 MÃO NO PEITO de isaias baixa
rostoFig 2.5 2.9 ROSTO de pv2
translucido 2.5 2.9 TRANSLÚCIDO
tinge 2.3 3.1 COR DO ROSTO de pv2
tingeCorte 27.0 27.4 COR DO ROSTO de isaias
maoBarba 7.3 7.7 da própria cabeça
cabeca12 2.5 2.9 CABEÇAS DESENHADAS
rostoTodos 2.5 2.9 todos os cartões
olhar 9.6 10.3 OLHAR
sentado 5.1 5.5 SENTADO
figuraLuz 7.3 7.7 FIGURA DE LUZ
letra 7.3 7.7 TRAÇOS
maoMeio 7.45 7.9 regra 197
gotaAntes 7.3 7.7 antes da concha
darSalta 7.35 7.7 SALTA
receberSemConcha 7.35 7.9 concha
luzAntes 12.6 13.0 LUZ DIVINA fora
luzCedo 0.0 0.1 LUZ DIVINA fora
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
ouveVira 29.6 30.0 OUVIR: pv2 não olha
ouveReto 29.6 30.0 OUVIR: pv2 sem erguer
almaSem 2.5 2.9 ALMA: o brilho
almaFrente 2.5 2.9 BRILHO DA ALMA
moedaDupla 2.5 2.9 MOEDAS em dois donos
gotasReta 7.3 7.7 FILA RETA
barbaPerto 2.5 2.9 contorno da própria cabeça
gola 40.5 40.9 GOLA
keysBuraco 22.7 23.0 fora da KEYS_I
gotaDisco 7.3 7.7 DISCO
bocaAntiga 2.5 2.9 contorno da própria cabeça
migalhaBoca 2.7 3.2 MIGALHAS caindo
paoQueixo 2.5 2.9 encosta no queixo
semSolas 2.5 2.9 sem o marcador
ajoelhaBaixo 2.5 2.9 pv2 AJOELHADO com a câmera a 34°
ajoelhaSalta 2.7 3.2 AJOELHA de pv2 SALTA
sentadoFrente 2.5 2.9 SENTADO
bordaV10 2.5 2.9 pv2 a 4.9%
cabeloMao 2.5 2.9 regra 199
maoEncosta 2.5 2.9 encostando
clamorSorri 40.5 40.9 SORRISO
clamorErgue 40.5 40.9 ERGUIDO acima
silencioFala 7.3 7.7 SILÊNCIO: isaias falando
empurra 2.5 2.9 MANDA EMBORA
feSemSorriso 7.3 7.7 FÉ: isaias sem sorriso
altVisivel 2.5 2.9 ALTURA VISÍVEL de pv2 24
pequenoReage 2.4 3.1 PEQUENO REAGE: cort1
festaSemSorriso 2.5 2.9 FESTA: pv2 sem sorriso
festaMaoAlta 2.5 2.9 FESTA: mão de cort1 erguida acima do ombro (v 454
cochichoEncosta 2.5 2.9 COCHICHO com as cabeças encostadas (vão 1.9%
cochichoLonge 2.5 2.9 COCHICHO com as cabeças LONGE (vão 5.3%
virilha 7.4 7.7 ABAIXO DO CINTO na frente do corpo
virilhaJuntas 7.4 7.7 JUNTAS abaixo do cinto (virilha) por 2
pupilaAlta 7.3 7.7 PUPILAS NO ALTO do olho de isaias (cima 0.31
luzFraca 2.5 2.9 LUZ DO SENHOR que não se vê
feixeCabeca 2.5 2.9 FEIXE atrás da cabeça de cort1 (vão 0.9%
feixeOutro 2.5 2.9 FEIXE sobre homem, que não é o dono dele (vão 0.9%
peitoBaixo17 40.8 41.2 MÃO NO PEITO de isaias baixa: 0.66
bracoPeito 7.3 7.7 BRAÇO NASCE DO PEITO: isaias direito (cotovelo 31 px para dentro do ombro, a mão 41 px
bracoTLargo 7.3 7.7 BRAÇO EM T (cotovelo v 489
bracosW 7.45 7.8 BRAÇOS EM W: isaias
punhosW 7.4 7.7 PUNHOS ALTOS EM W: isaias com as duas mãos altas no peito, cada uma do seu lado, por 4
maoSalta 20.2 20.35 MÃO esquerda de isaias SALTA 5.1%
ergueAnda 10.3 10.7 ERGUE O ROSTO: homem ainda anda
ergueBaixo 10.3 10.7 ERGUE O ROSTO: homem sem erguer o rosto (ergue 0.19
ergueOlha 10.3 10.7 ERGUE O ROSTO: homem não olha para a luz (look 0.29)
ergueCabeca 10.3 10.7 ERGUE O ROSTO: a cabeça de homem não vira para a luz (cabeca 2.9
ergueFecha 10.3 10.7 ERGUE O ROSTO: homem com
voltaRecua 43.5 44.0 VOLTA: homem recua na tela
voltaOlha 43.5 44.0 VOLTA: homem não olha para a luz para onde volta (look -0.29)
voltaCurta 43.15 47.18 VOLTA: homem cruza só 32.9%
alivioCalmo 24.0 24.4 ALIVIADO: pv2 com
alivioOlha 24.0 24.4 ALIVIADO: pv2 não olha para a luz (look -0.29)
alivioErgue 24.0 24.4 ALIVIADO: pv2 sem erguer o rosto (ergue 0.14
peraRi 18.0 18.4 PERPLEXO: pv2 com
costasOlha 2.5 2.9 DE COSTAS: pv2 olha para a luz (look -0.01)
glowBorda 2.5 2.9 GLOW com BORDA DURA: alfa 3
peSobreCabeca 2.5 2.9 PÉS de cort1 sobre a cabeça de vend (vão 2.9%
ceuNuvem 12.6 13.0 CÉU muda de cor no mesmo lugar e hora (Δ 3
L
# a partida/travessia (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=26.8 TB=27.7 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de isaias no corte 13' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=12.3 TB=13.9 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de homem: 32%'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar (escrito no scratchpad desta sessão, nunca em /tmp direto)
S=/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v143/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
