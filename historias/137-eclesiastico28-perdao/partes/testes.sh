# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os herdados de 128/133 REMAPEADOS para os planos da 137;
#   os [137] no fim (cada regra nova com o caso no LIMITE). Retirados por falta de cena: o FEIXE de 108/118/123, a OFERTA, o PASSO e a DÚVIDA de 128, e os de 133 do pão,
#   da bolsa, da tigela, das tábuas/rocha e do contraplano (nenhum desses adereços/marcas na 137)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/137-eclesiastico28-perdao $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 32.0 32.4 cortado
citado 0 0.6 citado
antebracoX 32.0 32.4 EM X
bracosX 32.0 32.4 BRAÇOS EM X
quadril 32.0 32.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 32.0 32.4 fala(
brilho 31.8 32.6 brilho
brilhoCorte 13.9 14.4 BRILHO salta
cabecaFora 50.0 50.4 cabeça fora
fatia 32.0 32.5 FATIA
cabecas 32.0 32.5 CABEÇAS DESENHADAS
translucido 32.0 32.5 TRANSLÚCIDO
tinge 36.8 37.4 COR DO ROSTO de sabio
tingeCorte 26.2 26.6 COR DO ROSTO de sabio
jumpCut 26.2 26.6 JUMP CUT
exprCorte 26.2 26.6 EXPRESSÃO
olhosCorte 26.2 26.6 OLHOS de sabio
olhoCorte 26.2 26.6 OLHO DESENHADO de sabio
poseSalta 26.0 26.6 ERGUIDA cai
maoBarba 32.0 32.4 própria cabeça
maoBarbaAberto 32.0 32.5 de sabio a 3.0% do contorno
maoMeio 32.0 32.7 no meio
brilhoLonge 59.0 59.4 longe dele
seguraLonge 48.0 48.4 longe de sabio
bordaObj 13.0 13.4 5% da borda
sentado 32.0 32.4 SENTADO
ajoelhadoFora 32.0 32.4 AJOELHADO fora
luzFrente 59.0 59.4 LUZ NA FRENTE
raiva 32.0 32.4 raiva
figuraLuz 32.0 32.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 32.0 32.4 apontado
penaAr 13.0 13.4 PENA solta
poseSalta61 26.0 26.6 ERGUIDA cai
jumpCut14 26.2 26.6 JUMP CUT
jumpCutAngulo 26.2 26.6 mesmo ângulo
jumpCutAnguloLimite 26.2 26.6 mesmo ângulo
roloCortado 13.0 13.4 PERGAMINHO cortado
arestaCenario 32.0 32.4 ARESTA de cenário
arestaDentro 20.0 20.4 ARESTA de cenário vertical
arestaMeioEscondida 20.0 20.4 ARESTA de cenário vertical
arestaHorizontal 32.0 32.4 ARESTA de cenário horizontal
poseSaltaBaixa 26.0 26.6 POSE salta
lamparina 20.0 20.4 LAMPARINA
k3Pena 0.3 0.7 a PENA a
k3PenaLimite 0.3 0.7 a PENA a
k3PergLimite 13.0 13.4 o PERGAMINHO a
luzMenteFraca 59.0 59.2 LUZ atrás de homem fraca
luzMenteLimite 59.0 59.2 LUZ atrás de homem fraca
maoPeito 32.0 32.4 MÃO NO PEITO de sabio
maoPeitoLimite 32.0 32.4 MÃO NO PEITO de sabio
bracoMenor 32.0 32.4 BRAÇO em "<"
bracoMenorLimite 32.0 32.4 BRAÇO em "<"
copaCabeca 23.0 23.4 COPA de arbusto atrás da cabeça de sabio
copaCabecaLimite 23.0 23.4 COPA de arbusto atrás da cabeça de sabio
maoSalta 32.4 32.8 SALTA
maoSaltaLimite 32.4 32.8 SALTA
bracosW 32.0 32.4 BRAÇOS EM W
bracosWLimite 32.0 32.4 BRAÇOS EM W
punhosW 23.0 23.4 PUNHOS ALTOS EM W
punhosWLimite 23.2 23.5 PUNHOS ALTOS EM W
punhosJuntos 23.0 23.4 PUNHOS JUNTOS
punhosJuntosLimite 23.0 23.4 PUNHOS JUNTOS
darOmbros 23.0 23.4 palma para cima no QUADRIL
darOmbrosLimite 23.0 23.4 palma para cima no QUADRIL
darOmbros2Limite 23.0 23.4 DUAS palmas
ombro10 56.2 56.6 MÃO NO OMBRO
maosDadas 54.0 54.4 de mãos dadas
nichoLimite 20.0 20.3 CENÁRIO FATIADO: o nicho
vasoAntes 6.0 6.3 CENÁRIO FATIADO: o vaso
vasoLimite 5.0 5.3 CENÁRIO FATIADO: o vaso
tinteiroLimite 5.0 5.3 CENÁRIO FATIADO: o tinteiro
pergaminhoLimite 5.0 5.3 CENÁRIO FATIADO: o pergaminho
glowChao 59.0 59.4 GLOW CORTADO NO CHÃO
glowChaoLimite 59.0 59.4 GLOW CORTADO NO CHÃO: degrau de 8
quietoFala 20.0 20.4 QUIETO: sabio fala
quietoMaoLimite 20.0 20.4 QUIETO: sabio com a mão erguida
quietoOlharLimite 20.0 20.4 QUIETO: sabio não desvia o olhar (look 0.30)
quietoCabecaLimite 20.0 20.4 QUIETO: a cabeça de sabio não vira para longe (cabeca 3.0)
quietoQueixoLimite 20.0 20.4 QUIETO: sabio sem baixar o rosto (queixo 0.15
trancaSemMao 48.0 48.4 TRANCA anda sem a mão do sábio (100
trancaMaoLimite 48.0 48.4 TRANCA anda sem a mão do sábio (2.5
trancaSemApoio 50.0 50.4 TRANCA SEM APOIO
trancaAbertaLimite 50.0 50.4 TRANCA não trancada
casaNaoBaixa 41.86 43.0 LUZ DA CASA não baixa
casaLimite 41.86 43.0 LUZ DA CASA não baixa: o quadro escureceu só 11.
naoCinto 37.7 38.2 PALMA DO NÃO no CINTO: sabio
naoCintoLimite 37.7 38.2 PALMA DO NÃO no CINTO: sabio com a palma aberta e o punho abaixo de v 540 por 7 quadros
naoMaoErguida 37.5 38.0 NÃO com a mão direita de sabio ERGUIDA (v 559
naoSemBalanco 34.2 36.0 NÃO sem a negação de cabeça: sabio (nega máx. 0.00
naoBalancoLimite 37.4 38.4 NÃO sem a negação de cabeça: sabio (nega máx. 7.99
palmaOi 37.7 38.0 PALMA "OI"
palmaOiLimite 37.7 38.0 PALMA "OI": a palma de pé de sabio 30.
maoNoCorpo 56.3 56.6 MÃO NO CORPO: a mão direita de homem sobre o tronco/quadril de vizinho
maoNoCorpoLimite 56.3 56.6 MÃO NO CORPO: a mão direita de homem sobre o tronco/quadril de vizinho (u 175.0, v 501.5
ombroLimite 56.3 56.6 MÃO NO OMBRO longe do ombro: homem a 3.0%
bracoReto 56.2 56.8 BRAÇO RETO: o braço direito de homem
bracoRetoLimite 56.3 56.8 BRAÇO RETO: o braço direito de homem erguido com o cotovelo a 160.5° por 7 quadros
cotoveloAlto 56.3 56.6 COTOVELO NO OMBRO: no toque, o cotovelo direito de homem
cotoveloAltoLimite 56.3 56.6 COTOVELO NO OMBRO: no toque, o cotovelo direito de homem em v 454.9
glowDuro 50.0 50.4 GLOW COM BORDA DURA
glowDuroLimite 50.0 50.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
afastaLimite 41.8 41.84 AFASTAR: os amigos se afastam só 33
afastaOlharLimite 41.2 41.6 AFASTAR: homem não vira o rosto para longe de vizinho (look -0.30)
cochichoLonge 39.0 39.4 COCHICHO longe
cochichoLimite 39.0 39.4 COCHICHO longe: os rostos a 1.30
cochichoOlharLimite 39.0 39.4 COCHICHO: falador não olha para vizinho (look -0.30)
raivaHomem 34.0 34.4 RAIVA no rosto de homem
solCinza 23.0 23.4 PÔR DO SOL
solLimite 23.0 23.4 PÔR DO SOL sem cor quente: R − B 39
portaFatiada 5.0 5.4 PORTA FATIADA
portaLimite 50.0 50.4 PORTA FATIADA
peleEscura 7.0 7.4 PELE de homem fora da faixa
peleLimite 7.0 7.4 PELE de homem fora da faixa (-30.
L
