# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [143] os herdados de 128/133/138 REMAPEADOS para os
#   planos da 143 (Paulo 01/03/04/05/10/12/15/16/22/23 · Filipos 09/14/19/20 · o corte com as mesmas pessoas 19 → 20, medido no FIEL) e os [143] de testeQuebra3 no fim
#   ([revisão 1] + T1c barra, B3 braço dobrado no alto, W12b asa, L3 luz em aura; [revisão 2] + M1 mão sozinha na barriga).
#   (retirados por falta de cena: céu do pôr do sol, homem "à parte", ancião do pôr do sol, dúvida com a palma, luz da rua/de Jesus — não existem na 143)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/143-filipenses1-viver $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 11.0 11.4 cortado
citado 0 0.6 citado
antebracoX 28.0 28.4 EM X
bracosX 28.0 28.4 BRAÇOS EM X
quadril 33.5 34.1 QUADRIL
piscaChave 36.3 36.6 PISCA
fala 11.0 11.5 fala(
brilho 28.0 28.8 brilho
brilhoCorte 19.8 20.4 BRILHO salta
cabecaFora 55.0 55.4 cabeça fora
fatia 28.0 28.5 FATIA
cabecas 28.0 28.5 CABEÇAS DESENHADAS
translucido 28.0 28.5 TRANSLÚCIDO
tinge 33.9 34.6 COR DO ROSTO de paulo
tingeCorte 46.4 46.9 COR DO ROSTO de fiel
jumpCut 46.4 46.9 JUMP CUT
exprCorte 46.4 46.9 EXPRESSÃO
olhosCorte 46.4 46.9 OLHOS de fiel fechados → abertos
olhoCorte 46.4 46.9 OLHO DESENHADO de fiel
poseSalta 46.2 46.9 ERGUIDA cai
maoBarba 33.9 34.3 própria cabeça
maoBarbaAberto 28.0 28.5 própria cabeça
maoMeio 33.5 34.2 no meio
brilhoLonge 55.0 55.4 longe dele
seguraLonge 0.3 0.8 longe de paulo
bordaObj 33.5 33.9 5% da borda
sentado 33.5 33.9 SENTADO
ajoelhadoFora 28.0 28.4 AJOELHADO fora
luzFrente 55.0 55.4 LUZ NA FRENTE
raiva 28.0 28.4 raiva
figuraLuz 28.0 28.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 28.0 28.4 apontado
penaAr 33.5 33.9 PENA solta
penaLonge 0.3 0.7 PENA fora
poseSalta61 46.2 46.9 ERGUIDA cai
jumpCut14 46.4 46.9 JUMP CUT
jumpCutAngulo 46.4 46.9 mesmo ângulo
jumpCutAnguloLimite 46.4 46.9 mesmo ângulo
jcFielTamLimite 46.4 46.9 JUMP CUT de fiel no corte 19 digno → 20 firmes (tamanho
jcFielDeslLimite 46.4 46.9 JUMP CUT de fiel no corte 19 digno → 20 firmes (tamanho
jcFielAngDeslLimite 46.4 46.9 JUMP CUT de fiel no corte 19 digno → 20 firmes (regra 78
roloCortado 33.5 33.9 PERGAMINHO cortado
arestaCenario 55.0 55.4 ARESTA de cenário
arestaDentro 28.0 28.4 ARESTA de cenário vertical
arestaMeioEscondida 28.0 28.4 ARESTA de cenário vertical
arestaHorizontal 55.0 55.4 ARESTA de cenário horizontal
poseSaltaBaixa 46.2 46.9 POSE salta
lamparina 28.0 28.4 LAMPARINA
k3Pena 0.3 0.7 a PENA a
k3PenaLimite 0.3 0.7 a PENA a
k3PergLimite 7.6 8.0 o PERGAMINHO a
luzMenteFraca 11.2 11.4 LUZ atrás de paulo fraca
luzMenteLimite 11.2 11.4 LUZ atrás de paulo fraca
luz12Limite 28.6 28.8 LUZ atrás de paulo fraca
luzDentroLimite 52.0 52.2 LUZ atrás de paulo fraca
luz04Limite 9.95 10.15 LUZ atrás de paulo fraca
maoPeito 28.0 28.4 MÃO NO PEITO de paulo
maoPeitoLimite 28.0 28.4 MÃO NO PEITO de paulo
bracoMenor 21.4 21.8 BRAÇO em "<"
bracoMenorLimite 21.4 21.8 BRAÇO em "<"
copaCabeca 47.0 47.4 COPA de arbusto atrás da cabeça de fiel
copaCabecaLimite 47.0 47.4 COPA de arbusto atrás da cabeça de fiel
maoSalta 33.9 34.3 SALTA
maoSaltaLimite 33.9 34.3 SALTA
bracosW 28.0 28.4 BRAÇOS EM W
bracosWLimite 28.0 28.4 BRAÇOS EM W
punhosW 23.0 23.4 PUNHOS ALTOS EM W
punhosWLimite 22.5 22.9 PUNHOS ALTOS EM W
punhosJuntos 23.0 23.4 PUNHOS JUNTOS
punhosJuntosLimite 23.0 23.4 PUNHOS JUNTOS
darOmbros 23.0 23.4 palma para cima no QUADRIL
darOmbrosLimite 23.0 23.4 palma para cima no QUADRIL
darOmbros2Limite 23.0 23.4 DUAS palmas
contraplano 31.5 31.9 CONTRAPLANO: lidia
contraplanoLimite 31.5 31.9 CONTRAPLANO: lidia
contraplanoPaulo 31.5 31.9 CONTRAPLANO: paulo
ombro10 47.4 47.8 MÃO NO OMBRO
maosDadas 43.0 43.4 de mãos dadas
prateleira 1.0 1.4 CENÁRIO FATIADO
nichoLimite 28.0 28.3 CENÁRIO FATIADO: o nicho
vasoAntes 55.0 55.3 CENÁRIO FATIADO: o vaso
vasoLimite 55.0 55.3 CENÁRIO FATIADO: o vaso
tinteiroLimite 55.0 55.3 CENÁRIO FATIADO: o tinteiro
pergaminhoLimite 55.0 55.3 CENÁRIO FATIADO: o pergaminho
glowChao 9.9 10.2 GLOW CORTADO NO CHÃO
glowChao 50.0 50.3 GLOW CORTADO NO CHÃO
glowChaoLimite 9.9 10.2 GLOW CORTADO NO CHÃO: degrau de 8
glowChaoLimite 50.0 50.3 GLOW CORTADO NO CHÃO: degrau de 8
criancaEscala 21.0 21.3 CRIANÇA com escala 0.8000
criancaEscalaLimite 21.0 21.3 CRIANÇA com escala 0.7251
crianca2Escala 21.0 21.3 CRIANÇA 2 com escala 0.8000
crianca2EscalaLimite 21.0 21.3 CRIANÇA 2 com escala 0.7251
ombroTodos 47.4 47.8 MÃO NO OMBRO de fiel longe
ombroTodosLimite 47.4 47.8 MÃO NO OMBRO de fiel longe
ombroBarra 47.4 47.8 em BARRA
ombroBarraLimite 47.4 47.8 em BARRA
bracoAlto 36.0 36.3 BRAÇO DOBRADO NO ALTO
bracoAltoLimite 36.0 36.3 BRAÇO DOBRADO NO ALTO
asa 43.0 43.5 ASA:
asaLimite 43.0 43.5 ASA:
maoBarriga 43.0 43.5 MÃO SOZINHA NA BARRIGA
maoBarrigaLimite 43.0 43.5 MÃO SOZINHA NA BARRIGA
maoBarrigaCotLimite 43.0 43.5 MÃO SOZINHA NA BARRIGA: a mão esquerda de fiel
maoBarrigaVTopo 43.0 43.5 MÃO SOZINHA NA BARRIGA: a mão esquerda de fiel
luzAura 11.2 11.4 LUZ EM AURA
luzAuraLimite 11.2 11.4 LUZ EM AURA
arcoFila 43.0 43.3 FILA DE FOTO
arcoLimite 43.0 43.3 FILA DE FOTO
cartaFechada 43.0 43.3 LEITURA: a CARTA de moco fechada
cartaSem 43.0 43.3 LEITURA: moco sem a carta
cartaLimite 43.0 43.3 LEITURA: a CARTA de moco fechada
olhoMeio 36.0 36.3 OLHOS A MEIO
olhoMeioSemi 36.0 36.3 OLHOS A MEIO
olhoFechadoSorri 36.0 36.3 OLHOS A MEIO
cabecaTombada 36.0 36.3 CABEÇA TOMBADA
cabecaLimite 36.0 36.3 CABEÇA TOMBADA
L
