# [rev 5] janelas do 10/10b nos tempos certos (corte em 29,70; "derrubo" 29,82–30,08). [rev 4] DE: o tombo DE LADO (10b) + DERRUBA no ar e a regra 29 do motor (_transf) no limite; CO o colher (08) no limite
# [rev 3] DE refeito (o tombo), + DERRUBA pequeno e EP EMPURRA no limite; obraDesfeitaLimite a 0,001
# [rev 2] + DE (o celeiro pequeno derrubado na tela, no LIMITE)
# [rev 1] + L2/NG/OI-P2/OB/G1/C2/T1 novos; maoPeito com _maoPeito ligado (06); arestas no limite medido; janela no 17; L1 luzCasa retirado
# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro que o contém). Os de 128/133 REMAPEADOS para os planos
#   da 141; os [141] no fim (M1 MOSTRA, L1 LUZ DA CASA, J1 JANELA, Q1 QUIETO, C1 CELEIRO, T1 MESA, K5 nas peças da 141), com os casos no LIMITE
#   (retirados por falta de cena: os objetos da 133 — pena, pergaminho, pão, bolsa, tigela, tábuas, rocha, lamparina, prateleira, nicho, escrivaninha —, o CONTRAPLANO E2,
#   a luz atrás da pessoa de 128 e o segura/A1/A2: ninguém segura nada nesta história)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/141-rico-insensato $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -F "$e" | cut -c1-200); echo "$n => ${r:-NÃO FALHOU}"; done <<'LISTA'
cortado 26.5 27.0 cortado
citado 0 0.3 citado
antebracoX 26.3 26.7 EM X
bracosX 26.3 26.7 BRAÇOS EM X
quadril 44.0 44.6 QUADRIL
piscaChave 26.9 27.1 PISCA
fala 35.0 35.4 fala(
brilho 26.7 27.5 brilho
brilhoCorte 30.4 31.0 BRILHO salta
cabecaFora 26.5 26.9 cabeça fora
fatia 26.3 26.7 FATIA
cabecas 26.3 26.7 CABEÇAS DESENHADAS
translucido 26.3 26.7 TRANSLÚCIDO
tinge 38.4 39.2 COR DO ROSTO de rico
tingeCorte 30.55 31.0 COR DO ROSTO de rico
jumpCut 30.55 31.0 JUMP CUT
jumpCut14 30.55 31.0 JUMP CUT
jumpCutAngulo 30.55 31.0 mesmo ângulo
jumpCutAnguloLimite 30.55 31.0 mesmo ângulo
exprCorte 30.55 31.0 EXPRESSÃO
olhosCorte 30.55 31.0 OLHOS de rico fechados → abertos
olhoCorte 30.55 31.0 OLHO DESENHADO de rico
poseSalta 30.5 31.0 ERGUIDA cai
poseSalta61 30.5 31.0 ERGUIDA cai
poseSaltaBaixa 30.5 31.0 POSE salta
maoBarba 38.0 38.4 própria cabeça
maoBarbaAberto 26.3 26.7 própria cabeça
maoMeio 44.0 44.7 no meio
brilhoLonge 44.0 44.4 longe dele
sentado 38.0 38.4 SENTADO
ajoelhadoFora 26.3 26.7 AJOELHADO fora
luzFrente 44.0 44.4 LUZ NA FRENTE
raiva 26.3 26.7 raiva
figuraLuz 26.3 26.7 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 26.3 26.7 apontado
arestaCenario 26.3 26.7 ARESTA de cenário
arestaDentro 26.3 26.7 ARESTA de cenário vertical
arestaMeioEscondida 26.3 26.7 ARESTA de cenário vertical
arestaHorizontal 26.3 26.7 ARESTA de cenário horizontal
maoPeito 19.0 19.3 MÃO NO PEITO de jesus baixa
maoPeitoLimite 19.0 19.3 MÃO NO PEITO de jesus fora do peito (u 234
maoPeitoPalma 19.0 19.3 MÃO NO PEITO de jesus com a palma VERTICAL
duvidaOferta 27.5 27.9 DÚVIDA com o gesto da OFERTA
duvidaAlegre 27.5 27.9 DÚVIDA: rico
duvidaNeutra 27.5 27.9 ninguém com o rosto de dúvida
bracoMenor 44.0 44.4 BRAÇO em "<"
bracoMenorLimite 44.0 44.4 BRAÇO em "<"
copaCabeca 26.3 26.7 COPA de arbusto atrás da cabeça de rico
copaCabecaLimite 26.3 26.7 COPA de arbusto atrás da cabeça de rico
maosDadas 8.0 8.4 de mãos dadas
maoSalta 44.4 44.8 SALTA
maoSaltaLimite 44.4 44.8 SALTA
bracosW 26.3 26.7 BRAÇOS EM W
bracosWLimite 26.3 26.7 BRAÇOS EM W
punhosW 44.0 44.4 PUNHOS ALTOS EM W
punhosWLimite 44.45 44.7 PUNHOS ALTOS EM W
punhosJuntos 48.8 49.2 PUNHOS JUNTOS
punhosJuntosLimite 48.8 49.2 PUNHOS JUNTOS
darOmbros 44.0 44.4 palma para cima no QUADRIL
darOmbrosLimite 44.0 44.4 palma para cima no QUADRIL
darOmbros2Limite 44.0 44.4 DUAS palmas
sacoLimite 34.0 34.3 CENÁRIO FATIADO: o saco 0
mesaLimite 38.0 38.3 CENÁRIO FATIADO: a mesa
feixeLimite 25.0 25.3 CENÁRIO FATIADO: o feixe 0
mostraLado 30.4 30.7 MOSTRA: a mão de rico está do outro lado
mostraSemPalma 30.4 30.7 MOSTRA: rico mostra o celeiro pequeno sem a palma
mostraEncolhido 30.4 30.7 MOSTRA: o braço de rico encolhido
mostraLimite 30.4 30.7 a mão a 99 do ombro
janelaEscura 48.8 49.1 JANELA declarada acesa e escura
janelaEscuraLimite 48.8 49.1 JANELA declarada acesa e escura (lum 149
janelaClaraLimite 50.2 50.5 JANELA declarada apagada e clara (lum 81
janelaTapada 48.8 49.1 JANELA declarada e escondida atrás de rico
janelaTapadaLimite 48.8 49.1 JANELA declarada e escondida atrás de rico
quietoFala 49.0 49.3 QUIETO: rico falando
quietoAceno 49.0 49.3 QUIETO: rico com gesto
quietoMaoLimite 49.0 49.3 QUIETO: a mão esquerda de rico fora do repouso
celeiroGente 47.0 47.3 CELEIRO SEM NINGUÉM
mesaAtras 39.0 39.3 MESA: rico atrás da mesa
mesaAtrasLimite 39.0 39.3 MESA: rico atrás da mesa
mesaLonge 39.0 39.3 MESA: rico longe da mesa (1.50 m
mesaLongeLimite 39.0 39.3 MESA: rico longe da mesa (1.01 m
feixeFora 44.5 44.8 LUZ DE DEUS fora do cartão
feixeForaLimite 44.5 44.8 LUZ DE DEUS fora do cartão
feixeBorda 44.5 44.8 LUZ DE DEUS perto da borda
feixeBordaLimite 44.5 44.8 LUZ DE DEUS perto da borda
feixeDura 44.5 44.8 DURA: rampa
feixeDuraLimite 44.5 44.8 DURA: rampa de 39 px
feixeAresta 44.5 44.8 sobre uma ARESTA do cenário
feixeArestaLimite 44.5 44.8 sobre uma ARESTA do cenário (o fundo salta 2
feixeNaoOlha 44.5 44.8 LUZ DE DEUS: rico não olha para ela
feixeNaoOlhaLimite 44.5 44.8 LUZ DE DEUS: rico não olha para ela (cima 0.49
naoSemCabeca 20.0 21.4 NÃO sem a negação de cabeça
naoSemCabecaLimite 20.0 21.4 NÃO sem a negação de cabeça: jesus (nega máx. 7.99
naoUmLado 20.0 21.4 NÃO sem a negação de cabeça
naoMaoErguida 20.5 20.8 NÃO com a mão direita de jesus ERGUIDA
naoMaoErguidaLimite 20.5 20.8 NÃO com a mão direita de jesus ERGUIDA (v 559.50
palmaPeito 19.0 19.3 PALMA DE PÉ à frente do peito de jesus
palmaPeitoLimite 19.0 19.3 PALMA DE PÉ à frente do peito de jesus (u 330, v 520, palmasK 0.51
palmaOi 19.0 19.3 PALMA "OI"
palmaOiLimite 19.0 19.3 PALMA "OI": a palma de pé de jesus 30.1
obraAntes 24.5 30.7 OBRA: o celeiro grande no quadro ANTES
obraSalta 30.8 31.0 OBRA salta: as paredes
obraSaltaLimite 30.8 31.0 OBRA salta: as paredes do celeiro grande sobem 0.25
obraVolta 31.9 32.1 OBRA desfeita: as paredes
obraDesfeitaLimite 33.9 34.2 OBRA desfeita: as paredes do celeiro grande voltam de 1.000 a 0.999
giroPouco 16.4 16.7 GIRO: jesus vira só
giroPoucoLimite 16.4 16.7 GIRO: jesus vira só 14.9
giroSalta 16.9 17.1 GIRO de jesus salta
giroSaltaLimite 16.9 17.1 GIRO de jesus salta 4.1
comeSemPao 38.0 38.3 COME: rico sem o pão na mão
comeLonge 38.1 38.35 COME: o pão de rico longe da boca
comeLongeLimite 38.1 38.35 COME: o pão de rico longe da boca
comeAtras 38.1 38.35 o braço atrás do rosto
derrubaFica 30.4 30.6 DERRUBA: o celeiro pequeno ainda de pé
derrubaFicaLimite 30.4 30.6 DERRUBA: o celeiro pequeno ainda de pé depois do "derrubo" (k 0.999
derrubaSalta 29.95 30.1 DERRUBA salta: o celeiro pequeno tomba 0.4
derrubaSaltaLimite 29.95 30.1 DERRUBA salta: o celeiro pequeno tomba 0.251
derrubaVolta 30.1 30.2 DERRUBA desfeita
derrubaFora 29.8 30.0 DERRUBA fora do quadro
derrubaForaLimite 29.8 30.0 DERRUBA fora do quadro: o celeiro pequeno a menos de 5% da borda (x -0.900
derrubaPequeno 29.85 30.05 DERRUBA pequeno
derrubaPequenoLimite 29.85 30.05 DERRUBA pequeno: o celeiro pequeno com 14.99
empurraLonge 29.75 29.95 EMPURRA: a mão esquerda de rico longe da fachada
empurraLongeLimite 29.75 29.95 EMPURRA: a mão esquerda de rico longe da fachada (3.01
derrubaDepois 38.0 38.2 DERRUBA: o celeiro pequeno ainda de pé
derrubaNoAr 29.8 30.0 DERRUBA no ar: a base do celeiro pequeno
derrubaNoArLimite 29.8 30.0 DERRUBA no ar: a base do celeiro pequeno 0.021 m
transfParado 30.6 30.75 TRANSFORMADO o celeiro pequeno se moveu só 0%
transfParadoLimite 30.6 30.75 TRANSFORMADO o celeiro pequeno se moveu só 15% da altura (< 15%)
colheRaso 24.94 25.04 COLHE: o rico mal se abaixa na pega (lean 3.0
colheRasoLimite 24.94 25.04 COLHE: o rico mal se abaixa na pega (lean 9.9
colheBaixo 25.4 25.6 COLHE: o feixe não sai do trigo
colheBaixoLimite 25.4 25.6 COLHE: o feixe não sai do trigo (o pé a 0.199
LISTA
