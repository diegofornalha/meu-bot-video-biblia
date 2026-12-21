# sh historias/170-proverbios31/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro);
#   as CONTRAPROVAS (esperado "-") são o mesmo defeito um passo antes do limite e NÃO podem acusar (regra 140)
#   (a linha de erro do ✗ termina em "| PLANO CURTO" quando a janela de teste é < 0,8 s: o filtro tira só ESSE item)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/170-proverbios31
while read n a b e; do if [ "$e" = "-" ]; then r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep "✗" | tr '|' '\n' | sed 's/^ *✗ *//' | grep -v "PLANO CURTO" | grep . | cut -c1-150 | head -1); echo "$n (contraprova) => ${r:+ACUSOU: }${r:-passa (ok)}"; continue; fi; r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -v "PLANO CURTO" | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 16.5 16.85 marido cortado
citado 16.2 16.55 é citado
antebracoX 13.0 13.35 EM X
quadril 13.0 13.35 QUADRIL
quadril2 13.0 13.35 QUADRIL
quadril1 13.0 13.35 -
cotoveloVira 19.3 19.75 COTOVELO
fala 9.0 9.35 FALA com olhos
brilho 27.8 28.6 brilho
brilhoCorte 12.3 12.9 BRILHO salta
cabecaFora 19.0 19.35 cabeça fora
maoCabeca 16.5 16.85 na cabeça de
bracoT 13.0 13.35 BRAÇO EM T
bracoT4 13.0 13.4 BRAÇO EM T
bracoT3 13.0 13.4 -
grupoPouco 7.1 7.6 GRUPO
grupoSem 7.1 7.6 sem _grupo
ceuFaixa 4.0 4.4 céu cinza
altZero 21.0 21.35 _alt = 0
jumpCut 31.7 32.2 JUMP CUT
maoCai 8.2 8.6 ERGUIDA cai
poseSalta 8.2 8.6 POSE salta
exprCorte 8.2 8.6 EXPRESSÃO
surge 22.08 22.9 SURGE
bracoEnganchado 7.1 7.45 braços enganchados
peitoBaixo 47.5 47.9 MÃO NO PEITO de mulher baixa
rostoFig 7.1 7.45 ROSTO de a2
rostoTodos 7.1 7.45 todos os cartões
translucido 21.0 21.35 TRANSLÚCIDO
cabecas 7.1 7.45 CABEÇAS
sumiu 16.5 16.85 marido
camFora 16.5 16.85 CÂMERA fora
panelaSolta 23.5 23.85 PANELA solto
panelaLonge 21.0 21.35 panela
panelaPequena 21.0 21.35 OBJETO-CHAVE
olharNao 16.4 17.1 OLHAR
maoMeio7 13.0 13.5 regra 197
maoMeio6 13.0 13.5 -
maoBarba29 19.3 19.65 regra 199
maoBarba31 19.3 19.65 -
tinge 13.3 13.8 COR DO ROSTO de mulher
tingeCorte 15.8 16.2 COR DO ROSTO de mulher
aresta19 42.0 42.35 regra 109
aresta22 42.0 42.35 -
friso430 31.0 31.4 FRISO
friso500 31.0 31.4 FRISO
friso429 31.0 31.4 -
friso501 31.0 31.4 -
p1_41 25.0 25.35 170 P1
p1_39 25.0 25.35 -
p2_dentro 30.9 31.3 170 P2
p2_antes 30.9 31.3 -
p3_21 31.0 31.35 170 P3
p3_19 31.0 31.35 -
p4_99 14.15 14.5 170 P4
p4_101 14.15 14.5 -
p5_31 54.36 54.54 170 P5
p5_29 54.36 54.54 -
p6_44 13.0 13.35 170 P6
p6_43 13.0 13.35 -
p7_29 30.42 30.72 170 P7
p7_31 30.42 30.72 -
p8_49 53.0 53.35 170 P8
p8_51 53.0 53.35 -
L
