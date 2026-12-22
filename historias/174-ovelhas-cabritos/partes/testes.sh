# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [174] Os herdados de 165 REMAPEADOS para os planos da 174:
#   o corpo SOZINHO e parado = o VELHO no 25 (ajoelhado com a tigela, 55,62–58,95: os tempos de 165 + 39,32 s); o corte com a MESMA pessoa dos dois lados = 22 → 23 (o PAI, 50,90:
#   + 8,02 s); a luz que cresce, o glow no chão, a MD e a luz da mente = o velho no 16 (38,25–39,0); dois lado a lado (mãos dadas, glow duro) = o fiel e a vizinha no 13; o
#   "você" = o vizinho no 12 (mão ESQUERDA: alvos espelhados); a OL = o Rei no 07; a E9 = o Rei no 09 e no 27; a R1 = o colega no 19; o OB = o rebanho no 06; os pés na
#   cabeça = o pai atrás do colega no 04. RETIRADOS por falta de cena (as regras ficam na AUDIT): VC (ninguém "vira a cara"), o PARAÍSO/PZ e a DE (não há coluna de luz:
#   a luz do Reino é o contraluz de 150), PR (perseguição), as bem-aventuranças menos a tigela (chora, manso, justiça, herdar, saciado), CS (consolo), PZ (paz), SE (Jesus
#   senta no 07 de 165: aqui a TR da 174) e AP (apontar o morro). Os [174] no fim (TR, SP, CB, ND, AF, VE: cada regra com o caso que falha e o caso no LIMITE EXATO).
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/174-ovelhas-cabritos $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 55.92 56.32 cortado
citado 0 0.6 citado
antebracoX 55.92 56.32 EM X
bracosX 55.92 56.32 BRAÇOS EM X
quadril 55.92 56.52 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 55.92 56.32 fala(
brilho 55.72 56.52 brilho
brilhoCorte 6.9 7.5 BRILHO salta
cabecaFora 55.92 56.32 cabeça fora
fatia 55.92 56.42 FATIA
cabecas 55.92 56.42 CABEÇAS DESENHADAS
translucido 55.92 56.42 TRANSLÚCIDO
tinge 55.72 56.32 COR DO ROSTO de povo1
tingeCorte 50.72 51.12 COR DO ROSTO de pai
jumpCut 50.72 51.12 JUMP CUT
exprCorte 50.72 51.12 EXPRESSÃO
olhosCorte 50.72 51.12 OLHOS de pai
olhoCorte 50.72 51.12 OLHO DESENHADO de pai
poseSalta 50.52 51.12 ERGUIDA cai
maoBarba 55.92 56.32 própria cabeça
maoBarbaAberto 55.92 56.42 de povo1 a 3.0% do contorno
maoMeio 55.92 56.62 no meio
brilhoLonge 38.3 38.7 longe dele
sentado 55.92 56.32 SENTADO
ajoelhadoFora 55.92 56.32 AJOELHADO fora
luzFrente 38.3 38.7 LUZ NA FRENTE
raiva 55.92 56.32 raiva
figuraLuz 55.92 56.32 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 55.92 56.32 apontado
poseSalta61 50.52 51.12 ERGUIDA cai
jumpCut14 50.72 51.12 JUMP CUT
jumpCutAngulo 50.72 51.12 mesmo ângulo
jumpCutAnguloLimite 50.72 51.12 mesmo ângulo
arestaCenario 55.92 56.32 ARESTA de cenário
arestaDentro 55.92 56.32 ARESTA de cenário vertical
arestaMeioEscondida 55.92 56.32 ARESTA de cenário vertical
arestaHorizontal 55.92 56.32 ARESTA de cenário horizontal
poseSaltaBaixa 50.52 51.12 POSE salta
maoPeito 55.92 56.32 MÃO NO PEITO de povo1
maoPeitoLimite 55.92 56.32 MÃO NO PEITO de povo1
bracoMenor 55.92 56.32 BRAÇO em "<"
bracoMenorLimite 55.92 56.32 BRAÇO em "<"
copaCabeca 55.82 56.22 COPA de arbusto atrás da cabeça de povo1
copaCabecaLimite 55.82 56.22 COPA de arbusto atrás da cabeça de povo1
maoSalta 55.82 56.22 SALTA
maoSaltaLimite 55.82 56.22 SALTA
bracosW 55.92 56.32 BRAÇOS EM W
bracosWLimite 55.92 56.32 BRAÇOS EM W
punhosW 55.92 56.32 PUNHOS ALTOS EM W
punhosWLimite 55.82 56.12 PUNHOS ALTOS EM W
punhosJuntos 55.92 56.32 PUNHOS JUNTOS
punhosJuntosLimite 55.92 56.32 PUNHOS JUNTOS
darOmbros 55.92 56.32 palma para cima no QUADRIL
darOmbrosLimite 55.92 56.32 palma para cima no QUADRIL
darOmbros2Limite 55.92 56.32 DUAS palmas
maosDadas 30.5 30.8 de mãos dadas
glowChao 38.3 38.5 GLOW CORTADO NO CHÃO
glowChaoLimite 38.3 38.5 GLOW CORTADO NO CHÃO: degrau de 8
naoCinto 55.92 56.42 PALMA DO NÃO no CINTO: povo1
naoCintoLimite 55.77 56.42 PALMA DO NÃO no CINTO: povo1 com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 30 30.4 GLOW COM BORDA DURA
glowDuroLimite 30 30.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaFilho 43.4 43.8 RAIVA no rosto de colega
peleServo 55.92 56.32 PELE de servo fora da faixa
peleServoLimite 55.92 56.32 PELE de servo fora da faixa (-30.
jesusSorri 21.2 21.6 EXPRESSÃO de jesus proibida
jesusCalmo 60.6 61 EXPRESSÃO de jesus proibida
naoOi 55.92 56.12 PALMA "OI": a palma de pé de povo1
naoOiLimite 55.92 56.12 PALMA "OI": a palma de pé de povo1 30.0
cruzaOutro 55.92 56.32 BRAÇOS CRUZADOS em povo1
peleSac 55.82 56.22 PELE de sac fora da faixa
peleSacLimite 55.82 56.22 PELE de sac fora da faixa (-30.
grupoEscuro 55.82 56.22 PELE: os humildes
grupoEscuroLimite 55.82 56.22 PELE: os humildes 10.
grupoClaro 55.82 56.22 mais escuro que o grupo familia
grupoClaroLimite 55.82 56.22 mais escuro que o grupo familia
semSacEscuro 55.82 56.22 nenhum sacerdote abaixo
semSacEscuroLimite 55.82 56.22 nenhum sacerdote abaixo
semHumClaro 55.82 56.22 nenhum humilde acima
semHumClaroLimite 55.82 56.22 nenhum humilde acima
luzMenteFraca 38.9 39.12 LUZ atrás de povo1 fraca
luzMenteLimite 38.9 39.12 LUZ atrás de povo1 fraca
peleMau 55.92 56.12 PELE de mau fora da faixa
peleMauLimite 55.92 56.12 PELE de mau fora da faixa (-30.
olhaNao 15.75 17.9 OLHA: jesus não vira para o alvo
olhaLimite 15.75 17.9 OLHA: jesus não vira para o alvo (look·dir 0.299
olhaJaLimite 15.75 17.9 OLHA: jesus já começa olhando para o lado do alvo (look·dir 0.001
tuDentro 28.3 28.6 VOCÊ: a palma de vizinho não sai para o lado
tuLimite 28.3 28.6 VOCÊ: a palma de vizinho não sai para o lado (o punho 29.99
tuSemConcha 28.3 28.6 VOCÊ: vizinho sem a palma em concha
tuLado 28.3 28.6 VOCÊ: a palma de vizinho vai para o lado OPOSTO
mudaPouco 37.2 39.12 MUDA: a luz atrás de povo1 cresce só
mudaLimite 37.2 39.12 MUDA: a luz atrás de povo1 cresce só 7.
pelePerde 55.82 56.22 PELE: quem fica pior
pelePerdeLimite 55.82 56.22 PELE: quem fica pior (outros e magos) -10.
peleBab 55.82 56.22 PELE: babilônios e judeus
peleBabLimite 55.82 56.22 PELE: babilônios e judeus a -10.
objBorda 13.5 13.9 OBJETO DO VERBO o rebanho a menos de 5% da borda
objBordaLimite 13.5 13.9 OBJETO DO VERBO o rebanho a menos de 5% da borda (x
teleporte 50.77 51.02 TELEPORTE de pai no corte 22 retrucar → 23 quando nao
teleporteLimite 50.77 51.02 TELEPORTE de pai no corte 22 retrucar → 23 quando nao (mesmo ângulo
peleRej 55.82 56.22 PELE: quem rejeita/briga
peleRejLimite 55.82 56.22 PELE: quem rejeita/briga -10.
pelePobre 55.82 56.22 PELE: o pobre
pelePobreLimite 55.82 56.22 PELE: o pobre -10.
baTigela 57.22 57.62 BEM-AVENTURANÇA "pobre": povo1 sem a tigela
fpPes 9 9.4 PÉS NA CABEÇA: os pés de pai
fpLimite 9 9.4 PÉS NA CABEÇA: os pés de pai a 4.9950%
otAsas 55.82 56.22 BRAÇO EM T com a mão no ombro: povo1
otLimite 55.82 56.22 BRAÇO EM T com a mão no ombro: povo1 esquerdo (cotovelo 59.9999
tgEscondida 56.82 57.22 TIGELA de povo1 fora do quadro ou escondida
tgPequena 56.82 57.22 TIGELA de povo1 pequena
tgLimite 56.82 57.22 TIGELA de povo1 pequena: 7.99
tgClaro 56.82 57.22 TIGELA de povo1 com o interior claro: a parede de dentro só 0.0000
tgClaroLimite 56.82 57.22 TIGELA de povo1 com o interior claro: a parede de dentro só 39.9999
tgCentro 56.82 57.22 TIGELA de povo1 com o CENTRO CLARO
tgCentroLimite 56.82 57.22 TIGELA de povo1 com o CENTRO CLARO: o fundo 0.0001 acima da parede
tgTras 56.82 57.22 TIGELA de povo1 com a BORDA DE TRÁS atrás do cartão (-20.0000
tgTrasLimite 56.82 57.22 TIGELA de povo1 com a BORDA DE TRÁS atrás do cartão (-0.0500
tgPele 56.82 57.22 TIGELA de povo1 da cor da PELE: o exterior só 0.0000
tgPeleLimite 56.82 57.22 TIGELA de povo1 da cor da PELE: o exterior só 39.9999
trFora 10.0 10.4 TRONO: jesus sentado FORA do assento
trForaLimite 10.0 10.4 TRONO: jesus sentado FORA do assento (a 0.0201
trSemTrono 10.0 10.4 TRONO: jesus sentado sem o trono no quadro
trBraco 10.0 10.4 do trono fora do quadro
trBracoLimite 10.0 10.4 TRONO: o braço direito do trono fora do quadro
s196Frente 10.0 10.4 de FRENTE: a câmera a 0.0000° da frente
s196Baixa 10.0 10.4 de FRENTE: a câmera só 20.0000° acima
s196GiroLimite 10.0 10.4 de FRENTE: a câmera a 44.9999° da frente
s196ElevLimite 10.0 10.4 de FRENTE: a câmera só 34.9999° acima
trCobre 10.0 10.4 TRONO: o assento
trCobreLimite 10.0 10.4 TRONO: o assento 73.3333% coberto
trAntes 4.6 5.0 TRONO: jesus já sentado antes do verbo
trAntesLimite 4.6 5.0 TRONO: jesus já sentado antes do verbo (sd 0.0101
trNaoSenta 6.2 6.6 TRONO: jesus não está sentado
trNaoSentaLimite 6.2 6.6 TRONO: jesus não está sentado (sd 0.9899
spJa 13.17 13.4 REBANHO já começa separado
spJaLimite 13.17 13.4 REBANHO já começa separado
spOvelha 14.45 14.85 REBANHO: uma ovelha à ESQUERDA do Rei
spOvelhaLimite 14.45 14.85 REBANHO: uma ovelha à ESQUERDA do Rei depois de "ovelhas pra direita" (-0.0000
spBode 15.5 15.7 REBANHO: um bode à DIREITA do Rei
spBodeLimite 15.5 15.7 REBANHO: um bode à DIREITA do Rei depois de "bodes pra esquerda" (0.0000 px
spBorda 13.3 13.6 REBANHO: ovelha a
spBordaLimite 13.3 13.6 REBANHO: ovelha a 4.9950%
spFrente 13.3 13.6 de FRENTE/COSTAS
spFrenteLimite 13.3 13.6 (o corpo a 44.9999
cbPele 1.0 1.4 PELE: os da esquerda
cbPeleLimite 1.0 1.4 PELE: os da esquerda -10.0005
cbBode 1.0 1.4 PELAGEM: o bode
cbBodeLimite 1.0 1.4 PELAGEM: o bode -10.0000
ndSegura 45.2 46.0 NÃO DERAM: povo1 com pão na mão
ndOlha 45.2 46.0 NÃO DERAM: colega olha para povo1
ndOlhaLimite 45.2 46.0 NÃO DERAM: colega olha para povo1 (look·dir 0.0001
ndPerto 45.2 46.5 NÃO DERAM: colega se APROXIMA de povo1
ndPertoLimite 45.2 46.5 NÃO DERAM: colega se APROXIMA de povo1
afPerto 43.5 44.4 AFASTAMENTO: colega não anda para LONGE do Rei
afPertoLimite 43.5 44.4 AFASTAMENTO: colega não anda para LONGE do Rei (0.0000
afRosto 43.5 44.2 AFASTAMENTO: colega sem o rosto triste
afRostoLimite 43.5 43.85 AFASTAMENTO: colega sem o rosto triste
afLuz 43.4 43.8 luz/fogo aceso no plano do afastamento
afLuzLimite 43.4 43.8 luz/fogo aceso no plano do afastamento
afMedo 65.0 65.4 CASTIGO/SUSTO: pai com o rosto 'medo'
afChoque 65.0 65.4 CASTIGO/SUSTO: pai com o rosto 'falaChoque'
veParado 18.0 18.9 VINDE: fiel não anda para PERTO do Rei
veParadoLimite 18.0 18.9 VINDE: fiel não anda para PERTO do Rei (0.0000
veSorri 18.0 18.9 VINDE: fiel sem o sorriso
veSorriLimite 18.0 18.75 VINDE: fiel sem o sorriso
L
# o mesmo da N2 com 6 quadros (naoCinto6) NÃO pode acusar (a conta é UMA por quadro)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/174-ovelhas-cabritos naoCinto6 55.77 56.42 2>&1 | grep -c "PALMA DO NÃO no CINTO"); echo "naoCinto6 (precisa 0) => $r"
