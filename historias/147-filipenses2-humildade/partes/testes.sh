# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [147] os herdados de 143 REMAPEADOS para os planos da 147
#   (Paulo 01/04/05/06/09/18/23 · Filipos 02/03/07 · o corte com as MESMAS pessoas 02 → 03, medido no FIEL) e os [147] de testeQuebra4 no fim (J1–J5, cada um no LIMITE).
#   (retirados por falta de cena: E2 contraplano — não há contraplano — e L2 leitura — ninguém lê carta; as regras continuam na AUDIT)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/147-filipenses2-humildade $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 11.6 12.0 cortado
citado 0 0.6 citado
antebracoX 42.9 43.3 EM X
bracosX 42.9 43.3 BRAÇOS EM X
quadril 53.3 53.9 QUADRIL
piscaChave 20.2 20.5 PISCA
fala 11.6 12.1 fala(
brilho 42.8 43.6 brilho
brilhoCorte 12.6 13.2 BRILHO salta
cabecaFora 54.9 55.3 cabeça fora
fatia 42.9 43.4 FATIA
cabecas 42.9 43.4 CABEÇAS DESENHADAS
translucido 42.9 43.4 TRANSLÚCIDO
tinge 53.7 54.4 COR DO ROSTO de paulo
tingeCorte 4.3 4.8 COR DO ROSTO de fiel
jumpCut 4.3 4.8 JUMP CUT
exprCorte 4.3 4.8 EXPRESSÃO
olhosCorte 4.3 4.8 OLHOS de fiel fechados → abertos
olhoCorte 4.3 4.8 OLHO DESENHADO de fiel
poseSalta 4.1 4.8 ERGUIDA cai
maoBarba 53.7 54.1 própria cabeça
maoBarbaAberto 42.9 43.4 própria cabeça
maoMeio 53.3 54.0 no meio
brilhoLonge 54.9 55.3 longe dele
seguraLonge 0.3 0.8 longe de paulo
bordaObj 53.3 53.7 5% da borda
sentado 53.3 53.7 SENTADO
ajoelhadoFora 42.9 43.3 AJOELHADO fora
luzFrente 54.9 55.3 LUZ NA FRENTE
raiva 42.9 43.3 raiva
figuraLuz 42.9 43.3 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 42.9 43.3 apontado
penaAr 53.3 53.7 PENA solta
penaLonge 0.3 0.7 PENA fora
poseSalta61 4.1 4.8 ERGUIDA cai
jumpCut14 4.3 4.8 JUMP CUT
jumpCutAngulo 4.3 4.8 mesmo ângulo
jumpCutAnguloLimite 4.3 4.8 mesmo ângulo
jcFielTamLimite 4.3 4.8 JUMP CUT de fiel no corte 02 unida → 03 comunidade (tamanho
jcFielDeslLimite 4.3 4.8 JUMP CUT de fiel no corte 02 unida → 03 comunidade (tamanho
jcFielAngDeslLimite 4.3 4.8 JUMP CUT de fiel no corte 02 unida → 03 comunidade (regra 78
roloCortado 53.3 53.7 PERGAMINHO cortado
arestaCenario 54.9 55.3 ARESTA de cenário
arestaDentro 42.9 43.3 ARESTA de cenário vertical
arestaMeioEscondida 42.9 43.3 ARESTA de cenário vertical
arestaHorizontal 54.9 55.3 ARESTA de cenário horizontal
poseSaltaBaixa 4.1 4.8 POSE salta
lamparina 42.9 43.3 LAMPARINA
k3Pena 0.3 0.7 a PENA a
k3PenaLimite 0.3 0.7 a PENA a
k3PergLimite 7.6 8.0 o PERGAMINHO a
luzMenteFraca 11.6 11.8 LUZ atrás de paulo fraca
luzMenteLimite 11.6 11.8 LUZ atrás de paulo fraca
luz12Limite 53.4 53.6 LUZ atrás de paulo fraca
luzDentroLimite 53.0 53.2 LUZ atrás de paulo fraca
luz04Limite 10.8 11.0 LUZ atrás de paulo fraca
maoPeito 42.9 43.3 MÃO NO PEITO de paulo
maoPeitoLimite 42.9 43.3 MÃO NO PEITO de paulo
bracoMenor 14.6 15.0 BRAÇO em "<"
bracoMenorLimite 14.6 15.0 BRAÇO em "<"
copaCabeca 3.3 3.7 COPA de arbusto atrás da cabeça de fiel
copaCabecaLimite 3.3 3.7 COPA de arbusto atrás da cabeça de fiel
maoSalta 53.7 54.1 SALTA
maoSaltaLimite 53.7 54.1 SALTA
bracosW 42.9 43.3 BRAÇOS EM W
bracosWLimite 42.9 43.3 BRAÇOS EM W
punhosW 19.0 19.4 PUNHOS ALTOS EM W
punhosWLimite 19.0 19.4 PUNHOS ALTOS EM W
punhosJuntos 19.0 19.4 PUNHOS JUNTOS
punhosJuntosLimite 19.0 19.4 PUNHOS JUNTOS
darOmbros 19.0 19.4 palma para cima no QUADRIL
darOmbrosLimite 19.0 19.4 palma para cima no QUADRIL
darOmbros2Limite 19.0 19.4 DUAS palmas
ombro10 3.3 3.7 MÃO NO OMBRO
maosDadas 5.2 5.6 de mãos dadas
prateleira 1.0 1.4 CENÁRIO FATIADO
nichoLimite 42.9 43.2 CENÁRIO FATIADO: o nicho
vasoAntes 54.9 55.2 CENÁRIO FATIADO: o vaso
vasoLimite 54.9 55.2 CENÁRIO FATIADO: o vaso
tinteiroLimite 54.9 55.2 CENÁRIO FATIADO: o tinteiro
pergaminhoLimite 54.9 55.2 CENÁRIO FATIADO: o pergaminho
glowChao 10.7 11.0 GLOW CORTADO NO CHÃO
glowChao 53.5 53.8 GLOW CORTADO NO CHÃO
glowChaoLimite 10.7 11.0 GLOW CORTADO NO CHÃO: degrau de 8
glowChaoLimite 53.5 53.8 GLOW CORTADO NO CHÃO: degrau de 8
criancaEscala 13.5 13.8 CRIANÇA com escala 0.8000
criancaEscalaLimite 13.5 13.8 CRIANÇA com escala 0.7251
crianca2Escala 13.5 13.8 CRIANÇA 2 com escala 0.8000
crianca2EscalaLimite 13.5 13.8 CRIANÇA 2 com escala 0.7251
ombroTodos 3.3 3.7 MÃO NO OMBRO de fiel longe
ombroTodosLimite 3.3 3.7 MÃO NO OMBRO de fiel longe
ombroBarra 3.3 3.7 em BARRA
ombroBarraLimite 3.3 3.7 em BARRA
bracoAlto 20.0 20.3 BRAÇO DOBRADO NO ALTO
bracoAltoLimite 20.0 20.3 BRAÇO DOBRADO NO ALTO
asa 5.2 5.7 ASA:
asaLimite 5.2 5.7 ASA:
maoBarriga 5.2 5.7 MÃO SOZINHA NA BARRIGA
maoBarrigaLimite 5.2 5.7 MÃO SOZINHA NA BARRIGA
maoBarrigaCotLimite 5.2 5.7 MÃO SOZINHA NA BARRIGA: a mão esquerda de fiel
maoBarrigaVTopo 5.2 5.7 MÃO SOZINHA NA BARRIGA: a mão esquerda de fiel
luzAura 11.6 11.8 LUZ EM AURA
luzAuraLimite 11.6 11.8 LUZ EM AURA
arcoFila 5.2 5.5 FILA DE FOTO
arcoLimite 5.2 5.5 FILA DE FOTO
olhoMeio 20.0 20.3 OLHOS A MEIO
olhoMeioSemi 20.0 20.3 OLHOS A MEIO
olhoFechadoSorri 20.0 20.3 OLHOS A MEIO
cabecaTombada 20.0 20.3 CABEÇA TOMBADA
cabecaLimite 20.0 20.3 CABEÇA TOMBADA
joelhoBaixo 49.0 49.2 JOELHO de lidia com a câmera a
joelhoLimite 49.0 49.2 JOELHO de lidia com a câmera a 34.99
joelhoDyLimite 49.0 49.2 JOELHO de lidia com a câmera só 1.19
joelhoSemSolas 49.4 49.7 sem as solas
luzDisco 30.4 30.7 LUZ de jesus REDONDA
luzDiscoLimite 30.4 30.7 LUZ de jesus REDONDA (altura/largura 1.60
luzNoQuadro 30.4 30.7 centro DENTRO do quadro
luzBordaLimite 30.4 30.7 centro DENTRO do quadro (x -1.000
morteDor 38.0 38.3 MORTE ENCENADA: Jesus com o rosto
morteLeanLimite 38.0 38.3 inclinado 2.01
morteJoelho 40.5 40.8 de joelhos
servoTroca 32.6 32.9 SERVO
luzVolta 38.4 38.7 LUZ VOLTA
luzVoltaLimite 38.4 38.7 LUZ VOLTA
luzAcesa 39.95 40.17 ainda acesa
luzAcesaLimite 39.95 40.17 ainda acesa no fim do 16 (força 0.050
L
