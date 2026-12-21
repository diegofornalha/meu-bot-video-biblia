# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [156] os herdados de 154 REMAPEADOS para os planos da 156
#   (MAPA156 em p_teste156.js: Paulo S01/S02/S05/S06/S08/S14 · o corte com as MESMAS pessoas S11 → S12, medido no FIEL · a comunidade S04/S11/S12 · S13/S15/S19 · a luz de Deus S22),
#   cada trecho no MESMO instante relativo do plano de 154 (o T19 contado da luz plena; o T16 contado do toque pousado) e os [156] de testeQuebra5 no fim (I1, I2, I3, P1, L1, L1b,
#   H1, T1, R1, cada um com o caso no LIMITE EXATO: regra 140).
#   [v159 r1fix2] I1/I2 refeitos para os ídolos CAÍDOS no chão (sem a pedra); + I4 (abandono e virada: idolosLuz, naoVira, maoIdolos) e H1 no S26/S27 (jesusSol = a luz
#   reprovada na r1b, cristaPico26/27 e cristaLimite26/27), cada um com o caso no LIMITE EXATO
#   [v159 r2fix] cristaLimite26/27 aceitam a faixa que a própria bissecção declara, [9,990; 10,000] (a medida é de 8 bits: o 1º valor ≤ 10 que ela alcança fica em 9,99x;
#   "10.000" literal só saía por sorte num quadro); idoloNoS26 posto à direita DA TELA de Jesus (a câmera do S26 mudou). read -r: o padrão leva \( \| \)
#   [v159 r2] J2V (a forma VISÍVEL da luz da borda, medida no quadro): j2vRedonda (o quadro reprovado na r2) e j2vLimite (1,5999)
#   (retirados por falta de cena: G1/G2 a janela de grades de 154 — não há cela; L1b e os do contraste do FEIXE/POÇA (feixeFraco, luz12Limite, pocaFraca, luzDentroLimite) —
#   não há feixe: a luz de Deus do S21 é a da borda; e, como em 154, J3–J10, E2, L2 e o glowChao sem caso)
cd "$(dirname "$0")/../../.."
while read -r n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/156-1tessalonicenses1 $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<EOF
cortado 14.70 15.10 cortado
citado 0.0 0.5 citado
antebracoX 18.83 19.23 EM X
bracosX 18.83 19.23 BRAÇOS EM X
quadril 34.42 35.02 QUADRIL
piscaChave 11.55 11.85 PISCA
fala 14.70 15.10 fala(
brilho 18.73 19.53 brilho
brilhoCorte 51.5 52.1 BRILHO salta
cabecaFora 35.02 35.42 cabeça fora
fatia 18.83 19.33 FATIA
cabecas 18.83 19.33 CABEÇAS DESENHADAS
translucido 18.83 19.33 TRANSLÚCIDO
tinge 34.62 35.32 COR DO ROSTO de paulo
tingeCorte 28.16 28.66 COR DO ROSTO de fiel
jumpCut 28.16 28.66 JUMP CUT
exprCorte 28.16 28.66 EXPRESSÃO
olhosCorte 28.16 28.66 OLHOS de fiel fechados → abertos
olhoCorte 28.16 28.66 OLHO DESENHADO de fiel
poseSalta 28.06 28.66 ERGUIDA cai
maoBarba 34.62 35.02 própria cabeça
maoBarbaAberto 18.83 19.33 própria cabeça
maoMeio 34.42 35.12 no meio
brilhoLonge 35.02 35.42 longe dele
seguraLonge 0.25 0.75 longe de paulo
bordaObj 34.42 34.82 5% da borda
sentado 34.42 34.82 SENTADO
ajoelhadoFora 18.83 19.23 AJOELHADO fora
luzFrente 35.02 35.42 LUZ NA FRENTE
raiva 18.83 19.23 raiva
figuraLuz 18.83 19.23 FIGURA DE LUZ
letra 0.25 0.65 TRAÇOS
arma 18.83 19.23 apontado
penaAr 34.42 34.82 PENA solta
penaLonge 0.25 0.65 PENA fora
poseSalta61 28.06 28.66 ERGUIDA cai
jumpCut14 28.16 28.66 JUMP CUT
jumpCutAngulo 28.16 28.66 mesmo ângulo
jumpCutAnguloLimite 28.16 28.66 mesmo ângulo
jcFielTamLimite 28.16 28.66 JUMP CUT de fiel no corte
jcFielDeslLimite 28.16 28.66 JUMP CUT de fiel no corte
jcFielAngDeslLimite 28.16 28.66 (regra 78
roloCortado 34.42 34.82 PERGAMINHO cortado
arestaCenario 35.02 35.42 ARESTA de cenário
arestaDentro 18.83 19.23 ARESTA de cenário vertical
arestaMeioEscondida 18.83 19.23 ARESTA de cenário vertical
arestaHorizontal 35.02 35.42 ARESTA de cenário horizontal
poseSaltaBaixa 28.06 28.66 POSE salta
lamparina 18.83 19.23 LAMPARINA
k3Pena 0.25 0.65 a PENA a
k3PenaLimite 0.25 0.65 a PENA a
k3PergLimite 3.45 3.85 o PERGAMINHO a
luzMenteFraca 14.70 14.90 LUZ atrás de paulo fraca
luzMenteLimite 14.70 14.90 LUZ atrás de paulo fraca
luz04Limite 14.90 15.10 LUZ atrás de paulo fraca
maoPeito 18.83 19.23 MÃO NO PEITO de paulo
maoPeitoLimite 18.83 19.23 MÃO NO PEITO de paulo
bracoMenor 54.75 55.15 BRAÇO em "<"
bracoMenorLimite 54.75 55.15 BRAÇO em "<"
copaCabeca 29.95 30.35 COPA de arbusto atrás da cabeça de fiel
copaCabecaLimite 29.95 30.35 COPA de arbusto atrás da cabeça de fiel
maoSalta 34.62 35.02 SALTA
maoSaltaLimite 34.62 35.02 SALTA
bracosW 18.83 19.23 BRAÇOS EM W
bracosWLimite 18.83 19.23 BRAÇOS EM W
punhosW 10.65 11.05 PUNHOS ALTOS EM W
punhosWLimite 10.65 11.05 PUNHOS ALTOS EM W
punhosJuntos 10.65 11.05 PUNHOS JUNTOS
punhosJuntosLimite 10.65 11.05 PUNHOS JUNTOS
darOmbros 10.65 11.05 palma para cima no QUADRIL
darOmbrosLimite 10.65 11.05 palma para cima no QUADRIL
darOmbros2Limite 10.65 11.05 DUAS palmas
ombro10 29.95 30.35 MÃO NO OMBRO
maosDadas 26.58 26.98 de mãos dadas
prateleira 0.25 0.65 CENÁRIO FATIADO
nichoLimite 18.83 19.13 CENÁRIO FATIADO: o nicho
vasoAntes 35.02 35.32 CENÁRIO FATIADO: o vaso
vasoLimite 35.02 35.32 CENÁRIO FATIADO: o vaso
tinteiroLimite 35.02 35.32 CENÁRIO FATIADO: o tinteiro
pergaminhoLimite 35.02 35.32 CENÁRIO FATIADO: o pergaminho
criancaEscala 6.95 7.25 CRIANÇA com escala 0.8000
criancaEscalaLimite 6.95 7.25 CRIANÇA com escala 0.7251
crianca2Escala 6.95 7.25 CRIANÇA 2 com escala 0.8000
crianca2EscalaLimite 6.95 7.25 CRIANÇA 2 com escala 0.7251
ombroTodos 29.95 30.35 MÃO NO OMBRO de fiel longe
ombroTodosLimite 29.95 30.35 MÃO NO OMBRO de fiel longe
ombroBarra 29.95 30.35 em BARRA
ombroBarraLimite 29.95 30.35 em BARRA
bracoAlto 12.05 12.35 BRAÇO DOBRADO NO ALTO
bracoAltoLimite 12.05 12.35 BRAÇO DOBRADO NO ALTO
asa 26.58 27.08 ASA:
asaLimite 26.58 27.08 ASA:
maoBarriga 26.58 27.08 MÃO SOZINHA NA BARRIGA
maoBarrigaLimite 26.58 27.08 MÃO SOZINHA NA BARRIGA
maoBarrigaCotLimite 26.58 27.08 MÃO SOZINHA NA BARRIGA: a mão esquerda de fiel
maoBarrigaVTopo 26.58 27.08 MÃO SOZINHA NA BARRIGA: a mão esquerda de fiel
luzAura 14.70 14.90 LUZ EM AURA
luzAuraLimite 14.70 14.90 LUZ EM AURA
arcoFila 26.58 26.88 FILA DE FOTO
arcoLimite 26.58 26.88 FILA DE FOTO
olhoMeio 12.05 12.35 OLHOS A MEIO
olhoMeioSemi 12.05 12.35 OLHOS A MEIO
olhoFechadoSorri 12.05 12.35 OLHOS A MEIO
cabecaTombada 12.05 12.35 CABEÇA TOMBADA
cabecaLimite 12.05 12.35 CABEÇA TOMBADA
luzDisco 14.70 15.00 LUZ de paulo REDONDA
luzDiscoLimite 14.70 15.00 LUZ de paulo REDONDA (altura/largura 1.60
luzNoQuadro 14.70 15.00 centro DENTRO do quadro
luzBordaLimite 14.70 15.00 centro DENTRO do quadro (x 1.000
joelhoBaixo 52.18 52.38 JOELHO de lidia com a câmera a
joelhoLimite 52.18 52.38 JOELHO de lidia com a câmera a 34.99
joelhoDyLimite 52.18 52.38 JOELHO de lidia com a câmera só 1.19
joelhoSemSolas 31.90 32.20 moco AJOELHADO sem as solas
servoFielJoelho 37.05 37.35 fiel AJOELHADO fora de hora
servoFielJoelhoLimite 37.05 37.35 fiel AJOELHADO fora de hora
joelhoIntruso 31.90 32.20 moco AJOELHADO fora de hora
joelhoIntrusoLimite 31.90 32.20 moco AJOELHADO fora de hora
idoloPreso 57.90 58.20 ÍDOLO: depois de "largam" povo1 ainda SEGURA
idoloPresoLimite 57.90 58.10 ÍDOLO: depois de "largam" povo1 ainda SEGURA o ídolo (t 58.000
idoloCedo 57.00 57.20 ÍDOLO: antes de "largam" o ídolo de pobre
idoloCedoLimite 57.00 57.20 ÍDOLO: antes de "largam" o ídolo de pobre já não está na mão (t 57.100
idoloFora 59.00 59.20 o ídolo de pobre não está caído no chão
idoloForaLimite 59.00 59.20 o ídolo de pobre não está caído no chão (o canto do pé a 0.0301
idoloNoS26 66.80 67.00 ÍDOLOS FORA DO LUGAR: o ídolo 1
idoloNoS26Limite 66.80 67.00 ÍDOLOS FORA DO LUGAR: o ídolo 1 no quadro do plano S26 ressuscita, entra 0.05
idoloCortado 57.60 57.80 ÍDOLOS: o ídolo 1 a
idoloCortadoLimite 57.60 57.80 ÍDOLOS: o ídolo 1 a 2.000%
idolosLuz 60.00 60.20 ÍDOLOS DO LADO DA LUZ: o ídolo 2 não está todo à esquerda de pobre
idolosLuzLimite 60.00 60.20 ÍDOLOS DO LADO DA LUZ: o ídolo 2 não está todo à esquerda de pobre
naoVira 60.00 60.20 NÃO SE VIRAM PARA A LUZ: pobre com look 0.0000
naoViraLimite 60.00 60.20 NÃO SE VIRAM PARA A LUZ: pobre com look 0.2999
maoIdolos 59.60 59.80 MÃO NOS ÍDOLOS: a mão direita de pobre a 0.000%
maoIdolosLimite 59.60 59.80 MÃO NOS ÍDOLOS: a mão direita de pobre a 4.999%
jesusSol 67.40 67.60 PICO DE BRILHO NA CRISTA/HORIZONTE no S26
cristaPico26 67.90 68.10 PICO DE BRILHO NA CRISTA/HORIZONTE no S26
cristaLimite26 67.90 68.10 só \(10\.000\|9\.99[0-9]\) abaixo
cristaPico27 69.00 69.20 PICO DE BRILHO NA CRISTA/HORIZONTE no S27
cristaLimite27 69.00 69.20 só \(10\.000\|9\.99[0-9]\) abaixo
j2vRedonda 67.90 68.10 LUZ de jesus REDONDA NA TELA no S26
j2vLimite 67.90 68.00 altura/largura 1.5999 < 1.6
idoloPequeno 57.00 57.20 OBJETO DO VERBO o ídolo
idoloPequenoLimite 57.00 57.20 OBJETO DO VERBO o ídolo
peleIdolo 57.60 57.80 PELE: pobre
peleIdoloLimite 57.60 57.80 PELE: pobre
deusApagada 59.60 59.90 LUZ DE DEUS apagada
deusApagadaLimite 59.60 59.90 LUZ DE DEUS apagada depois de "deus" (força 0.0499
deusCedo 58.90 59.20 LUZ DE DEUS antes
deusCedoLimite 58.90 59.20 LUZ DE DEUS antes de "deus" (força 0.0500
deusFraca 60.20 60.50 LUZ DE DEUS não plena
deusFracaLimite 60.20 60.50 LUZ DE DEUS não plena no fim do S21 (força 0.9989
cristaPico 60.40 60.60 PICO DE BRILHO NA CRISTA
cristaLimite 60.40 60.60 só 10.000 abaixo
toqueFalta 69.80 70.10 TOQUE NA PALAVRA: em "livra"
toqueLimite 54.90 55.10 TOQUE NA PALAVRA: em "acolheram" a mão de lidia não está no ombro de paulo (t 55.000
jesusCedo 66.45 66.60 RESSUSCITA: a luz de Jesus já acesa
jesusCedoLimite 66.45 66.60 RESSUSCITA: a luz de Jesus já acesa antes de "deus" (força 0.0500
jesusFraca 68.10 68.30 RESSUSCITA: a luz de Jesus não plena
jesusFracaLimite 68.10 68.30 RESSUSCITA: a luz de Jesus não plena depois de "ressuscita" (força 0.9989
jesusBaixo 68.10 68.30 RESSUSCITA: o rosto de Jesus não se ergueu
jesusBaixoLimite 68.10 68.30 RESSUSCITA: o rosto de Jesus não se ergueu depois de "ressuscita" (ergue 0.1999
EOF
