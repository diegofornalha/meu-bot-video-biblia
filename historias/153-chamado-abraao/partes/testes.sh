# sh historias/153-chamado-abraao/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   planos usados: 07 (Abrão de perto, 15,5–15,9), 13v (Abrão e Ló, 34,0–34,3), 01 (Abrão de perto, 1,0–1,7), 22 (o fim, 58,5–59,9), os cortes 01 → 02, 03 → 04, 06 → 07 e 13v → 14,
#   e os planos próprios de cada regra nova de 153 (A1–A8) — com o caso que falha e o caso NO LIMITE (regra 140)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/153-chamado-abraao
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 15.50 15.90 abrao cortado
citado 0.10 0.50 citado
antebracoX 15.50 15.90 EM X
quadril 15.50 15.90 QUADRIL
cotoveloVira 1.00 1.60 COTOVELO
piscaChave 15.55 15.75 PISCA
fala 15.50 15.90 FALA com olhos
brilho 59.00 59.80 brilho
brilhoCorte 14.60 15.20 BRILHO salta
cabecaFora 34.00 34.30 cabeça fora
palmaVertical 15.50 15.90 PALMA VERTICAL
fatia 34.00 34.25 FATIA
maosDadas 34.00 34.25 MÃOS de
maoCabeca 34.00 34.25 na cabeça de
bracoT 15.50 15.90 BRAÇO EM T
grupoPouco 31.50 31.75 GRUPO
ceuFaixa 15.50 15.90 céu cinza
palmaBarba 15.50 15.90 PALMA de
altZero 15.50 15.90 _alt = 0
figRosto 34.00 34.25 FIGURANTE lo
jumpCut 36.40 36.90 JUMP CUT
maoCai 36.20 36.80 ERGUIDA cai
poseSalta 36.40 36.80 mão direita de abrao anda
surge 36.40 37.10 SURGE
citadoEscondido 2.50 2.90 CITADO sarai
bracoEnganchado 34.00 34.25 braços enganchados
peitoBaixo 1.00 1.50 MÃO NO PEITO de abrao baixa
rostoFig 34.00 34.25 ROSTO de lo
translucido 34.00 34.25 TRANSLÚCIDO
tinge 59.00 59.90 COR DO ROSTO de abrao
tingeCorte 14.70 15.05 COR DO ROSTO de abrao
maoBarba 15.50 15.90 da própria cabeça
cabeca12 34.00 34.25 CABEÇAS DESENHADAS
rostoTodos 34.00 34.25 todos os cartões
olhar 9.60 9.90 OLHAR
naoSemPalma 15.50 15.80 sem a palma
naoPsiu 15.50 15.80 perto da cabeça
olhoCorte 2.35 2.55 OLHO DESENHADO de abrao
olhoSobrancelha 2.35 2.55 OLHO DESENHADO de abrao
sentado 34.00 34.25 SENTADO
figuraLuz 15.50 15.90 FIGURA DE LUZ
letra 15.50 15.90 TRAÇOS
maoMeio 15.58 16.10 regra 197
gotaAntes 1.00 1.40 antes da concha
luzAntes 34.00 34.30 LUZ DIVINA fora
luzCedo 6.45 6.58 LUZ DIVINA fora
bebeVinho 34.00 34.25 BEBE o vinho
rubor 34.00 34.25 CORADO
caliceAlto 34.00 34.25 CÁLICE de abrao acima
semJato 34.00 34.25 FONTE sem
jatoLonge 34.00 34.25 JATO não termina
jatoSemConcha 34.00 34.25 CONCHA
bebeLonge 34.00 34.25 BEBER: a mão de abrao longe
bebeSeco 34.00 34.25 sem ÁGUA
gotaRosto 34.00 34.25 GOTA d'água no rosto
vendMoeda 34.00 34.25 VENDEDOR com as moedas
moedaSome 34.00 34.25 MOEDAS sumiram
semRecusa 34.00 34.25 RECUSA sem a palma
naoQueixo 34.00 34.25 QUEIXO
cestoCheio 34.00 34.25 CESTO VAZIO fora
cestoSorri 34.00 34.25 CESTO VAZIO com sorriso
ouveVira 34.00 34.40 OUVIR: abrao não olha
ouveReto 34.00 34.40 OUVIR: abrao sem erguer
almaSem 59.10 59.40 ALMA: o brilho
almaFrente 59.10 59.40 BRILHO DA ALMA
comeLonge 34.00 34.25 COME: o pão
semMordida 34.00 34.25 sem a MORDIDA
moedaDupla 34.00 34.25 MOEDAS em dois donos
gotasReta 1.00 1.40 FILA RETA
barbaPerto 34.00 34.25 contorno da própria cabeça
gola 1.00 1.50 GOLA
keysBuraco 39.20 39.60 fora da KEYS_I
gotaDisco 1.00 1.40 DISCO
bocaAntiga 34.00 34.25 contorno da própria cabeça
migalhaBoca 33.90 34.30 MIGALHAS caindo
paoQueixo 34.00 34.25 encosta no queixo
semSolas 34.00 34.40 sem o marcador
ajoelhaBaixo 34.00 34.40 35°
ajoelhaSalta 34.00 34.40 AJOELHA de abrao SALTA
sentadoFrente 59.00 59.40 SENTADO
bordaV10 34.00 34.25 (< 5%: nomeado
borda04 34.00 34.25 (< 5%: nomeado
cabeloMao 15.50 15.90 regra 199
maoEncosta 34.00 34.25 encostando
arestaPorta 8.50 8.90 ARESTA
luzFraca 1.00 1.30 LUZ DO PAI fraca
luzHaloDentro 1.00 1.30 LUZ DO PAI fraca no halo
luzDois 1.00 1.30 LUZ DO PAI também
pedraCabeca 15.50 15.80 PEDRA rente
serioSorri 15.50 15.80 SÉRIO
cotoveloDentro 34.10 34.40 COTOVELO PARA DENTRO
medo 34.00 34.25 MEDO
bracoMenor 15.50 16.10 BRAÇO em "<"
bracoMenorLimite 15.50 16.10 BRAÇO em "<"
copaCabeca 34.00 34.40 COPA de arbusto atrás da cabeça de abrao
copaCabecaLimite 34.00 34.40 COPA de arbusto atrás da cabeça de abrao
maoPeito 34.00 34.30 MÃO NO PEITO de abrao
maoPeitoLimite 34.00 34.30 MÃO NO PEITO de abrao
costas 58.50 59.00 DE COSTAS
costasLimite 58.50 59.00 DE COSTAS
contraMao 19.00 19.40 CONTRÁRIO
segueFrente 27.00 27.40 SEGUIR: sarai
ombros 15.50 15.90 DUAS palmas
ombros1 15.50 15.90 palma para cima no QUADRIL
maoLonge 34.00 34.30 longe do braço
maoAlta 34.00 34.30 alta demais
bracoEsticado 34.00 34.30 ESTICADO
maoSalta135 1.40 1.70 MÃO esquerda de abrao SALTA 5.1
bracosW135 15.50 15.80 BRAÇOS EM W: abrao
punhosW135 15.50 15.90 PUNHOS ALTOS EM W: abrao
cabecaSobre 34.00 34.25 CABEÇA SOBRE CABEÇA: lo
ruaVazia 56.00 56.30 RUA VAZIA: lo
ruaBorda 56.00 56.30 cortado pela borda
luzRedonda 7.20 7.50 LUZ DE DEUS REDONDA
luzRedondaLimite 7.20 7.50 comprimento 1.98
luzDentro 7.20 7.50 nasce DENTRO
luzDentroLimite 7.20 7.50 nasce DENTRO do quadro (0.99
luzFrente 7.20 7.50 LUZ DE DEUS NA FRENTE
luzFrenteLimite 7.20 7.50 (a 0.10 m do cartão
semReacao 7.50 7.80 NÃO REAGE
semReacaoLimite 7.50 7.80 olha 0.39
luzFraca153 7.20 7.50 LUZ DE DEUS quase invisível
luzFraca153Limite 7.20 7.40 (ganho 39
altarDesce 42.90 43.30 ALTAR DIMINUI
altarBorda 42.00 42.30 OBJETO-CHAVE ALTAR1
altarBordaLimite 42.00 42.30 OBJETO-CHAVE ALTAR1 a 4.9%
pilhaBorda 42.00 42.30 OBJETO-CHAVE PILHA1
altar2Borda 51.00 51.30 OBJETO-CHAVE ALTAR2
altarDesceLimite 42.90 43.30 ALTAR DIMINUI: 9 → 8
pedraMuito 42.10 42.40 PEDRA SOLTA
pedraMuito19 49.20 49.60 PEDRA SOLTA
pedraLonge19 49.20 49.60 PEDRA SOLTA: a pedra a 3.1%
pedraLonge 42.10 42.40 PEDRA SOLTA: a pedra a 3.1%
tendaDesce 47.55 48.00 TENDA BAIXA
tendaDesceLimite 47.55 47.80 TENDA BAIXA
cordaLonge 47.00 47.30 CORDA SOLTA: a mão de abrao a 3.1%
cordaMuito 47.00 47.30 CORDA SOLTA
andaNoLugar 58.50 58.90 ANDA NO LUGAR
andaNoLugarLimite 58.50 58.90 0.39 m/s
peleIgual 31.50 31.80 PELES IGUAIS
peleIgualLimite 31.50 31.80 PELES IGUAIS
luzNaoChega 40.40 40.70 LUZ NÃO CHEGA
luzNaoChegaLimite 40.40 40.70 (0.31 m
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=7.50 TB=8.60 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=18.06 TB=21.93 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de abrao'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v154/dips.XXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[30]"*) echo "dipsSintetico => quadro escuro $r";; *) echo "dipsSintetico => NÃO FALHOU ($r)";; esac   # [rev 1] exige o quadro 30 (o preto posto no sintético), não qualquer saída; case "$S" in /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v154/dips.*) rm -rf "$S";; esac
