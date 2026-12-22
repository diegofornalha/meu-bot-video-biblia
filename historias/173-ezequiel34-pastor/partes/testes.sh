# sh historias/173-ezequiel34-pastor/partes/testes.sh : cada caso de testeQuebra() (p_teste173.js) PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro);
#   os 'nao' são os casos NO LIMITE EXATO que NÃO podem acusar (regra 140). [173] os herdados de 146 mapeados para os planos desta história (o close de Ezequiel → o 05
#   e o 12; o meio corpo → o 07; o povo → o 23; o jump cut 11 → 12; a luz à vista → o 13; o olhar → o 01) e as regras novas [173] no fim.
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/173-ezequiel34-pastor
S=$HOME/.cache/videos-biblia-chat/v177
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 9.6 10.0 ezequiel cortado
citado 7.9 8.2 citado
antebracoX 9.6 10.0 EM X
quadril 9.6 10.0 QUADRIL
cotoveloVira 10.05 10.5 COTOVELO
piscaChave 10.0 10.3 PISCA
fala 9.6 10.0 FALA com olhos
brilho 51.9 52.7 brilho
brilhoCorte 9.2 9.6 BRILHO salta
cabecaFora 26.5 26.9 cabeça fora
palmaVertical 9.6 10.0 PALMA VERTICAL
fatia 51.9 52.3 pv2: FATIA
maosDadas 51.9 52.3 MÃOS de
maoCabeca 51.9 52.3 na cabeça de
bracoT 9.6 10.0 BRAÇO EM T
grupoPouco 51.9 52.3 GRUPO
ceuFaixa 51.9 52.3 céu cinza
palmaBarba 9.6 10.0 PALMA de
altZero 9.6 10.0 _alt = 0
figRosto 51.9 52.3 FIGURANTE pv2
jumpCut 25.8 26.3 JUMP CUT
maoCai 25.6 26.2 ERGUIDA cai
poseSalta 25.8 26.3 POSE salta
surge 51.4 52.7 SURGE
citadoEscondido 7.9 8.2 CITADO ezequiel
bracoEnganchado 51.9 52.3 braços enganchados
peitoBaixo 27.1 27.5 MÃO NO PEITO de ezequiel baixa
rostoFig 51.9 52.3 ROSTO de pv2
translucido 51.9 52.3 TRANSLÚCIDO
tinge 51.9 52.9 COR DO ROSTO de pv2
tingeCorte 25.8 26.2 COR DO ROSTO de ezequiel
maoBarba 9.6 10.0 da própria cabeça
cabeca12 51.9 52.3 CABEÇAS DESENHADAS
rostoTodos 51.9 52.3 todos os cartões
olhar 0.8 1.4 OLHAR
sentado 13.9 14.3 SENTADO
figuraLuz 9.6 10.0 FIGURA DE LUZ
letra 9.6 10.0 TRAÇOS
maoMeio 10.05 10.5 regra 197
gotaAntes 9.9 10.3 antes da concha
darSalta 9.95 10.3 SALTA
receberSemConcha 9.95 10.5 concha
luzCedo 0.0 0.4 LUZ DIVINA fora
bebeVinho 51.9 52.3 BEBE o vinho
rubor 51.9 52.3 CORADO
caliceAlto 51.9 52.3 CÁLICE de cort1 acima
semJato 51.9 52.3 FONTE sem
jatoLonge 51.9 52.3 JATO não termina
jatoSemConcha 51.9 52.3 CONCHA
bebeLonge 51.9 52.3 BEBER: a mão de cort1 longe
bebeSeco 51.9 52.3 sem ÁGUA
gotaRosto 51.9 52.3 GOTA d'água no rosto
vendMoeda 51.9 52.3 VENDEDOR com as moedas
moedaSome 51.9 52.3 MOEDAS sumiram
semRecusa 51.9 52.3 RECUSA sem a palma
naoQueixo 51.9 52.3 QUEIXO
cestoCheio 51.9 52.3 CESTO VAZIO fora
cestoSorri 51.9 52.3 CESTO VAZIO com sorriso
ouveVira 52.0 52.4 OUVIR: pv2 não olha
ouveReto 52.0 52.4 OUVIR: pv2 sem erguer
almaSem 51.9 52.3 ALMA: o brilho
almaFrente 51.9 52.3 BRILHO DA ALMA
moedaDupla 51.9 52.3 MOEDAS em dois donos
gotasReta 9.9 10.3 FILA RETA
barbaPerto 51.9 52.3 contorno da própria cabeça
gola 27.1 27.5 GOLA
keysBuraco 10.5 10.9 fora da KEYS_I
gotaDisco 9.9 10.3 DISCO
bocaAntiga 51.9 52.3 contorno da própria cabeça
migalhaBoca 52.2 52.7 MIGALHAS caindo
paoQueixo 51.9 52.3 encosta no queixo
semSolas 51.9 52.3 sem o marcador
ajoelhaBaixo 51.9 52.3 35°
ajoelhaSalta 52.2 52.7 AJOELHA de pv2 SALTA
sentadoFrente 51.9 52.3 SENTADO
bordaV10 51.9 52.3 pv2 a 4.9%
cabeloMao 51.9 52.3 regra 199
maoEncosta 51.9 52.3 encostando
clamorSorri 26.5 26.9 SORRISO
clamorErgue 26.5 26.9 ERGUIDO acima
silencioFala 9.6 10.0 SILÊNCIO: ezequiel falando
empurra 51.9 52.3 MANDA EMBORA
feSemSorriso 9.6 10.0 FÉ: ezequiel sem sorriso
altVisivel 51.9 52.3 ALTURA VISÍVEL de pv2 24
pequenoReage 51.9 52.6 PEQUENO REAGE: cort1
festaSemSorriso 51.9 52.3 FESTA: pv2 sem sorriso
festaMaoAlta 51.9 52.3 FESTA: mão de cort1 erguida acima do ombro (v 454
cochichoEncosta 51.9 52.3 COCHICHO com as cabeças encostadas (vão 1.9%
cochichoLonge 51.9 52.3 COCHICHO com as cabeças LONGE (vão 5.3%
virilha 10.0 10.3 ABAIXO DO CINTO na frente do corpo
virilhaJuntas 10.0 10.2 JUNTAS abaixo do cinto (virilha) por 2
pupilaAlta 9.6 10.0 PUPILAS NO ALTO do olho de ezequiel (cima 0.31
luzFraca 29.8 30.1 LUZ DO SENHOR que não se vê
feixeCabeca 29.8 30.1 FEIXE atrás da cabeça de ezequiel (vão 0.9%
feixeOutro 29.8 30.1 FEIXE sobre ezequiel, que não é o dono dele (vão 0.9%
peitoBaixo17 27.1 27.5 MÃO NO PEITO de ezequiel baixa: 0.66
bracoPeito 9.6 10.0 BRAÇO NASCE DO PEITO: ezequiel direito (cotovelo 31 px para dentro do ombro, a mão 41 px
bracoTLargo 9.6 10.0 BRAÇO EM T (cotovelo v 489
bracosW 10.05 10.4 BRAÇOS EM W: ezequiel
punhosW 10.05 10.3 PUNHOS ALTOS EM W: ezequiel com as duas mãos altas no peito, cada uma do seu lado, por 4
maoSalta 29.05 29.2 MÃO esquerda de ezequiel SALTA 5.1%
glowBorda 1.0 1.3 GLOW com BORDA DURA: alfa 3
ceuNuvem 11.0 11.4 CÉU muda de cor no mesmo lugar e hora (Δ 3
colunaSemBase 29.8 30.1 COLUNA SEM BASE: nenhuma poça no pé da coluna
colunaPonta 29.8 30.1 COLUNA SEM BASE: a ponta visível da coluna 1.0 px ACIMA
glowCortado 29.85 30.1 GLOW CORTADO na borda direita: a poça POCA_H
ovPequeno 30.0 30.4 BICHO DO VERBO: a ovelha que pasta com 9.99%
ovBorda 30.0 30.4 BICHO DO VERBO: a ovelha que pasta cortado
ovFrente 30.0 30.4 BICHO DE FRENTE: a ovelha que pasta a 44.90°
ovCima 30.0 30.4 BICHO VISTO DE CIMA: a ovelha que pasta com a câmera 45.10°
luzFora 30.0 30.4 LUZ NÃO TOCA: a ovelha que pasta com os pés a r 0.601
bichoCabeca 30.0 30.4 BICHO NA CABEÇA: ovelha 4 a 0.99%
rebanhoPouco 1.7 2.1 REBANHO "as ovelhas": só 2
deitaSalta 31.5 32.3 DEITA SALTA: ovelha 4 muda 0.113
faixaSalta 38.7 39.3 CURATIVO SALTA: a faixa muda 0.113
faixaFora 38.85 39.3 CURATIVO fora da luz
vermelho 38.8 39.3 VERMELHO em a ferida (#ffb0b0
encosta 47.0 47.4 ENCOSTA:
pelagem 44.5 44.9 PELAGEM: a gorda
julgaLado 56.1 56.5 JULGAR: o rio de luz não separa
salto301 51.9 52.1 SALTO DE POSE
piso301 51.9 52.1 SALTO DE POSE
pesCortado 54.5 54.9 GLOW CORTADO (GC1)
L
nao() { r=$(node ferramentas/audit-teste.mjs $H $1 $2 $3 2>&1 | grep -c -- "$4"); [ "$r" = "0" ] && echo "$1 => ok (não acusa: $5)" || echo "$1 => NÃO FALHOU (acusou no limite: $5)"; }
nao ovLimite 30.0 30.4 'BICHO DO VERBO' 'a ovelha com 10,00% da altura = mínimo (OV1)'
nao ovBordaLimite 30.0 30.4 'BICHO DO VERBO' 'a caixa a 5% da borda menos 0,1 px = dentro (OV1)'
nao ovFrenteLimite 30.0 30.4 'BICHO DE FRENTE' 'a 45,0° da câmera = 3/4, mínimo (AN2)'
nao ovCimaLimite 30.0 30.4 'BICHO VISTO DE CIMA' 'câmera a 45,0° acima = máximo (AN2)'
nao luzForaLimite 30.0 30.4 'LUZ NÃO TOCA' 'os pés a r 0,600 = borda do núcleo (LZ1)'
nao bichoCabecaLimite 30.0 30.4 'BICHO NA CABEÇA: ovelha 4' 'vão de 1,00% da largura = mínimo (AN1)'
nao rebanhoLimite 1.7 2.1 'REBANHO' '3 bichos inteiros = mínimo (RB1)'
nao deitaLimite 31.5 32.3 'DEITA SALTA' 'passo de 1/9 por quadro = máximo (DT1)'
nao faixaLimite 38.7 39.3 'CURATIVO SALTA' 'passo de 1/9 por quadro = máximo (CR1)'
nao vermelhoLimite 38.8 39.3 'VERMELHO' '#ffb3b3: r − max(g, b) = 0,298, o maior abaixo de 0,3 em 8 bits (CR1)'
nao encostaLimite 47.0 47.4 'ENCOSTA' 'as caixas encostam com 0 px de sobreposição = máximo (EM1)'
nao pelagemLimite 44.5 44.9 'PELAGEM' 'a lã da gorda logo acima de (mais escura comum − 25) = mínimo (PE1)'
nao julgaLimite 56.1 56.5 'JULGAR' 'o bode a 1 px da linha do rio, do lado dele (JL1)'
nao salto300 51.9 52.1 'SALTO DE POSE' 'a mão anda 3,00× o maior vizinho (5,4 px) = máximo (K16)'
nao piso300 51.9 52.1 'SALTO DE POSE' 'vizinhos parados (piso 1 px): a mão anda 3,00 px = máximo (K16)'
# o jump cut com o ângulo (regra 78) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=25.6 TB=26.5 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de ezequiel' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
# dips.mjs (regra 198): um vídeo sintético com UM quadro preto no meio PRECISA acusar (no scratch v177, nunca em /tmp)
T=$(mktemp -d $S/dipsXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $T/d.mp4
r=$(node $H/partes/dips.mjs $T/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $T
# ceu.mjs (de 171): a rampa dourado → azul com a linha mais neutra em max−min 24 PRECISA acusar; a de 25 não pode acusar; e um céu cinza liso PRECISA acusar
T=$(mktemp -d $S/ceuXXXX); node $H/partes/rampa.mjs $T/r24.mkv 24.5 2>/dev/null; node $H/partes/rampa.mjs $T/r25.mkv 25.5 2>/dev/null
r=$(node $H/partes/ceu.mjs $T/r24.mkv 2>&1 | grep -m1 'LINHA CINZA' | cut -c1-150); echo "ceuRampa24 => ${r:-NÃO FALHOU}"
r=$(node $H/partes/ceu.mjs $T/r25.mkv 2>&1 | grep -c 'LINHA CINZA\|CÉU CINZA'); [ "$r" = "0" ] && echo "ceuRampa25 => ok (não acusa: max−min 25)" || echo "ceuRampa25 => NÃO FALHOU (acusou a rampa de 25: limite errado)"; rm -rf $T
T=$(mktemp -d $S/ceuXXXX); ffmpeg -v error -y -f lavfi -i "color=c=#969696:s=216x384:r=30:d=1" -vf "drawbox=x=0:y=230:w=216:h=154:c=#c4a470:t=fill" -c:v ffv1 $T/c.mkv
r=$(node $H/partes/ceu.mjs $T/c.mkv 2>&1 | grep -m1 'CÉU CINZA' | cut -c1-150); echo "ceuCinzaLiso => ${r:-NÃO FALHOU}"; rm -rf $T
nao pesCortadoLimite 54.5 54.9 'GLOW CORTADO (GC1)' 'o núcleo da poça dos pés a 0,1 px dentro da borda direita = limite (GC1)'
