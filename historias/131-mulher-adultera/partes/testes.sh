# sh historias/131-mulher-adultera/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/131-mulher-adultera
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 28.40 28.75 jesus cortado
citado 0.10 0.50 citado
antebracoX 28.40 28.75 EM X
quadril 28.40 28.75 QUADRIL
cotoveloVira 28.45 28.90 COTOVELO
piscaChave 28.40 28.60 PISCA
fala 28.40 28.75 FALA com olhos
brilho 55.6 56.5 brilho
brilhoCorte 12.60 13.10 BRILHO salta
cabecaFora 23.50 23.90 cabeça fora
palmaVertical 28.40 28.75 PALMA VERTICAL
fatia 17.60 17.85 FATIA
maosDadas 17.60 17.85 MÃOS de
maoCabeca 17.60 17.85 na cabeça de
bracoT 28.40 28.75 BRAÇO EM T
grupoPouco 17.50 18.00 GRUPO
ceuFaixa 11.00 11.40 céu cinza
palmaBarba 28.40 28.75 PALMA de
altZero 28.40 28.75 _alt = 0
figRosto 17.60 17.85 FIGURANTE fa2
jumpCut 44.30 44.90 JUMP CUT
jcRosto 20.35 20.70 JC2
tSentado 21.50 21.75 BRAÇO EM T SENTADO
k3Ate 6.06 6.14 PEDRA na mão de fa1 a
maoCai 49.00 49.60 ERGUIDA cai
poseSalta 49.20 49.60 POSE salta
surge 8.45 9.00 SURGE
citadoEscondido 0.10 0.50 CITADO jesus
bracoEnganchado 17.60 17.85 braços enganchados
peitoBaixo 28.40 28.90 MÃO NO PEITO de jesus baixa
rostoFig 17.60 17.85 ROSTO de fa2
translucido 17.60 17.85 TRANSLÚCIDO
tinge 55.5 56.5 COR DO ROSTO de mulher
tingeCorte 27.85 28.15 COR DO ROSTO de jesus
maoBarba 28.40 28.75 da própria cabeça
cabeca12 17.60 17.85 CABEÇAS DESENHADAS
rostoTodos 17.60 17.85 todos os cartões
objCortado 13.20 13.60 OBJETO-CHAVE
olhar 17.30 17.60 OLHAR
sentado 11.00 11.40 SENTADO
figuraLuz 28.40 28.75 FIGURA DE LUZ
letra 28.40 28.75 TRAÇOS
maoMeio 28.45 28.90 regra 197
gotaAntes 47.00 47.40 antes da concha
luzAntes 11.00 11.40 LUZ DIVINA
bebeVinho 11.00 11.25 BEBE o vinho
rubor 11.00 11.25 CORADO
caliceAlto 11.00 11.25 CÁLICE de fa1 acima
semJato 11.00 11.25 FONTE sem
jatoLonge 11.00 11.25 JATO não termina
jatoSemConcha 11.00 11.25 CONCHA
bebeLonge 11.00 11.25 BEBER: a mão de fa1 longe
bebeSeco 11.00 11.25 sem ÁGUA
gotaRosto 11.00 11.25 GOTA d'água no rosto
vendMoeda 25.20 25.45 VENDEDOR com as moedas
moedaSome 25.20 25.45 MOEDAS sumiram
semRecusa 25.20 25.45 RECUSA sem a palma
naoQueixo 25.20 25.45 QUEIXO
cestoCheio 11.00 11.25 CESTO VAZIO fora
cestoSorri 11.00 11.25 CESTO VAZIO com sorriso
ouveVira 43.00 43.40 OUVIR: mulher não olha
ouveReto 43.00 43.40 OUVIR: mulher sem erguer
almaSem 45.00 45.30 ALMA: o brilho
almaFrente 45.00 45.30 BRILHO DA ALMA
comeLonge 11.00 11.25 COME: o pão
semMordida 11.00 11.25 sem a MORDIDA
moedaDupla 11.00 11.25 MOEDAS em dois donos
gotasReta 47.00 47.40 FILA RETA
barbaPerto 11.00 11.25 contorno da própria cabeça
gola 28.40 28.90 GOLA
keysBuraco 21.40 21.70 fora da KEYS_I
gotaDisco 47.00 47.40 DISCO
bocaAntiga 11.00 11.25 contorno da própria cabeça
migalhaBoca 10.90 11.30 MIGALHAS caindo
paoQueixo 11.00 11.25 encosta no queixo
semSolas 21.60 22.00 sem o marcador
ajoelhaBaixo 11.00 11.40 35°
ajoelhaSalta 21.00 21.40 AJOELHA de jesus SALTA
sentadoFrente 50.00 50.40 SENTADO
bordaV10 17.60 17.85 (< 5%: nomeado
borda04 17.60 17.85 (< 5%: nomeado
cabeloMao 28.40 28.75 regra 199
maoEncosta 17.60 17.85 encostando
jesusBravo 48.00 48.30 JESUS com cara
medo 11.00 11.25 MEDO
cotoveloDentro 11.00 11.40 COTOVELO PARA DENTRO
arestaColuna 23.50 23.80 ARESTA
arcoCabeca 23.50 23.80 ARCO escuro
linhaRente 28.40 28.70 LINHA do templo rente
turbanteRente 10.30 10.60 LINHA do templo rente ao topo da cabeça de fa1
pedraBorda 13.20 13.50 PEDRA na mão de anc1 a
maoPeito128 11.00 11.25 MÃO NO PEITO de fa1
peitoLimite 11.00 11.25 MÃO NO PEITO de fa1
c2Peito 11.00 11.40 BRAÇO em "<"
copaCabeca 43.00 43.30 COPA de oliveira
andaContra 35.80 36.40 CONTRÁRIO
pedraErguida 13.20 13.50 PEDRA ERGUIDA
pedraLimite 13.20 13.50 PEDRA ERGUIDA
pedraSolta 13.20 13.50 sem estado
pedraSobe 35.45 35.95 SOBE
pedraDesvia 36.30 36.60 não cai reto
letra131 22.00 22.30 TRAÇO
tracoRabo 42.90 43.20 TRAÇO no chão
tracoLimite 39.30 39.60 TRAÇO no chão
sentadoPequeno 39.30 39.60 jesus pequeno
peNoRaio 22.20 22.50 o pé, junto do dedo
quina131 22.00 22.30 QUINA
dedoLonge 21.40 21.80 ponta do dedo
tracoPequeno 22.00 22.30 TRAÇOS pequenos
levantaPouco 26.70 27.40 LEVANTA
climaoSorri 34.20 34.60 CLIMÃO
perdaoCalmo 48.00 48.30 PERDÃO
alivioTriste 50.70 51.10 ALÍVIO
olhosCorte 44.30 44.70 OLHOS de mulher
L
# a partida (regra 38) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
# o jump cut entre planos (regra 78) também só existe no audit.mjs (o corte 22 → 23 com a câmera do fim do 22 deslocada de lado no 23)
r=$(TESTE=jumpCut78 TA=44.30 TB=44.90 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=35.00 TB=37.45 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de anc1'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v132/dips.XXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
