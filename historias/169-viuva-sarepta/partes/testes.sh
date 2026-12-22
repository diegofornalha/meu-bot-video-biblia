# sh historias/169-viuva-sarepta/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   planos usados: 06 (Elias de perto, 15,5–15,9), 16 (Elias e a viúva, 44,5–44,9), 15 (Elias de perto, 41,0–41,7), 27 (a mãe e o filho, 73,0–74,4), os cortes 01 → 02, 05 → 06, 15 → 16 e 16 → 17,
#   e os planos próprios de cada regra nova de 169 (S1–S9) — com o caso que falha e o caso NO LIMITE (regra 140)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/169-viuva-sarepta
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 15.50 15.90 elias cortado
citado 0.10 0.50 citado
antebracoX 15.50 15.90 EM X
quadril 15.50 15.90 QUADRIL
cotoveloVira 41.00 41.60 COTOVELO
piscaChave 15.55 15.75 PISCA
fala 15.50 15.90 FALA com olhos
brilho 73.50 74.30 brilho
brilhoCorte 13.90 14.50 BRILHO salta
cabecaFora 44.50 44.80 cabeça fora
palmaVertical 15.50 15.90 PALMA VERTICAL
fatia 44.50 44.75 FATIA
maosDadas 44.50 44.75 MÃOS de
maoCabeca 44.50 44.75 na cabeça de
bracoT 15.50 15.90 BRAÇO EM T
grupoPouco 67.00 67.25 GRUPO
ceuFaixa 15.50 15.90 céu cinza
palmaBarba 15.50 15.90 PALMA de
altZero 15.50 15.90 _alt = 0
figRosto 44.50 44.75 FIGURANTE viuva
jumpCut 45.70 46.20 JUMP CUT
maoCai 45.70 46.30 ERGUIDA cai
poseSalta 45.80 46.20 mão direita de elias anda
surge 45.80 46.50 SURGE
citadoEscondido 12.75 13.05 CITADO viuva
bracoEnganchado 44.50 44.75 braços enganchados
peitoBaixo 41.00 41.50 MÃO NO PEITO de elias baixa
rostoFig 44.50 44.75 ROSTO de viuva
translucido 44.50 44.75 TRANSLÚCIDO
tinge 73.50 74.40 COR DO ROSTO de viuva
tingeCorte 13.95 14.35 COR DO ROSTO de elias
maoBarba 15.50 15.90 da própria cabeça
cabeca12 44.50 44.75 CABEÇAS DESENHADAS
rostoTodos 44.50 44.75 todos os cartões
olhar 12.60 13.00 OLHAR
naoSemPalma 15.50 15.80 sem a palma
naoPsiu 15.50 15.80 perto da cabeça
olhoCorte 43.50 43.90 OLHO DESENHADO de elias
olhoSobrancelha 2.60 2.95 OLHO DESENHADO de viuva
sentado 44.50 44.75 SENTADO
figuraLuz 15.50 15.90 FIGURA DE LUZ
letra 15.50 15.90 TRAÇOS
maoMeio 15.58 16.10 regra 197
gotaAntes 41.00 41.40 antes da concha
luzAntes 44.50 44.80 LUZ DIVINA fora
bebeVinho 44.50 44.75 BEBE o vinho
rubor 44.50 44.75 CORADO
caliceAlto 44.50 44.75 CÁLICE de elias acima
semJato 44.50 44.75 FONTE sem
jatoLonge 44.50 44.75 JATO não termina
jatoSemConcha 44.50 44.75 CONCHA
bebeLonge 44.50 44.75 BEBER: a mão de elias longe
bebeSeco 44.50 44.75 sem ÁGUA
gotaRosto 44.50 44.75 GOTA d'água no rosto
vendMoeda 44.50 44.75 VENDEDOR com as moedas
moedaSome 44.50 44.75 MOEDAS sumiram
semRecusa 44.50 44.75 RECUSA sem a palma
naoQueixo 44.50 44.75 QUEIXO
cestoCheio 44.50 44.75 CESTO VAZIO fora
cestoSorri 44.50 44.75 CESTO VAZIO com sorriso
ouveVira 44.50 44.90 OUVIR: elias não olha
ouveReto 44.50 44.90 OUVIR: elias sem erguer
almaSem 73.60 73.90 ALMA: o brilho
almaFrente 73.60 73.90 BRILHO DA ALMA
comeLonge 44.50 44.75 COME: o pão
semMordida 44.50 44.75 sem a MORDIDA
moedaDupla 44.50 44.75 MOEDAS em dois donos
gotasReta 41.00 41.40 FILA RETA
barbaPerto 44.50 44.75 contorno da própria cabeça
gola 41.00 41.50 GOLA
keysBuraco 58.70 59.00 fora da KEYS_I
gotaDisco 41.00 41.40 DISCO
bocaAntiga 44.50 44.75 contorno da própria cabeça
migalhaBoca 44.50 44.90 MIGALHAS caindo
paoQueixo 44.50 44.75 encosta no queixo
semSolas 44.50 44.90 sem o marcador
ajoelhaBaixo 44.50 44.90 35°
ajoelhaSalta 44.50 44.90 AJOELHA de elias SALTA
sentadoFrente 73.50 73.90 SENTADO
bordaV10 44.50 44.75 (< 5%: nomeado
borda04 44.50 44.75 (< 5%: nomeado
cabeloMao 15.50 15.90 regra 199
maoEncosta 44.50 44.75 encostando
arestaPorta 10.50 10.90 ARESTA
luzFraca 23.00 23.30 LUZ DO PAI fraca
luzHaloDentro 23.00 23.30 LUZ DO PAI fraca no halo
luzDois 23.00 23.30 LUZ DO PAI também
pedraCabeca 15.50 15.80 PEDRA rente
serioSorri 15.50 15.80 SÉRIO
cotoveloDentro 44.60 44.90 COTOVELO PARA DENTRO
medo 44.50 44.75 MEDO
bracoMenor 15.50 16.10 BRAÇO em "<"
bracoMenorLimite 15.50 16.10 BRAÇO em "<"
copaCabeca 44.50 44.90 COPA de arbusto atrás da cabeça de elias
copaCabecaLimite 44.50 44.90 COPA de arbusto atrás da cabeça de elias
maoPeito 44.50 44.80 MÃO NO PEITO de elias
maoPeitoLimite 44.50 44.80 MÃO NO PEITO de elias
costas 20.50 21.00 DE COSTAS
costasLimite 20.50 21.00 DE COSTAS
contraMao 20.50 20.90 CONTRÁRIO
segueFrente 44.50 44.90 SEGUIR: viuva
ombros 15.50 15.90 DUAS palmas
ombros1 15.50 15.90 palma para cima no QUADRIL
maoLonge 44.50 44.80 longe do braço
maoAlta 44.50 44.80 alta demais
bracoEsticado 44.50 44.80 ESTICADO
maoSalta135 41.40 41.70 MÃO esquerda de elias SALTA 5.1
bracosW135 15.50 15.80 BRAÇOS EM W: elias
punhosW135 15.50 15.90 PUNHOS ALTOS EM W: elias
cabecaSobre 44.50 44.75 CABEÇA SOBRE CABEÇA: viuva
ruaVazia 73.00 73.30 RUA VAZIA: filho
ruaBorda 73.00 73.30 cortado pela borda
objSolto 32.00 32.30 OBJETO SOLTO
objSoltoLimite 32.00 32.30 OBJETO SOLTO: o objeto a 3.1%
objBorda 52.00 52.30 da borda (< 5%: inteiro
objBordaLimite 52.00 52.30 a 4.9% da borda
objAr 52.00 52.30 OBJETO NO AR
objArLimite 52.00 52.30 com a base a 2.1 cm
poteCheio 52.00 52.30 POTE CHEIO antes
poteCheioLimite 52.00 52.30 nível 0.21 > 0.2
poteVazio 63.00 63.30 POTE VAZIO depois
poteVazioLimite 63.00 63.30 nível 0.89 < 0.9
azeiteDeitado 65.60 65.90 AZEITE NA HORIZONTAL
azeiteDeitadoLimite 65.60 65.90 69% vertical
bicoRosto 65.60 65.90 BICO perto do ROSTO
bicoRostoLimite 65.60 65.90 0.59 m (< 0.60
azeiteNaoChega 65.60 65.95 AZEITE NÃO CHEGA
azeiteNaoChegaLimite 65.60 65.95 NÃO CHEGA à tigela: 2.1 cm
ceuCinza 60.80 61.20 CÉU CINZA
ceuCinzaLimite 60.80 61.20 max−min 24.9
teleporte 45.80 46.10 TELEPORTE de elias
teleporteLimite 45.80 46.10 muda 10.05%
andaNoLugar 20.50 20.90 ANDA NO LUGAR
andaNoLugarLimite 20.50 20.90 ANDA NO LUGAR: viuva com o passo e 0.39 m/s
peleIgual 67.00 67.30 PELES IGUAIS
peleIgualLimite 67.00 67.30 PELES IGUAIS
propCortado 52.00 52.30 da borda (< 5%
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=2.50 TB=3.30 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=jumpCut78Limite TA=2.50 TB=3.30 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-170); echo "jumpCut78Limite => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=19.60 TB=21.40 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de viuva'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /Users/meu-box/.cache/videos-biblia-chat/v170/dips.XXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[30]"*) echo "dipsSintetico => quadro escuro $r";; *) echo "dipsSintetico => NÃO FALHOU ($r)";; esac; case "$S" in /Users/meu-box/.cache/videos-biblia-chat/v170/dips.*) rm -rf "$S";; esac
