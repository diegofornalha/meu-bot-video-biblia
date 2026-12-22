# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro que o contém). Os herdados de 128/133/137/139/144
#   REMAPEADOS para os planos da 172 (o SENHOR sozinho no 12, a praça no fim da tarde, 28,85–31,85 — o mesmo lugar e luz do 12 da 144; o corte com a MESMA pessoa dos dois
#   lados: 22 → 23, o senhor, 65,5 s; a moeda no close 10; o pôr do sol no 12; as mãos dadas no 07; a raiva no 22); os [172] no fim (cada regra nova com o caso no LIMITE).
#   Retirados por falta de cena: o QUIETO (Q1), a LUZ que cresce (L1/L5), o \"não\" de cabeça (NG/OI) e as regras próprias da 144 (aperto, manda, paga, fila, aponta, queixa,
#   dono sem sorriso, peles das turmas, grupo com moeda), que saíram com o p_audit144
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/172-talentos
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-190); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 29.0 29.4 cortado
citado 0 0.6 citado
antebracoX 29.0 29.4 EM X
bracosX 29.0 29.4 BRAÇOS EM X
quadril 29.0 29.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 29.0 29.4 fala(
brilho 29.1 29.8 brilho
brilhoCorte 28.7 29.2 BRILHO salta
cabecaFora 29.0 29.4 cabeça fora
fatia 29.0 29.5 FATIA
cabecas 29.0 29.5 CABEÇAS DESENHADAS
translucido 29.0 29.5 TRANSLÚCIDO
tinge 29.5 30.1 COR DO ROSTO de dono
tingeCorte 64.85 65.25 COR DO ROSTO de dono
jumpCut 64.85 65.25 JUMP CUT
exprCorte 64.85 65.25 EXPRESSÃO de dono salta no corte
olhosCorte 64.85 65.25 OLHOS de dono
olhoCorte 64.85 65.25 OLHO DESENHADO de dono
poseSalta 64.65 65.25 ERGUIDA cai
maoBarba 29.3 29.7 própria cabeça
maoBarbaAberto 29.0 29.5 de dono a 3.0% do contorno
maoMeio 29.0 29.7 no meio
brilhoLonge 29.0 29.4 longe dele
bordaObj 25.6 26.0 5% da borda
sentado 29.0 29.4 SENTADO
ajoelhadoFora 29.0 29.4 AJOELHADO fora
luzFrente 29.0 29.4 LUZ NA FRENTE
raiva 29.0 29.4 raiva
figuraLuz 29.0 29.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 29.0 29.4 apontado
poseSalta61 64.65 65.25 ERGUIDA cai
jumpCut14 64.85 65.25 JUMP CUT
jumpCutAngulo 64.85 65.25 mesmo ângulo
jumpCutAnguloLimite 64.85 65.25 mesmo ângulo
moedaCortada 25.6 26.0 OBJETO a moeda172 0 a -
arestaCenario 29.0 29.4 ARESTA de cenário
arestaDentro 29.0 29.4 ARESTA de cenário vertical
arestaMeioEscondida 29.0 29.4 ARESTA de cenário vertical
arestaHorizontal 29.0 29.4 ARESTA de cenário horizontal
poseSaltaBaixa 64.65 65.25 POSE salta
lamparina 29.0 29.4 LAMPARINA
k3MoedaLimite 25.6 26.0 OBJETO a moeda172 0 a 4.99%
maoPeito 29.0 29.4 MÃO NO PEITO de dono
maoPeitoLimite 29.0 29.4 MÃO NO PEITO de dono
bracoMenor 29.0 29.4 BRAÇO em "<"
bracoMenorLimite 29.0 29.4 BRAÇO em "<"
copaCabeca 29.0 29.4 COPA de arbusto atrás da cabeça de dono
copaCabecaLimite 29.0 29.4 COPA de arbusto atrás da cabeça de dono
maoSalta 29.2 29.6 SALTA
maoSaltaLimite 29.2 29.6 SALTA
bracosW 29.0 29.4 BRAÇOS EM W
bracosWLimite 29.0 29.4 BRAÇOS EM W
punhosW 29.0 29.4 PUNHOS ALTOS EM W
punhosWLimite 29.2 29.5 PUNHOS ALTOS EM W
punhosJuntos 29.0 29.4 PUNHOS JUNTOS
punhosJuntosLimite 29.0 29.4 PUNHOS JUNTOS
darOmbros 29.0 29.4 palma para cima no QUADRIL
darOmbrosLimite 29.0 29.4 palma para cima no QUADRIL
darOmbros2Limite 29.0 29.4 DUAS palmas
maosDadas 19.9 20.3 de mãos dadas
naoCinto 29.2 29.7 PALMA DO NÃO no CINTO: dono
naoCintoLimite 29.2 29.7 PALMA DO NÃO no CINTO: dono com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
glowDuro 29.0 29.4 GLOW COM BORDA DURA
glowDuroLimite 29.0 29.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaQueixa 62.0 62.4 RAIVA no rosto de a1
solCinza 30.0 30.4 PÔR DO SOL
solLimite 30.0 30.4 PÔR DO SOL sem cor quente: R − B 39
contaJunta 12.65 12.8 moedas SOBREPOSTAS
contaJuntaLimite 12.65 12.8 moedas SOBREPOSTAS (71.99 px
contaMenos 12.65 12.8 4 moedas à vista (a palavra diz 5)
contaPequenaLimite 12.65 12.8 moeda com 2.999% da altura (< 3%)
contaBordaLimite 12.65 12.8 moeda a menos de 5% da borda
conta3d 25.36 25.5 0 moedas à vista (a palavra diz 1)
insSolta 12.0 12.2 moeda levada SOLTA
insSoltaLimite 12.0 12.2 moeda levada SOLTA da mão de dono (54.01 px
insSalta 11.95 12.05 SALTA
insSaltaLimite 11.95 12.05 SALTA 5.01% da largura
insBorda 12.0 12.2 a mão 0 (a2) a menos de 5% da borda
insBordaLimite 12.0 12.2 a mão 0 (a2) a menos de 5% da borda (palma em 109.99,
peleMau 62.0 62.4 PELE do servo mau
peleMauLimite 62.0 62.4 PELE do servo mau (a1) mais escura que a média dos outros dois servos (-0.
senhorRaiva 62.0 62.4 SENHOR com rosto de RAIVA
senhorAlegre 62.0 62.4 SENHOR ALEGRE na repreensão
senhorLuz 1.0 1.4 SENHOR com BRILHO
colunaLuz 1.0 1.4 COLUNA DE LUZ acesa
tiraLonge 67.02 67.05 TIRAR LONGE DA MÃO
tiraLimite 67.02 67.05 TIRAR LONGE DA MÃO: a mão de dono a 32.41 px
ofertaFechada 58.4 58.8 OFERTA: a1 sem a palma aberta
ofertaPertoLimite 58.4 58.8 OFERTA: a palma de a1 só 119.9
ofertaVazia 58.4 58.8 OFERTA: a1 com a palma VAZIA
horaErrada 29.0 29.4 HORA errada no plano 12 volta: 'praca:manha'
horaSem 29.0 29.4 HORA: o plano 12 volta sem
horaCeu 29.0 29.4 HORA: o céu do plano 12 volta trocado
horaCeuLimite 29.0 29.4 HORA: o céu do plano 12 volta trocado depois da hora 'praca:tarde' (Δ 0.010
mesaSome 40.0 40.4 MESA: 9 moedas na mesa
mesaSobra 40.0 40.4 MESA: 11 moedas na mesa
moedaSolta172 25.6 26.0 MOEDA SOLTA: a moeda de a1
moedaSolta172Limite 25.6 26.0 MOEDA SOLTA: a moeda de a1 a 2.001
trocaLugar 64.85 65.05 TROCA DE LUGAR
trocaLugarLimite 64.85 65.05 TROCA DE LUGAR: a1 pula 15.00%
contaCoberta 68.52 68.74 COBERTA pela mão de dono
contaCobertaLimite 68.52 68.74 COBERTA pela mão de dono (folga -0.01 px
tiraPequenaLimite 65.97 66.1 VERBO 'tirar' em 66.08: a moeda com 2.999% da altura (< 3%)
tiraCoberta 65.97 66.1 VERBO 'tirar' em 66.08: a moeda COBERTA pela mão de dono
tiraCobertaLimite 65.97 66.1 VERBO 'tirar' em 66.08: a moeda COBERTA pela mão de dono (folga -0.01 px
contaAntes 68.4333 68.45 CONTAGEM em 68.52 (dez): moeda contada COBERTA pela mão de dono
conta3dDois 22.3 22.5 CONTAGEM em 22.32 (3d:e1 ): 1 moedas à vista (a palavra diz 2)
moedaAtras 65.3 65.4 MOEDA ATRÁS do desenho
moedaAtrasLimite 65.3 65.4 MOEDA ATRÁS do desenho de a1 (a de a1: folga -0.0005 m
moedaAtrasVelha 65.3 65.4 MOEDA ATRÁS do desenho de dono
talentoVelho 66.56 66.7 NOME 'talento' em 66.56: a moeda COBERTA pela mão de dono
talentoPequenaLimite 66.56 66.7 NOME 'talento' em 66.56: a moeda com 2.999% da altura (< 3%)
talentoCobertoLimite 66.56 66.7 NOME 'talento' em 66.56: a moeda COBERTA pela mão de dono (folga -0.01 px
darVelho 67.62 67.78 do disco à vista (< 50%
darVelho 67.62 67.78 a parte à vista com
darMetadeLimite 67.62 67.78 do disco à vista (< 50%
darAltLimite 67.62 67.78 a parte à vista com 2.9
L
# [regra 140] os do lado de DENTRO do limite que NÃO podem acusar (rodados à parte: a conta não dobra)
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H naoCinto6 29.2 29.7 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "CINTO" | cut -c1-170); echo "naoCinto6 (precisa PASSAR) => ${r:-passou (ok)}"
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H trocaLugarDentro 64.85 65.05 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "TROCA DE LUGAR" | cut -c1-170); echo "trocaLugarDentro (precisa PASSAR) => ${r:-passou (ok)}"
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H contaCobertaDentro 68.52 68.74 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "COBERTA" | cut -c1-170); echo "contaCobertaDentro (precisa PASSAR) => ${r:-passou (ok)}"
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H tiraDentro 67.02 67.05 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "TIRAR LONGE" | cut -c1-170); echo "tiraDentro (precisa PASSAR) => ${r:-passou (ok)}"
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H tiraCobertaDentro 65.97 66.1 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "VERBO" | cut -c1-170); echo "tiraCobertaDentro (precisa PASSAR) => ${r:-passou (ok)}"
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H contaAntesFora 68.40 68.42 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "COBERTA" | cut -c1-170); echo "contaAntesFora (precisa PASSAR) => ${r:-passou (ok)}"
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H moedaAtrasDentro 65.3 65.4 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "MOEDA ATRÁS" | cut -c1-170); echo "moedaAtrasDentro (precisa PASSAR) => ${r:-passou (ok)}"
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H talentoCobertoDentro 66.56 66.7 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "NOME" | cut -c1-170); echo "talentoCobertoDentro (precisa PASSAR) => ${r:-passou (ok)}"
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H darMetadeDentro 67.62 67.78 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "do disco à vista" | cut -c1-170); echo "darMetadeDentro (precisa PASSAR) => ${r:-passou (ok)}"
r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H darAltDentro 67.62 67.78 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "TRANSPORTE" | cut -c1-170); echo "darAltDentro (precisa PASSAR) => ${r:-passou (ok)}"
