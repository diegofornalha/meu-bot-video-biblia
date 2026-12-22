# sh historias/175-anunciacao/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro);
#   as CONTRAPROVAS (esperado "-") são o mesmo defeito um passo antes do limite e NÃO podem acusar (regra 140)
#   (a linha de erro do ✗ termina em "| PLANO CURTO" quando a janela de teste é < 0,8 s: o filtro tira só ESSE item)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/175-anunciacao
while read n a b e; do if [ "$e" = "-" ]; then r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep "✗" | tr '|' '\n' | sed 's/^ *✗ *//' | grep -v "PLANO CURTO" | grep . | cut -c1-150 | head -1); echo "$n (contraprova) => ${r:+ACUSOU: }${r:-passa (ok)}"; continue; fi; r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -v "PLANO CURTO" | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 17.3 17.65 maria cortado
citado 18.2 18.55 é citado
antebracoX 14.5 14.85 EM X
quadril 14.5 14.85 QUADRIL
quadril2 14.5 14.56 QUADRIL
quadril1 14.5 14.53 -
cotoveloVira 17.3 17.75 COTOVELO
fala 38.0 38.35 FALA com olhos
brilho 43.8 44.6 brilho
brilhoCorte 13.0 13.6 BRILHO salta
cabecaFora 50.5 50.85 cabeça fora
maoCabeca 2.6 2.95 na cabeça de
bracoT 14.5 14.85 BRAÇO EM T
bracoT4 14.5 14.62 BRAÇO EM T
bracoT3 14.5 14.59 -
ceuFaixa 2.0 2.4 céu cinza
altZero 10.0 10.35 _alt = 0
jumpCut 55.3 55.7 JUMP CUT
maoCai 55.3 55.8 ERGUIDA cai
poseSalta 9.3 9.8 POSE salta
exprCorte 16.8 17.2 EXPRESSÃO
surge 9.3 10.2 SURGE
translucido 17.3 17.65 TRANSLÚCIDO
sumiu 17.3 17.65 gabriel
camFora 10.0 10.35 CÂMERA fora
olharNao 37.0 37.7 OLHAR
maoMeio7 14.5 14.72 regra 197
maoMeio6 14.5 14.69 -
tinge 13.8 14.3 COR DO ROSTO de maria
tingeCorte 16.8 17.2 COR DO ROSTO de maria
colunaClose 20.5 20.85 CLOSE
luz101 44.5 44.85 LUZ DO PERDÃO fora
luz099 44.5 44.85 -
q1_1002 28.0 28.35 175 Q1
q1_0998 28.0 28.35 -
q2_com 28.0 28.35 175 Q2
q2_sem 28.0 28.35 -
q3_049 20.8 21.2 175 Q3
q3_051 20.8 21.2 -
q4_429 28.0 28.35 175 Q4
q4_431 28.0 28.35 -
q5_semi 14.5 14.85 175 Q5
q5_perplexo 14.5 14.85 -
q6_sem 23.0 23.35 175 Q6
q6_com 23.0 23.35 -
q7_26 32.56 32.85 175 Q7
q7_24 32.56 32.85 -
q8_101 44.5 44.85 175 Q8
q8_099 44.5 44.85 -
q9_0371 21.4 21.42 175 Q9
q9_0372 21.4 21.42 -
q10m_751 50.5 50.85 175 Q10
q10m_749 50.5 50.85 -
q10k_151 13.4 13.75 175 Q10
q10k_149 13.4 13.75 -
q10cot12 37.4 37.75 COTOVELO salta
q10c_301 50.5 50.85 175 Q10
q10c_299 50.5 50.85 -
q10o_51 52.4 52.7 175 Q10
q10o_49 52.4 52.7 -
q10bug 30.4 30.75 POSE salta DENTRO
q10isabel 48.8 49.1 CABEÇA de isabel
q10rev 52.7 53.0 OLHOS de maria
q12k_51 20.0 20.35 175 Q12
q12k_49 20.0 20.35 -
q12s_sem 20.0 20.35 175 Q12
q12s_com 20.0 20.35 -
q12r2b04 7.2 7.45 175 Q12
q12r2b07 19.1 19.4 175 Q12
q12r2b12 37.0 37.35 175 Q12
q12r2b13 43.1 43.4 175 Q12
q12ponte 19.05 19.3 175 Q12
q11_0998 44.5 44.85 175 Q11
q11_1002 44.5 44.85 -
q11r2 44.5 44.85 175 Q11
q11r2_04 7.2 7.55 175 Q11
q11r2_18 61.0 61.35 175 Q11
L
