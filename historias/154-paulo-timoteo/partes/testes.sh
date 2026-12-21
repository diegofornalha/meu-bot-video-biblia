# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). [154] os herdados de 147 REMAPEADOS para os planos da 154
#   (Paulo T17/T18/T19/T22/T25/T26 · a família T03 · o corte com as MESMAS pessoas T15 → T16, medido no FIEL · a comunidade T04/T15/T16 · T11/T12/T21 · a luz de Deus T23/T24)
#   e os [154] de testeQuebra5 no fim (G1, G2 [v155], P1, T1, L1, cada um no LIMITE).
#   (retirados por falta de cena: J3–J10 e o servo do 15 — Jesus, o lava-pés, os inserts; e, como em 147, E2 contraplano e L2 leitura; as regras continuam na AUDIT)
#   (retirados SEM caso: glowChao/glowChaoLimite (L5) — as luzes da 154 são só a luz da BORDA (luzLado) em planos de perto, sem a luz antiga atrás dos ombros; o caso com a
#   câmera ABERTA a 7,5 m e a luz antiga (T19 40,75 s e T23 50,9 s) não produziu degrau medível (glowDegrau vazio) — a regra L5 continua na AUDIT, mas sem caso que a prove aqui)
#   [v155 · r1] a luz de Deus do T23/T24 virou o FEIXE que desce do alto (feixeLargo154) com a POÇA: casos feixeFraco/luz12Limite (contraste do halo), pocaFraca/luzDentroLimite
#   (contraste da poça), L1 pela descida do feixe (deusApagada*, deusCedo*, deusFraca*), L1b deusFora/deusForaLimite (a ponta ainda acima do quadro depois de "Deus"),
#   H1 cristaPico/cristaLimite (pico de brilho na faixa da crista; o limite é a fronteira GEOMÉTRICA da elevação da câmera); os de J2 (luz da borda) foram para o T19
#   (Paulo). O glowChao (L5) continua sem caso: no feixe o semChao() já recorta as peças no chão.
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/154-paulo-timoteo $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<EOF
cortado 40.7 41.1 cortado
citado 35.6 36.2 citado
antebracoX 54.6 55.0 EM X
bracosX 54.6 55.0 BRAÇOS EM X
quadril 57.2 57.8 QUADRIL
piscaChave 48.4 48.7 PISCA
fala 40.7 41.1 fala(
brilho 54.5 55.3 brilho
brilhoCorte 3.7 4.3 BRILHO salta
cabecaFora 57.8 58.2 cabeça fora
fatia 54.6 55.1 FATIA
cabecas 54.6 55.1 CABEÇAS DESENHADAS
translucido 54.6 55.1 TRANSLÚCIDO
tinge 57.4 58.1 COR DO ROSTO de paulo
tingeCorte 31.1 31.6 COR DO ROSTO de fiel
jumpCut 31.1 31.6 JUMP CUT
exprCorte 31.1 31.6 EXPRESSÃO
olhosCorte 31.1 31.6 OLHOS de fiel fechados → abertos
olhoCorte 31.1 31.6 OLHO DESENHADO de fiel
poseSalta 31.0 31.6 ERGUIDA cai
maoBarba 57.4 57.8 própria cabeça
maoBarbaAberto 54.6 55.1 própria cabeça
maoMeio 57.2 57.9 no meio
brilhoLonge 57.8 58.2 longe dele
seguraLonge 34.3 34.8 longe de paulo
bordaObj 57.2 57.6 5% da borda
sentado 57.2 57.6 SENTADO
ajoelhadoFora 54.6 55.0 AJOELHADO fora
luzFrente 57.8 58.2 LUZ NA FRENTE
raiva 54.6 55.0 raiva
figuraLuz 54.6 55.0 FIGURA DE LUZ
letra 34.3 34.7 TRAÇOS
arma 54.6 55.0 apontado
penaAr 57.2 57.6 PENA solta
penaLonge 34.3 34.7 PENA fora
poseSalta61 31.0 31.6 ERGUIDA cai
jumpCut14 31.1 31.6 JUMP CUT
jumpCutAngulo 31.1 31.6 mesmo ângulo
jumpCutAnguloLimite 31.1 31.6 mesmo ângulo
jcFielTamLimite 31.1 31.6 JUMP CUT de fiel no corte
jcFielDeslLimite 31.1 31.6 JUMP CUT de fiel no corte
jcFielAngDeslLimite 31.1 31.6 (regra 78
roloCortado 57.2 57.6 PERGAMINHO cortado
arestaCenario 57.8 58.2 ARESTA de cenário
arestaDentro 54.6 55.0 ARESTA de cenário vertical
arestaMeioEscondida 54.6 55.0 ARESTA de cenário vertical
arestaHorizontal 57.8 58.2 ARESTA de cenário horizontal
poseSaltaBaixa 31.0 31.6 POSE salta
lamparina 54.6 55.0 LAMPARINA
k3Pena 34.3 34.7 a PENA a
k3PenaLimite 34.3 34.7 a PENA a
k3PergLimite 38.2 38.6 o PERGAMINHO a
luzMenteFraca 40.7 40.9 LUZ atrás de paulo fraca
luzMenteLimite 40.7 40.9 LUZ atrás de paulo fraca
luz12Limite 52.0 52.2 LUZ DE DEUS fraca no halo
feixeFraco 52.0 52.2 LUZ DE DEUS fraca no
luzDentroLimite 52.4 52.6 POÇA de luz fraca/ausente
pocaFraca 52.4 52.6 POÇA de luz fraca/ausente
luz04Limite 40.9 41.1 LUZ atrás de paulo fraca
maoPeito 54.6 55.0 MÃO NO PEITO de paulo
maoPeitoLimite 54.6 55.0 MÃO NO PEITO de paulo
bracoMenor 5.0 5.4 BRAÇO em "<"
bracoMenorLimite 5.0 5.4 BRAÇO em "<"
copaCabeca 33.3 33.7 COPA de arbusto atrás da cabeça de fiel
copaCabecaLimite 33.3 33.7 COPA de arbusto atrás da cabeça de fiel
maoSalta 57.4 57.8 SALTA
maoSaltaLimite 57.4 57.8 SALTA
bracosW 54.6 55.0 BRAÇOS EM W
bracosWLimite 54.6 55.0 BRAÇOS EM W
punhosW 47.5 47.9 PUNHOS ALTOS EM W
punhosWLimite 47.5 47.9 PUNHOS ALTOS EM W
punhosJuntos 47.5 47.9 PUNHOS JUNTOS
punhosJuntosLimite 47.5 47.9 PUNHOS JUNTOS
darOmbros 47.5 47.9 palma para cima no QUADRIL
darOmbrosLimite 47.5 47.9 palma para cima no QUADRIL
darOmbros2Limite 47.5 47.9 DUAS palmas
ombro10 33.3 33.7 MÃO NO OMBRO
maosDadas 30.4 30.8 de mãos dadas
prateleira 34.3 34.7 CENÁRIO FATIADO
nichoLimite 54.6 54.9 CENÁRIO FATIADO: o nicho
vasoAntes 57.8 58.1 CENÁRIO FATIADO: o vaso
vasoLimite 57.8 58.1 CENÁRIO FATIADO: o vaso
tinteiroLimite 57.8 58.1 CENÁRIO FATIADO: o tinteiro
pergaminhoLimite 57.8 58.1 CENÁRIO FATIADO: o pergaminho
criancaEscala 6.0 6.3 CRIANÇA com escala 0.8000
criancaEscalaLimite 6.0 6.3 CRIANÇA com escala 0.7251
crianca2Escala 6.0 6.3 CRIANÇA 2 com escala 0.8000
crianca2EscalaLimite 6.0 6.3 CRIANÇA 2 com escala 0.7251
ombroTodos 33.3 33.7 MÃO NO OMBRO de fiel longe
ombroTodosLimite 33.3 33.7 MÃO NO OMBRO de fiel longe
ombroBarra 33.3 33.7 em BARRA
ombroBarraLimite 33.3 33.7 em BARRA
bracoAlto 48.9 49.2 BRAÇO DOBRADO NO ALTO
bracoAltoLimite 48.9 49.2 BRAÇO DOBRADO NO ALTO
asa 30.4 30.9 ASA:
asaLimite 30.4 30.9 ASA:
maoBarriga 30.4 30.9 MÃO SOZINHA NA BARRIGA
maoBarrigaLimite 30.4 30.9 MÃO SOZINHA NA BARRIGA
maoBarrigaCotLimite 30.4 30.9 MÃO SOZINHA NA BARRIGA: a mão esquerda de fiel
maoBarrigaVTopo 30.4 30.9 MÃO SOZINHA NA BARRIGA: a mão esquerda de fiel
luzAura 40.7 40.9 LUZ EM AURA
luzAuraLimite 40.7 40.9 LUZ EM AURA
arcoFila 30.4 30.7 FILA DE FOTO
arcoLimite 30.4 30.7 FILA DE FOTO
olhoMeio 48.9 49.2 OLHOS A MEIO
olhoMeioSemi 48.9 49.2 OLHOS A MEIO
olhoFechadoSorri 48.9 49.2 OLHOS A MEIO
cabecaTombada 48.9 49.2 CABEÇA TOMBADA
cabecaLimite 48.9 49.2 CABEÇA TOMBADA
luzDisco 40.7 41.0 LUZ de paulo REDONDA
luzDiscoLimite 40.7 41.0 LUZ de paulo REDONDA (altura/largura 1.60
luzNoQuadro 40.7 41.0 centro DENTRO do quadro
luzBordaLimite 40.7 41.0 centro DENTRO do quadro (x 1.000
joelhoBaixo 44.0 44.2 JOELHO de lidia com a câmera a
joelhoLimite 44.0 44.2 JOELHO de lidia com a câmera a 34.99
joelhoDyLimite 44.0 44.2 JOELHO de lidia com a câmera só 1.19
joelhoSemSolas 23.4 23.7 moco AJOELHADO sem as solas
servoFielJoelho 20.0 20.3 fiel AJOELHADO fora de hora
servoFielJoelhoLimite 20.0 20.3 fiel AJOELHADO fora de hora
joelhoIntruso 23.4 23.7 moco AJOELHADO fora de hora
joelhoIntrusoLimite 23.4 23.7 moco AJOELHADO fora de hora
gradeFora 35.0 35.3 GRADE a
gradeLimite 35.0 35.3 GRADE a 2.000% da borda
gradeBaixa 35.0 35.3 GRADE com
gradeBaixaLimite 35.0 35.3 GRADE com 4.000% da altura
gradeFatiada 57.4 57.7 GRADE FATIADA no plano T26
gradeFatiadaLimite 57.4 57.7 GRADE FATIADA no plano T26 vem: a janela entra no quadro com 2.000%
peleMau 59.5 59.8 PELE DO "MAU": pobre
peleMauLimite 59.5 59.8 PELE DO "MAU": pobre
toqueFalta 66.95 67.1 TOQUE NA PALAVRA: em "lealdade"
toqueLimite 4.5 4.75 TOQUE NA PALAVRA: em "mãe" a mão de lidia não está no ombro de moco (t 4.633
deusApagada 50.1 50.4 LUZ DE DEUS apagada
deusApagadaLimite 50.1 50.4 LUZ DE DEUS apagada depois de "Deus" (força 0.0499
deusCedo 49.83 49.93 LUZ DE DEUS antes
deusCedoLimite 49.83 49.93 LUZ DE DEUS antes de "Deus" (força 0.0500
deusFraca 51.6 51.9 LUZ DE DEUS não plena
deusFracaLimite 51.6 51.9 LUZ DE DEUS não plena no T24 (força 0.9989
deusFora 50.1 50.4 PONTA DO FEIXE fora
deusForaLimite 50.1 50.4 PONTA DO FEIXE fora do quadro depois de "Deus" (y 1.000
cristaPico 52.0 52.2 PICO DE BRILHO NA CRISTA
cristaLimite 52.0 52.2 PICO DE BRILHO NA CRISTA/HORIZONTE no T24 poder amor: o bloco mais claro da faixa (lum 168.22) só 9.99
EOF
